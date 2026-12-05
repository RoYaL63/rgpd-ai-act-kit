#!/usr/bin/env node
// Génère, à partir de knowledge/ (source de vérité) :
//   - plugin/skills/rgpd-ai-act/      le skill Claude (Claude Code, claude.ai, Desktop) + références
//   - gpt/                            le pack ChatGPT (instructions + fichiers de connaissance)
//   - site/src/content/docs/…         les pages de documentation générées (non versionnées)
//   - site/public/veille.json, vendors.json
//   - dist/*.zip                      archives téléchargeables (si `zip` est disponible)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const K = path.join(ROOT, 'knowledge');
const SKILL = path.join(ROOT, 'plugin', 'skills', 'rgpd-ai-act');
const REFS = path.join(SKILL, 'references');
const GPT = path.join(ROOT, 'gpt');
const DOCS = path.join(ROOT, 'site', 'src', 'content', 'docs');
const PUB = path.join(ROOT, 'site', 'public');
const DIST = path.join(ROOT, 'dist');
const SITE_URL = 'https://royal63.github.io/rgpd-ai-act-kit';

const read = (p) => fs.readFileSync(p, 'utf8');
const write = (p, s) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, s);
};
const rm = (p) => fs.rmSync(p, { recursive: true, force: true });
const ls = (d, ext) => (fs.existsSync(d) ? fs.readdirSync(d).filter((f) => !ext || f.endsWith(ext)).sort() : []);

function splitFrontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: src };
  try {
    return { data: parseYaml(m[1]) || {}, body: m[2] };
  } catch {
    // tolérance : valeurs simples non citées contenant « : »
    const fixed = m[1].replace(/^([A-Za-z_]+):[ \t]+(?![\[{"'|>])(.+)$/gm, (_, k, v) => `${k}: ${JSON.stringify(v.trim())}`);
    return { data: parseYaml(fixed) || {}, body: m[2] };
  }
}

function copyDir(src, dst, filter = () => true) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name);
    const d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d, filter);
    else if (filter(s)) fs.copyFileSync(s, d);
  }
}

// ---------------------------------------------------------------- chargement
const lock = JSON.parse(read(path.join(K, 'sources.lock.json')));
const veilleMd = fs.existsSync(path.join(K, 'VEILLE.md')) ? read(path.join(K, 'VEILLE.md')) : '';

const DOMAINES = { rgpd: 'RGPD', 'ai-act': 'AI Act', 'droit-fr': 'Droit français', transverse: 'Transverse' };
const themes = ls(path.join(K, 'themes'), '.md')
  .filter((f) => f !== 'INDEX.md')
  .map((f) => {
    const { data, body } = splitFrontmatter(read(path.join(K, 'themes', f)));
    return { file: f, slug: data.slug || f.replace(/\.md$/, ''), titre: data.titre || f, domaine: data.domaine || 'transverse', mis_a_jour: String(data.mis_a_jour || ''), articles: data.articles || [], sources: data.sources || [], body };
  });

const vendors = ls(path.join(K, 'vendors'), '.yaml')
  .filter((f) => !f.startsWith('_'))
  .map((f) => {
    try {
      const v = parseYaml(read(path.join(K, 'vendors', f)));
      v._file = f;
      return v;
    } catch (e) {
      console.error(`YAML invalide : vendors/${f} — ${e.message}`);
      process.exitCode = 1;
      return null;
    }
  })
  .filter(Boolean);

const today = new Date().toISOString().slice(0, 10);
const baseDate = [...themes.map((t) => t.mis_a_jour), ...vendors.map((v) => String(v.verifie_le || ''))].filter(Boolean).sort().pop() || today;

// ---------------------------------------------------------------- index générés
const yn = (v) => (v === true ? 'oui' : v === false ? 'non' : v === 'variable' ? 'variable' : '?');

function themesIndex() {
  const L = ['# Fiches thématiques', '', '| Fiche | Domaine | Mise à jour | Articles clés |', '|---|---|---|---|'];
  for (const t of [...themes].sort((a, b) => a.domaine.localeCompare(b.domaine) || a.slug.localeCompare(b.slug))) {
    L.push(`| [${t.titre}](${t.slug}.md) | ${DOMAINES[t.domaine] || t.domaine} | ${t.mis_a_jour} | ${(t.articles || []).slice(0, 6).join(', ')} |`);
  }
  return L.join('\n') + '\n';
}

function vendorsIndex() {
  const L = [
    '# Registre des fournisseurs',
    '',
    "Correspondance pour l'audit automatique : types de nœuds n8n, préfixes de modules Make, domaines d'API. Fiabilité : `verifie` (sources officielles consultées), `partiel`, `a_verifier`. Toujours rappeler la date de vérification.",
    '',
    '| Outil | Catégorie | DPA | Résidence UE possible | DPF | HDS | Entraînement sur vos données (par défaut) | Vérifié le | Fiabilité |',
    '|---|---|---|---|---|---|---|---|---|',
  ];
  for (const v of vendors) {
    L.push(`| [${v.nom}](${v._file}) | ${v.categorie ?? ''} | ${yn(v.dpa?.disponible)} | ${yn(v.hebergement?.residence_ue_possible)} | ${yn(v.transferts?.dpf_certifie)} | ${yn(v.hds?.certifie)} | ${yn(v.entrainement_sur_donnees_client?.par_defaut)} | ${v.verifie_le ?? ''} | ${v.fiabilite ?? ''} |`);
  }
  L.push('', '## Détection', '', '| Outil | n8n | Make | Domaines |', '|---|---|---|---|');
  for (const v of vendors) {
    const n = v.noeuds || {};
    L.push(`| ${v.id} | ${(n.n8n || []).map((x) => `\`${x}\``).join(' ')} | ${(n.make || []).map((x) => `\`${x}\``).join(' ')} | ${(n.domaines || []).join(' ')} |`);
  }
  return L.join('\n') + '\n';
}

// ---------------------------------------------------------------- 1. skill Claude
function buildSkill() {
  rm(SKILL);
  fs.mkdirSync(REFS, { recursive: true });
  write(path.join(SKILL, 'SKILL.md'), read(path.join(ROOT, 'skill-src', 'SKILL.md')));
  for (const d of ['rgpd', 'ai-act', 'droit-fr', 'themes', 'vendors', 'checklists']) {
    if (fs.existsSync(path.join(K, d))) copyDir(path.join(K, d), path.join(REFS, d));
  }
  for (const f of ['VEILLE.md', 'sources.lock.json']) if (fs.existsSync(path.join(K, f))) fs.copyFileSync(path.join(K, f), path.join(REFS, f));
  write(path.join(REFS, 'themes', 'INDEX.md'), themesIndex());
  write(path.join(REFS, 'vendors', 'INDEX.md'), vendorsIndex());
}

// ---------------------------------------------------------------- 2. pack ChatGPT
function concatDir(dir, title, { sortFn, transform } = {}) {
  const files = ls(dir, '.md').filter((f) => f !== 'INDEX.md');
  if (sortFn) files.sort(sortFn);
  const parts = [`# ${title}\n`];
  for (const f of files) {
    const { body } = splitFrontmatter(read(path.join(dir, f)));
    parts.push(transform ? transform(f, body) : body.trim(), '\n\n---\n');
  }
  return parts.join('\n');
}

function vendorsMarkdown() {
  return vendors.map((v) => `## ${v.nom} (\`${v.id}\`)\n\n\`\`\`yaml\n${read(path.join(K, 'vendors', v._file)).trim()}\n\`\`\``).join('\n\n');
}

function buildGpt() {
  rm(GPT);
  const instr = read(path.join(ROOT, 'skill-src', 'GPT-INSTRUCTIONS.md'));
  if (instr.length > 8000) console.warn(`⚠️ GPT-INSTRUCTIONS.md fait ${instr.length} caractères (limite ChatGPT : 8000)`);
  write(path.join(GPT, 'instructions.md'), instr);
  const kn = path.join(GPT, 'connaissances');
  const byDomain = (d) => themes.filter((t) => t.domaine === d).map((t) => t.body.trim()).join('\n\n---\n\n');
  write(path.join(kn, '01-veille-et-sommaire.md'), `${veilleMd}\n\n${themesIndex()}\n\n${vendorsIndex()}`);
  write(path.join(kn, '02-fiches-rgpd.md'), `# Fiches thématiques RGPD\n\n${byDomain('rgpd')}`);
  write(path.join(kn, '03-fiches-ai-act.md'), `# Fiches thématiques AI Act\n\n${byDomain('ai-act')}`);
  write(path.join(kn, '04-fiches-droit-fr-et-transverses.md'), `# Droit français et fiches transverses\n\n${byDomain('droit-fr')}\n\n---\n\n${byDomain('transverse')}\n\n---\n\n${concatDir(path.join(K, 'droit-fr'), 'Textes français')}`);
  write(path.join(kn, '05-checklists-et-rapport.md'), concatDir(path.join(K, 'checklists'), "Checklists d'audit et modèle de rapport"));
  write(path.join(kn, '06-fournisseurs.md'), `# Registre des fournisseurs\n\n${vendorsMarkdown()}\n\n${fs.existsSync(path.join(K, 'vendors', '_listes-officielles.md')) ? splitFrontmatter(read(path.join(K, 'vendors', '_listes-officielles.md'))).body : ''}`);
  write(path.join(kn, '07-rgpd-articles.md'), concatDir(path.join(K, 'rgpd', 'articles'), `RGPD – articles (${lock.rgpd.version_consolidee})`));
  write(path.join(kn, '08-rgpd-considerants.md'), read(path.join(K, 'rgpd', 'considerants', 'considerants.md')));
  write(path.join(kn, '09-ai-act-articles-et-annexes.md'), concatDir(path.join(K, 'ai-act', 'articles'), `AI Act – articles (${lock['ai-act'].version_consolidee})`) + '\n\n' + concatDir(path.join(K, 'ai-act', 'annexes'), 'AI Act – annexes'));
  write(path.join(kn, '10-ai-act-considerants.md'), read(path.join(K, 'ai-act', 'considerants', 'considerants.md')));
  write(
    path.join(GPT, 'LISEZMOI.md'),
    `# Pack ChatGPT\n\n1. ChatGPT → Explorer les GPT → Créer → Configurer.\n2. Coller le contenu de \`instructions.md\` dans « Instructions ».\n3. Importer les 10 fichiers de \`connaissances/\` dans « Connaissances ».\n4. Activer « Recherche web » (pour la vérification de fraîcheur).\n\nAlternative : un Projet ChatGPT avec les mêmes fichiers et \`instructions.md\` comme instructions du projet.\n\nBase à jour au ${baseDate}.\n`,
  );
  // Prompt système autonome (agents n8n/Make, autres LLM) : instructions + fiches essentielles
  const essentials = ['consentement', 'bases-legales', 'donnees-sensibles', 'donnees-sante-hds', 'llm-et-donnees-personnelles', 'ai-act-transparence', 'ai-act-calendrier'];
  const ess = essentials.map((s) => themes.find((t) => t.slug === s)).filter(Boolean);
  write(path.join(GPT, 'prompt-systeme-autonome.md'), `${instr}\n\n# Annexes condensées\n\n${ess.map((t) => t.body.split(/\n## /).slice(0, 2).join('\n## ')).join('\n\n---\n\n')}\n`);
}

// ---------------------------------------------------------------- 3. pages du site
function docPage(title, description, body, extra = {}) {
  const fm = { title, description, ...extra };
  const y = Object.entries(fm)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => (typeof v === 'object' ? `${k}:\n${Object.entries(v).filter(([, b]) => b !== undefined).map(([a, b]) => `  ${a}: ${JSON.stringify(b)}`).join('\n')}` : `${k}: ${JSON.stringify(v)}`))
    .join('\n');
  // supprime le H1 (Starlight affiche le titre) et neutralise les accolades pour MDX éventuel
  return `---\n${y}\n---\n\n${body.replace(/^# .*\n+/m, '')}`;
}

function rewriteLinks(body) {
  // liens relatifs entre fiches → routes du site
  return body
    .replace(/\]\((?:\.\.\/)?themes\/([a-z0-9-]+)\.md\)/g, '](/rgpd-ai-act-kit/themes/$1/)')
    .replace(/`themes\/([a-z0-9-]+)\.md`/g, '[$1](/rgpd-ai-act-kit/themes/$1/)');
}

function buildDocs() {
  for (const d of ['themes', 'textes', 'fournisseurs', 'checklists']) rm(path.join(DOCS, d));
  rm(path.join(DOCS, 'veille.md'));
  const DOM_ORDER = ['rgpd', 'droit-fr', 'transverse', 'ai-act'];
  const sortedThemes = [...themes].sort((a, b) => DOM_ORDER.indexOf(a.domaine) - DOM_ORDER.indexOf(b.domaine) || a.titre.localeCompare(b.titre, 'fr'));
  for (const t of themes) {
    const intro = `:::note[Mis à jour le ${t.mis_a_jour}]\nDomaine : ${DOMAINES[t.domaine] || t.domaine}${t.articles?.length ? ` · Articles : ${t.articles.join(', ')}` : ''}\n:::\n\n`;
    write(path.join(DOCS, 'themes', `${t.slug}.md`), docPage(t.titre, `${t.titre} — ${DOMAINES[t.domaine] || ''}`, intro + rewriteLinks(t.body), { sidebar: { order: sortedThemes.indexOf(t) + 1, label: t.titre.replace(/^AI Act – /, 'AI Act : '), badge: t.domaine === 'ai-act' ? undefined : { text: DOMAINES[t.domaine], variant: t.domaine === 'rgpd' ? 'note' : 'tip' } } }));
  }
  for (const [key, label] of [['rgpd', 'RGPD'], ['ai-act', 'AI Act']]) {
    const base = path.join(K, key);
    let order = 0;
    for (const f of ls(path.join(base, 'articles'), '.md')) {
      const { data, body } = splitFrontmatter(read(path.join(base, 'articles', f)));
      const note = `:::tip[Source]\n[EUR-Lex](${data.source}) · version consolidée \`${data.version_consolidee}\`${data.modifie_par?.length ? ` · modifié par ${data.modifie_par.join(', ')}` : ''}\n:::\n\n`;
      write(path.join(DOCS, 'textes', key, f), docPage(`${label} art. ${data.article} – ${data.titre}`, `${label}, article ${data.article} : ${data.titre}`, note + body, { sidebar: { label: `Art. ${data.article} – ${data.titre}`, order: ++order } }));
    }
    for (const f of ls(path.join(base, 'annexes'), '.md')) {
      const { data, body } = splitFrontmatter(read(path.join(base, 'annexes', f)));
      write(path.join(DOCS, 'textes', key, f), docPage(data.titre || f, `${label} ${data.titre}`, body, { sidebar: { order: 1000 + ++order } }));
    }
    const rc = splitFrontmatter(read(path.join(base, 'considerants', 'considerants.md')));
    write(path.join(DOCS, 'textes', key, 'considerants.md'), docPage(`${label} – considérants`, `Considérants du ${label}`, rc.body, { sidebar: { order: 0, label: 'Considérants' } }));
  }
  // fournisseurs
  write(path.join(DOCS, 'fournisseurs', 'index.mdx'), docPage('Registre des fournisseurs', 'DPA, hébergement, HDS, DPF, entraînement : fiche par outil', `import VendorTable from '../../../components/VendorTable.astro';\n\n:::caution\nCes informations évoluent. Chaque fiche indique sa date de vérification et ses sources : vérifiez-les avant une décision.\n:::\n\n<VendorTable />\n`, { sidebar: { order: 0, label: 'Tableau comparatif' } }));
  for (const v of vendors) {
    const rows = [
      ['Éditeur', v.editeur],
      ['Siège', v.siege],
      ['Offres examinées', (v.offres_examinees || []).join(', ')],
      ['DPA', `${yn(v.dpa?.disponible)}${v.dpa?.modalite ? ` — ${v.dpa.modalite}` : ''}${v.dpa?.url ? ` ([lien](${v.dpa.url}))` : ''}`],
      ['Hébergement', `${(v.hebergement?.regions || []).join(', ')}${v.hebergement?.details ? ` — ${v.hebergement.details}` : ''}`],
      ['Résidence UE possible', yn(v.hebergement?.residence_ue_possible)],
      ['Data Privacy Framework', yn(v.transferts?.dpf_certifie)],
      ['Clauses contractuelles types', yn(v.transferts?.clauses_contractuelles_types)],
      ['HDS', `${yn(v.hds?.certifie)}${v.hds?.details ? ` — ${v.hds.details}` : ''}`],
      ['Entraînement sur vos données (défaut)', `${yn(v.entrainement_sur_donnees_client?.par_defaut)}${v.entrainement_sur_donnees_client?.details ? ` — ${v.entrainement_sur_donnees_client.details}` : ''}`],
      ['Certifications', (v.certifications || []).join(', ')],
      ['Conservation', v.conservation],
      ['Sous-traitants', v.sous_traitants_url ? `[liste](${v.sous_traitants_url})` : ''],
    ].filter(([, b]) => b);
    const esc = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
    const body = [
      `:::note[Vérifié le ${v.verifie_le} · fiabilité : ${v.fiabilite}]\n:::`,
      '| | |\n|---|---|\n' + rows.map(([a, b]) => `| ${a} | ${esc(b)} |`).join('\n'),
      v.points_attention?.length ? `## Points d'attention\n\n${v.points_attention.map((x) => `- ${x}`).join('\n')}` : '',
      v.recommandations?.length ? `## Recommandations\n\n${v.recommandations.map((x) => `- ${x}`).join('\n')}` : '',
      `## Détection dans les workflows\n\n- n8n : ${(v.noeuds?.n8n || []).map((x) => `\`${x}\``).join(', ') || '—'}\n- Make : ${(v.noeuds?.make || []).map((x) => `\`${x}\``).join(', ') || '—'}\n- Domaines : ${(v.noeuds?.domaines || []).join(', ') || '—'}`,
      `## Sources\n\n${(v.sources || []).map((s) => `- [${s.titre}](${s.url})`).join('\n')}`,
    ].filter(Boolean);
    write(path.join(DOCS, 'fournisseurs', `${v.id}.md`), docPage(v.nom, `${v.nom} : DPA, hébergement, HDS, transferts`, body.join('\n\n')));
  }
  const lo = path.join(K, 'vendors', '_listes-officielles.md');
  if (fs.existsSync(lo)) {
    const { data, body } = splitFrontmatter(read(lo));
    write(path.join(DOCS, 'fournisseurs', 'verifier-soi-meme.md'), docPage(data.titre || 'Vérifier soi-même', 'Listes officielles DPF, HDS, SecNumCloud, adéquation', body, { sidebar: { order: 1 } }));
  }
  for (const f of ls(path.join(K, 'checklists'), '.md')) {
    const { data, body } = splitFrontmatter(read(path.join(K, 'checklists', f)));
    write(path.join(DOCS, 'checklists', f), docPage(data.titre || f, data.titre || f, rewriteLinks(body)));
  }
  if (veilleMd) {
    const { body } = splitFrontmatter(veilleMd);
    write(path.join(DOCS, 'veille.md'), docPage('Veille et état du droit', 'Dernières évolutions du RGPD et de l\'AI Act, versions des textes', `:::note\nVérification automatique hebdomadaire des textes : voir [veille.json](/rgpd-ai-act-kit/veille.json).\n:::\n\n${body}`));
  }
}

// ---------------------------------------------------------------- 4. données publiques
function buildPublic() {
  const prev = fs.existsSync(path.join(PUB, 'veille.json')) ? JSON.parse(read(path.join(PUB, 'veille.json'))) : {};
  const veille = {
    projet: 'rgpd-ai-act-kit',
    url: SITE_URL,
    base_du: baseDate,
    derniere_verification: process.env.VEILLE_DATE || prev.derniere_verification || today,
    alertes: prev.alertes || [],
    textes: Object.fromEntries(Object.entries(lock).map(([k, v]) => [k, { celex: v.celex, version_consolidee: v.version_consolidee, actes_modificatifs: v.actes_modificatifs, corrigenda: v.corrigenda }])),
  };
  write(path.join(PUB, 'veille.json'), JSON.stringify(veille, null, 2) + '\n');
  const pub = vendors.map(({ _file, ...v }) => v);
  write(path.join(ROOT, 'site', 'src', 'data', 'vendors.json'), JSON.stringify(pub, null, 2) + '\n');
  write(path.join(ROOT, 'site', 'src', 'data', 'themes.json'), JSON.stringify(themes.map(({ body, file, ...t }) => t), null, 2) + '\n');
}

// ---------------------------------------------------------------- 5. archives
function buildZips() {
  rm(DIST);
  fs.mkdirSync(DIST, { recursive: true });
  try {
    execFileSync('zip', ['-qr', path.join(DIST, 'rgpd-ai-act-skill.zip'), 'rgpd-ai-act'], { cwd: path.join(ROOT, 'plugin', 'skills') });
    execFileSync('zip', ['-qr', path.join(DIST, 'rgpd-ai-act-chatgpt.zip'), 'gpt'], { cwd: ROOT });
    fs.mkdirSync(path.join(PUB, 'downloads'), { recursive: true });
    for (const f of ls(DIST, '.zip')) fs.copyFileSync(path.join(DIST, f), path.join(PUB, 'downloads', f));
  } catch (e) {
    console.warn('zip indisponible, archives non générées :', e.message);
  }
}

buildSkill();
buildGpt();
buildDocs();
buildPublic();
buildZips();
console.log(`OK — ${themes.length} fiches, ${vendors.length} fournisseurs, base du ${baseDate}.`);
