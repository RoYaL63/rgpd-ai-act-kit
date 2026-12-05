// Pseudonymisation de texte et de CSV.
//
// ATTENTION (RGPD, considérant 26) : remplacer des noms ou e-mails par des jetons est une
// PSEUDONYMISATION, pas une anonymisation. Les données restent personnelles tant qu'une
// réidentification est possible (table de correspondance, recoupement, contexte).

import { PII_DETECTORS } from './detectors.js';
import { PRENOMS, NOMS } from './names.js';

const WORD = "[A-ZÀ-ÖØ-Þ][a-zà-öø-ÿ]+(?:[-'][A-ZÀ-ÖØ-Þ]?[a-zà-öø-ÿ]+)?";
const UPPER = "[A-ZÀ-ÖØ-Þ]{2,}(?:[-'][A-ZÀ-ÖØ-Þ]{2,})?";
const CIV = '(?:M\\.|Mme|Mlle|Monsieur|Madame|Mademoiselle|Me|Dr|Docteur|Pr)\\.?';
const CIV_RE = new RegExp(`\\b${CIV}\\s+(?:${WORD}|${UPPER})(?:\\s+(?:${WORD}|${UPPER}))?`, 'gu');
const SEQ_RE = new RegExp(`\\b${WORD}(?:\\s+(?:${WORD}|${UPPER})){1,2}`, 'gu');

function norm(s) {
  return s.toLowerCase().normalize('NFC');
}

/** Repère des noms de personnes (heuristique : civilité, ou prénom connu suivi d'un nom). */
export function findNames(text) {
  const out = [];
  for (const m of text.matchAll(CIV_RE)) {
    out.push({ start: m.index, end: m.index + m[0].length, value: m[0], type: 'nom', label: 'Nom de personne' });
  }
  // séquences de mots capitalisés : on cherche un prénom connu à l'intérieur
  for (const m of text.matchAll(SEQ_RE)) {
    const words = m[0].split(/\s+/);
    let offset = 0;
    for (let i = 0; i < words.length - 1; i++) {
      if (PRENOMS.has(norm(words[i]))) {
        const next = words[i + 1];
        const plausible = NOMS.has(norm(next)) || /^[A-ZÀ-ÖØ-Þ'-]{2,}$/.test(next) || !PRENOMS.has(norm(next)) || PRENOMS.has(norm(words[i + 2] || ''));
        if (plausible) {
          const start = m.index + offset;
          const value = words.slice(i, Math.min(words.length, i + 3)).filter((w, k) => k < 2 || NOMS.has(norm(w)) || /^[A-ZÀ-ÖØ-Þ'-]{2,}$/.test(w)).join(' ');
          out.push({ start, end: start + value.length, value, type: 'nom', label: 'Nom de personne' });
          break;
        }
      }
      offset += words[i].length + 1;
    }
  }
  return out;
}

/** Liste toutes les détections, sans chevauchement (la première trouvée l'emporte). */
export function detect(text, { types } = {}) {
  const found = [];
  for (const d of PII_DETECTORS) {
    if (types && !types.includes(d.id)) continue;
    for (const m of text.matchAll(d.re)) {
      if (d.validate && !d.validate(m[0])) continue;
      found.push({ start: m.index, end: m.index + m[0].length, value: m[0], type: d.id, label: d.label, sensible: !!d.sensible });
    }
  }
  if (!types || types.includes('nom')) found.push(...findNames(text));
  found.sort((a, b) => a.start - b.start || b.end - b.start - (a.end - a.start));
  const kept = [];
  let lastEnd = -1;
  for (const f of found) {
    if (f.start >= lastEnd) {
      kept.push(f);
      lastEnd = f.end;
    }
  }
  return kept;
}

/**
 * Pseudonymise un texte.
 * @param {string} text
 * @param {{mode?: 'jeton'|'masque', types?: string[], mapping?: Map}} opts
 *   - jeton : « [EMAIL_1] », cohérent dans tout le texte (même valeur → même jeton)
 *   - masque : « ███ »
 * @returns {{output: string, findings: object[], mapping: Map<string,string>, stats: object}}
 */
export function pseudonymize(text, opts = {}) {
  const mode = opts.mode || 'jeton';
  const mapping = opts.mapping || new Map();
  const counters = opts.counters || {};
  const findings = detect(text, opts);
  let out = '';
  let pos = 0;
  const stats = {};
  for (const f of findings) {
    out += text.slice(pos, f.start);
    let rep;
    if (mode === 'masque') {
      rep = '█'.repeat(Math.min(8, Math.max(3, f.value.length)));
    } else {
      const key = `${f.type}:${f.value.toLowerCase().replace(/[\s.-]/g, '')}`;
      if (!mapping.has(key)) {
        counters[f.type] = (counters[f.type] || 0) + 1;
        mapping.set(key, `[${f.type.toUpperCase()}_${counters[f.type]}]`);
      }
      rep = mapping.get(key);
    }
    f.replacement = rep;
    stats[f.type] = (stats[f.type] || 0) + 1;
    out += rep;
    pos = f.end;
  }
  out += text.slice(pos);
  return { output: out, findings, mapping, counters, stats };
}

// --- CSV -------------------------------------------------------------------
export function parseCSV(text, sep) {
  sep = sep || guessSep(text);
  const rows = [];
  let row = [];
  let cell = '';
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === sep) {
      row.push(cell);
      cell = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else cell += c;
  }
  if (cell !== '' || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return { rows, sep };
}

function guessSep(text) {
  const line = text.split(/\r?\n/)[0] || '';
  const counts = [';', ',', '\t', '|'].map((s) => [s, line.split(s).length]);
  counts.sort((a, b) => b[1] - a[1]);
  return counts[0][0];
}

export function toCSV(rows, sep = ';') {
  return rows
    .map((r) => r.map((c) => (/["\n\r]|[;,\t|]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c)).join(sep))
    .join('\n');
}

// Colonnes reconnues par leur en-tête → type de donnée
const COLUMN_HINTS = [
  [/^(?:nom|name|last[_ ]?name|nom[_ ]de[_ ]famille|surname)$/i, 'nom'],
  [/^(?:pr[ée]nom|first[_ ]?name|given[_ ]?name)$/i, 'nom'],
  [/^(?:nom[_ ]complet|full[_ ]?name|contact|client|[ée]l[èe]ve|candidat|patient)$/i, 'nom'],
  [/e-?mail|courriel|mail/i, 'email'],
  [/t[ée]l|phone|mobile|portable|gsm/i, 'telephone'],
  [/adresse|address|rue|street/i, 'adresse'],
  [/naissance|birth|dob|date[_ ]de[_ ]naiss/i, 'date'],
  [/nir|s[ée]cu|social[_ ]security|ssn/i, 'nir'],
  [/iban|rib|bic/i, 'iban'],
  [/^ip$|ip[_ ]address|adresse[_ ]ip/i, 'ip'],
  [/sant[ée]|m[ée]dical|handicap|rqth|pathologie|diagnostic|traitement[_ ]m[ée]d|allergie/i, 'sante'],
  [/religion|origine|ethni|syndica|politique|orientation|sexualit/i, 'sensible'],
];

export function classifyColumn(header) {
  for (const [re, type] of COLUMN_HINTS) if (re.test(header.trim())) return type;
  return null;
}

/**
 * Pseudonymise un CSV : colonnes reconnues remplacées entièrement, autres cellules scannées.
 * @param {{columns?: Record<string,'jeton'|'masque'|'supprimer'|'garder'>, mode?: string}} opts
 */
export function pseudonymizeCSV(text, opts = {}) {
  const { rows, sep } = parseCSV(text, opts.sep);
  if (!rows.length) return { output: '', columns: [], stats: {}, mapping: new Map() };
  const header = rows[0];
  const mapping = new Map();
  const counters = {};
  const stats = {};
  const columns = header.map((h, i) => {
    const detected = classifyColumn(h);
    const action = opts.columns?.[h] || (detected ? (detected === 'sante' || detected === 'sensible' ? 'supprimer' : 'jeton') : 'scanner');
    return { index: i, header: h, detected, action };
  });
  const keep = columns.filter((c) => c.action !== 'supprimer');
  const out = [keep.map((c) => c.header)];
  for (const r of rows.slice(1)) {
    if (r.length === 1 && r[0] === '') continue;
    const nr = [];
    for (const c of keep) {
      const v = r[c.index] ?? '';
      if (c.action === 'garder' || v === '') nr.push(v);
      else if (c.action === 'masque') nr.push(v ? '███' : '');
      else if (c.action === 'jeton') {
        const t = (c.detected || 'champ').toUpperCase();
        const key = `${t}:${v.toLowerCase().trim()}`;
        if (!mapping.has(key)) {
          counters[t] = (counters[t] || 0) + 1;
          mapping.set(key, `[${t}_${counters[t]}]`);
        }
        stats[t] = (stats[t] || 0) + 1;
        nr.push(mapping.get(key));
      } else {
        const res = pseudonymize(v, { mode: opts.mode, mapping, counters });
        for (const [k, n] of Object.entries(res.stats)) stats[k] = (stats[k] || 0) + n;
        nr.push(res.output);
      }
    }
    out.push(nr);
  }
  return { output: toCSV(out, sep), columns, stats, mapping };
}
