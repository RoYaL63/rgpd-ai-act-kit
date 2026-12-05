// Nettoyage d'exports de workflows (n8n, Make, JSON quelconque) avant partage.
// Objectif : retirer secrets, identifiants de connexion, URLs de webhook et données réelles,
// tout en gardant la structure (nœuds, connexions, paramètres) utile à un audit.

import { SECRET_PATTERNS, WEBHOOK_PATTERNS, SECRET_KEY_RE, SENSITIVE_QUERY_PARAMS } from './detectors.js';
import { pseudonymize } from './anonymize.js';

export const DEFAULTS = {
  secrets: true, // clés API, tokens, mots de passe
  credentials: true, // références de credentials n8n / connexions Make
  webhooks: true, // URLs et identifiants de webhooks
  pinnedData: true, // données réelles épinglées (n8n pinData) et staticData
  instanceIds: true, // identifiants d'instance/équipe/organisation
  resourceIds: false, // ID de Google Sheets, bases Airtable, listes… (utile parfois pour l'audit)
  personalData: true, // e-mails, téléphones, IBAN, NIR, noms… dans les valeurs statiques
};

const R = (kind) => `[SUPPRIMÉ:${kind}]`;

export function detectFormat(obj) {
  if (obj && Array.isArray(obj.nodes) && obj.connections && typeof obj.connections === 'object') return 'n8n';
  if (obj && Array.isArray(obj.flow)) return 'make';
  if (obj && obj.blueprint && Array.isArray(obj.blueprint.flow)) return 'make';
  return 'json';
}

function redactString(s, opts, path, report) {
  let out = s;
  if (opts.secrets) {
    for (const p of SECRET_PATTERNS) {
      out = out.replace(p.re, () => {
        report.push({ path, type: 'secret', detail: p.label });
        return R(p.id);
      });
    }
  }
  if (opts.webhooks) {
    for (const re of WEBHOOK_PATTERNS) {
      out = out.replace(re, (m) => {
        report.push({ path, type: 'webhook', detail: 'URL de webhook' });
        try {
          return `${new URL(m).origin}/${R('webhook')}`;
        } catch {
          return R('webhook');
        }
      });
    }
  }
  if (opts.secrets) {
    // paramètres sensibles dans les URLs (?api_key=…)
    out = out.replace(/([?&])([A-Za-z_]+)=([^&#\s"']+)/g, (m, sep, k, v) => {
      if (SENSITIVE_QUERY_PARAMS.test(k) && !v.startsWith('{{') && !v.startsWith('[SUPPRIMÉ')) {
        report.push({ path, type: 'secret', detail: `paramètre d'URL « ${k} »` });
        return `${sep}${k}=${R('secret')}`;
      }
      return m;
    });
  }
  if (opts.personalData && !isExpression(out)) {
    const res = pseudonymize(out, { mapping: opts._mapping, counters: opts._counters });
    if (res.findings.length) {
      for (const f of res.findings) report.push({ path, type: 'donnee_personnelle', detail: f.label });
      out = res.output;
    }
  }
  return out;
}

// Une expression n8n ({{ $json.email }}) ou un mapping Make ({{1.email}}) ne contient pas de donnée réelle.
function isExpression(s) {
  return /^=?\s*\{\{[\s\S]*\}\}\s*$/.test(s);
}

function walk(value, opts, path, report, keyName) {
  if (Array.isArray(value)) return value.map((v, i) => walk(v, opts, `${path}[${i}]`, report));
  if (value && typeof value === 'object') {
    // en-têtes HTTP sous forme { name: 'Authorization', value: '…' }
    if (opts.secrets && typeof value.name === 'string' && 'value' in value && SECRET_KEY_RE.test(value.name) && typeof value.value === 'string' && !isExpression(value.value) && value.value) {
      report.push({ path: `${path}.value`, type: 'secret', detail: `valeur de « ${value.name} »` });
      value = { ...value, value: R('secret') };
    }
    const out = {};
    for (const [k, v] of Object.entries(value)) out[k] = walk(v, opts, path ? `${path}.${k}` : k, report, k);
    return out;
  }
  if (typeof value === 'string') {
    if (opts.secrets && keyName && SECRET_KEY_RE.test(keyName) && value && !isExpression(value) && !value.startsWith('[SUPPRIMÉ')) {
      report.push({ path, type: 'secret', detail: `champ « ${keyName} »` });
      return R('secret');
    }
    return redactString(value, opts, path, report);
  }
  return value;
}

const RESOURCE_KEYS = /^(?:documentId|sheetId|spreadsheetId|base|baseId|table|tableId|databaseId|pageId|listId|folderId|driveId|fileId|calendarId|channelId|boardId|projectId|workspaceId|spreadsheet|sheet|folder|datastore|dataStore)$/;

function sanitizeN8n(wf, opts, report) {
  const out = structuredClone(wf);
  if (opts.pinnedData && out.pinData && Object.keys(out.pinData).length) {
    report.push({ path: 'pinData', type: 'donnees_reelles', detail: `données épinglées de ${Object.keys(out.pinData).length} nœud(s) supprimées` });
    out.pinData = {};
  }
  if (opts.pinnedData && out.staticData) {
    report.push({ path: 'staticData', type: 'donnees_reelles', detail: 'staticData supprimé' });
    out.staticData = null;
  }
  if (opts.instanceIds && out.meta) {
    for (const k of ['instanceId', 'templateCredsSetupCompleted']) {
      if (out.meta[k] && k === 'instanceId') {
        out.meta[k] = R('instance');
        report.push({ path: `meta.${k}`, type: 'identifiant', detail: "identifiant d'instance n8n" });
      }
    }
  }
  if (opts.instanceIds) {
    for (const k of ['shared', 'homeProject', 'ownedBy', 'createdBy', 'updatedBy']) {
      if (k in out) {
        delete out[k];
        report.push({ path: k, type: 'identifiant', detail: 'informations de propriétaire/projet supprimées' });
      }
    }
  }
  out.nodes = (out.nodes || []).map((n, i) => {
    const node = { ...n };
    const p = `nodes[${i}](${n.name})`;
    if (opts.credentials && node.credentials) {
      const c = {};
      for (const [type, ref] of Object.entries(node.credentials)) {
        c[type] = { id: R('credential'), name: type };
        report.push({ path: `${p}.credentials.${type}`, type: 'credential', detail: `référence « ${ref?.name ?? type} »` });
      }
      node.credentials = c;
    }
    if (opts.webhooks && node.webhookId) {
      node.webhookId = R('webhook');
      report.push({ path: `${p}.webhookId`, type: 'webhook', detail: 'identifiant de webhook' });
    }
    if (opts.webhooks && node.parameters && typeof node.parameters.path === 'string' && /webhook|formTrigger/i.test(node.type || '')) {
      node.parameters = { ...node.parameters, path: R('webhook') };
      report.push({ path: `${p}.parameters.path`, type: 'webhook', detail: 'chemin du webhook' });
    }
    if (node.parameters) {
      node.parameters = walkResources(walk(node.parameters, opts, `${p}.parameters`, report), opts, `${p}.parameters`, report);
    }
    return node;
  });
  return out;
}

function walkResources(v, opts, path, report) {
  if (!opts.resourceIds) return v;
  if (Array.isArray(v)) return v.map((x, i) => walkResources(x, opts, `${path}[${i}]`, report));
  if (v && typeof v === 'object') {
    const o = {};
    for (const [k, x] of Object.entries(v)) {
      if (RESOURCE_KEYS.test(k) && x !== '' && x != null) {
        if (typeof x === 'object' && 'value' in x) {
          o[k] = { ...x, value: R('ressource'), cachedResultUrl: undefined, cachedResultName: x.cachedResultName ? R('ressource') : undefined };
        } else o[k] = R('ressource');
        report.push({ path: `${path}.${k}`, type: 'ressource', detail: 'identifiant de ressource' });
      } else o[k] = walkResources(x, opts, `${path}.${k}`, report);
    }
    return o;
  }
  return v;
}

function sanitizeMake(bp, opts, report) {
  const wrapped = !Array.isArray(bp.flow) && bp.blueprint;
  const src = wrapped ? bp.blueprint : bp;
  const out = structuredClone(src);
  const fix = (modules, base) =>
    (modules || []).map((m, i) => {
      const mod = { ...m };
      const p = `${base}[${i}](${m.module})`;
      if (mod.parameters) {
        const params = { ...mod.parameters };
        for (const k of Object.keys(params)) {
          if (opts.credentials && /^__IMT(?:CONN|KEY)__/.test(k)) {
            params[k] = R('connexion');
            report.push({ path: `${p}.parameters.${k}`, type: 'credential', detail: 'identifiant de connexion Make' });
          } else if (opts.webhooks && /^__IMTHOOK__/.test(k)) {
            params[k] = R('webhook');
            report.push({ path: `${p}.parameters.${k}`, type: 'webhook', detail: 'identifiant de webhook Make' });
          } else if (opts.resourceIds && /^(?:datastore|dataStore|__IMTDATASTORE__)$/.test(k)) {
            params[k] = R('ressource');
            report.push({ path: `${p}.parameters.${k}`, type: 'ressource', detail: 'data store' });
          }
        }
        mod.parameters = walkResources(walk(params, opts, `${p}.parameters`, report), opts, `${p}.parameters`, report);
      }
      if (mod.mapper) mod.mapper = walkResources(walk(mod.mapper, opts, `${p}.mapper`, report), opts, `${p}.mapper`, report);
      if (mod.metadata?.restore) {
        // contient souvent des libellés de connexions, comptes, fichiers
        mod.metadata = { ...mod.metadata, restore: walk(mod.metadata.restore, { ...opts, personalData: true }, `${p}.metadata.restore`, report) };
      }
      if (Array.isArray(mod.routes)) mod.routes = mod.routes.map((r, j) => ({ ...r, flow: fix(r.flow, `${p}.routes[${j}].flow`) }));
      if (Array.isArray(mod.onerror)) mod.onerror = fix(mod.onerror, `${p}.onerror`);
      return mod;
    });
  out.flow = fix(out.flow, 'flow');
  if (opts.instanceIds && out.metadata) {
    for (const k of ['instant', 'scenario']) if (out.metadata[k] && typeof out.metadata[k] === 'object') out.metadata[k] = walk(out.metadata[k], opts, `metadata.${k}`, report);
  }
  return wrapped ? { ...bp, blueprint: out } : out;
}

/**
 * Nettoie un export de workflow.
 * @param {object|string} input JSON (objet ou chaîne)
 * @param {Partial<typeof DEFAULTS>} options
 * @returns {{format: string, output: object, report: {path:string,type:string,detail:string}[], summary: Record<string,number>}}
 */
export function sanitizeWorkflow(input, options = {}) {
  const obj = typeof input === 'string' ? JSON.parse(input) : input;
  const opts = { ...DEFAULTS, ...options, _mapping: new Map(), _counters: {} };
  const report = [];
  const format = detectFormat(obj);
  let output;
  if (format === 'n8n') output = sanitizeN8n(obj, opts, report);
  else if (format === 'make') output = sanitizeMake(obj, opts, report);
  else output = walk(obj, opts, '', report);
  const summary = {};
  for (const r of report) summary[r.type] = (summary[r.type] || 0) + 1;
  return { format, output, report, summary };
}

// --- Inventaire (pour l'audit) ----------------------------------------------
const DOMAIN_RE = /https?:\/\/([a-z0-9.-]+\.[a-z]{2,})/gi;

/** Liste les services, domaines et signaux utiles à l'audit RGPD/AI Act. */
export function inventory(input) {
  const obj = typeof input === 'string' ? JSON.parse(input) : input;
  const format = detectFormat(obj);
  const steps = [];
  const domains = new Set();
  const collectDomains = (v) => {
    const s = JSON.stringify(v ?? '');
    for (const m of s.matchAll(DOMAIN_RE)) domains.add(m[1].toLowerCase());
  };
  if (format === 'n8n') {
    for (const n of obj.nodes || []) {
      steps.push({
        nom: n.name,
        type: n.type,
        service: serviceFromN8nType(n.type),
        credentials: Object.keys(n.credentials || {}),
        ia: /langchain|openAi|anthropic|mistral|gemini|ollama|agent|llm|chat/i.test(n.type),
        declencheur: /trigger|webhook/i.test(n.type),
        desactive: !!n.disabled,
      });
      collectDomains(n.parameters);
    }
  } else if (format === 'make') {
    const bp = obj.blueprint || obj;
    const visit = (mods) => {
      for (const m of mods || []) {
        const [app, action] = String(m.module || '').split(':');
        steps.push({ nom: m.metadata?.designer?.name || m.module, type: m.module, service: app, action, ia: /openai|anthropic|claude|mistral|gemini|ai-|perplexity/i.test(app), declencheur: /watch|webhook|gateway/i.test(m.module || '') });
        collectDomains(m.mapper);
        for (const r of m.routes || []) visit(r.flow);
      }
    };
    visit(bp.flow);
  } else {
    collectDomains(obj);
  }
  const settings = format === 'n8n' ? obj.settings || {} : {};
  const signals = [];
  if (format === 'n8n') {
    if (obj.pinData && Object.keys(obj.pinData).length) signals.push('Export contenant des données épinglées (pinData) : données réelles probables.');
    if (settings.saveDataSuccessExecution !== 'none') signals.push("Les exécutions réussies sont conservées (saveDataSuccessExecution ≠ 'none') : les données personnelles traitées restent dans la base n8n.");
    if (!settings.errorWorkflow) signals.push("Pas de workflow d'erreur configuré : vérifier où partent les erreurs (et leurs données).");
  }
  if (format === 'make') {
    const md = (obj.blueprint || obj).metadata || {};
    if (md.scenario?.dlq) signals.push('Stockage des exécutions incomplètes activé (« Allow storing of incomplete executions ») : les données des exécutions en échec sont conservées dans Make.');
    if (md.scenario && md.scenario.confidential !== true) signals.push("Option « Data is confidential » désactivée : le contenu des exécutions reste consultable dans l'historique Make.");
  }
  return { format, steps, domains: [...domains].sort(), settings, signals };
}

function serviceFromN8nType(t = '') {
  const last = t.split('.').pop() || t;
  return last.replace(/Trigger$|Tool$/, '').replace(/^lmChat|^embeddings/, '');
}
