// Détecteurs de données personnelles et de secrets, pensés pour le contexte français.
// Aucune dépendance, fonctionne dans le navigateur et dans Node.

/** Vérifie un IBAN (ISO 13616, modulo 97). */
export function isValidIban(raw) {
  const s = raw.replace(/\s+/g, '').toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(s)) return false;
  const r = s.slice(4) + s.slice(0, 4);
  let rem = 0;
  for (const ch of r) {
    const v = ch >= 'A' && ch <= 'Z' ? String(ch.charCodeAt(0) - 55) : ch;
    for (const d of v) rem = (rem * 10 + Number(d)) % 97;
  }
  return rem === 1;
}

/** Vérifie la clé d'un NIR (numéro de sécurité sociale), y compris Corse 2A/2B. */
export function isValidNir(raw) {
  const s = raw.replace(/[\s.-]/g, '').toUpperCase();
  const m = s.match(/^([12378])(\d{2})(0[1-9]|1[0-2]|[2-9]\d)(\d{2}|2A|2B)(\d{3})(\d{3})(\d{2})$/);
  if (!m) return false;
  let body = s.slice(0, 13);
  if (m[4] === '2A') body = body.replace('2A', '19');
  if (m[4] === '2B') body = body.replace('2B', '18');
  const n = BigInt(body);
  const key = 97n - (n % 97n);
  return key === BigInt(m[7]);
}

/** Algorithme de Luhn (cartes bancaires). */
export function luhn(raw) {
  const s = raw.replace(/[\s-]/g, '');
  if (!/^\d{13,19}$/.test(s)) return false;
  let sum = 0;
  let dbl = false;
  for (let i = s.length - 1; i >= 0; i--) {
    let d = Number(s[i]);
    if (dbl) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    dbl = !dbl;
  }
  return sum % 10 === 0;
}

// --- Données personnelles -------------------------------------------------
// L'ordre compte : les motifs les plus spécifiques passent d'abord.
export const PII_DETECTORS = [
  {
    id: 'email',
    label: 'Adresse e-mail',
    re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,
  },
  {
    id: 'iban',
    label: 'IBAN',
    re: /\b[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]{4}){2,7}(?:[ ]?[A-Z0-9]{1,4})?\b/g,
    validate: isValidIban,
  },
  {
    id: 'nir',
    label: 'Numéro de sécurité sociale (NIR)',
    sensible: true,
    re: /\b[12378][ .-]?\d{2}[ .-]?\d{2}[ .-]?(?:\d{2}|2A|2B)[ .-]?\d{3}[ .-]?\d{3}[ .-]?\d{2}\b/gi,
    validate: isValidNir,
  },
  {
    id: 'carte',
    label: 'Numéro de carte bancaire',
    re: /\b(?:\d[ -]?){12,18}\d\b/g,
    validate: luhn,
  },
  {
    id: 'telephone',
    label: 'Téléphone',
    re: /(?:(?:\+|00)33[ .-]?(?:\(0\)[ .-]?)?[1-9]|\b0[1-9])(?:[ .-]?\d{2}){4}\b/g,
  },
  {
    id: 'ip',
    label: 'Adresse IP',
    re: /\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g,
  },
  {
    id: 'date',
    label: 'Date (naissance ?)',
    re: /\b(?:0?[1-9]|[12]\d|3[01])[/.-](?:0?[1-9]|1[0-2])[/.-](?:19|20)\d{2}\b/g,
  },
  {
    id: 'adresse',
    label: 'Adresse postale',
    re: /\b\d{1,4}(?:\s?(?:bis|ter|quater|[A-D]))?,?\s+(?:rue|avenue|av\.|boulevard|bd|place|pl\.|chemin|allée|allee|impasse|route|quai|cours|square|passage|lotissement|lieu-dit|résidence|residence)\s+[^\n,;]{2,60}/gi,
  },
  {
    id: 'code_postal_ville',
    label: 'Code postal + ville',
    re: /\b(?:0[1-9]|[1-8]\d|9[0-5]|2A|2B|97[1-6])\d{3}\s+[A-ZÉÈÀÂÎÔÛÇ][A-Za-zÀ-ÿ' -]{1,40}\b/g,
  },
];

// --- Secrets ---------------------------------------------------------------
export const SECRET_PATTERNS = [
  { id: 'anthropic_key', label: 'Clé API Anthropic', re: /sk-ant-[A-Za-z0-9_-]{20,}/g },
  { id: 'openai_key', label: 'Clé API OpenAI', re: /sk-(?:proj-|svcacct-|admin-)?[A-Za-z0-9_-]{20,}/g },
  { id: 'github_token', label: 'Token GitHub', re: /\b(?:ghp|gho|ghu|ghs|ghr|github_pat)_[A-Za-z0-9_]{20,}/g },
  { id: 'slack_token', label: 'Token Slack', re: /\bxox[abposr]-[A-Za-z0-9-]{10,}/g },
  { id: 'aws_key', label: 'Clé AWS', re: /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/g },
  { id: 'google_key', label: 'Clé API Google', re: /\bAIza[0-9A-Za-z_-]{35}\b/g },
  { id: 'stripe_key', label: 'Clé Stripe', re: /\b(?:sk|rk|pk)_(?:live|test)_[A-Za-z0-9]{16,}/g },
  { id: 'hubspot_token', label: 'Token HubSpot', re: /\bpat-(?:eu|na)\d-[a-f0-9-]{30,}/g },
  { id: 'notion_token', label: 'Token Notion', re: /\b(?:secret_|ntn_)[A-Za-z0-9]{30,}/g },
  { id: 'airtable_token', label: 'Token Airtable', re: /\bpat[A-Za-z0-9]{14}\.[a-f0-9]{64}\b/g },
  { id: 'brevo_key', label: 'Clé API Brevo', re: /\bxkeysib-[A-Za-z0-9-]{20,}/g },
  { id: 'jwt', label: 'JWT', re: /\beyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g },
  { id: 'bearer', label: 'En-tête Bearer', re: /\bBearer\s+[A-Za-z0-9._~+/=-]{12,}/g },
  { id: 'private_key', label: 'Clé privée', re: /-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g },
  { id: 'url_credentials', label: 'Identifiants dans une URL', re: /\b[a-z][a-z0-9+.-]*:\/\/[^\s/:@]+:[^\s/@]+@/gi },
];

// Webhooks et URLs à usage unique : quiconque les connaît peut déclencher le flux.
export const WEBHOOK_PATTERNS = [
  /https?:\/\/hooks\.slack\.com\/[^\s"']+/g,
  /https?:\/\/(?:ptb\.|canary\.)?discord(?:app)?\.com\/api\/webhooks\/[^\s"']+/g,
  /https?:\/\/hook\.[a-z0-9]+\.make\.com\/[^\s"']+/g,
  /https?:\/\/hooks\.zapier\.com\/[^\s"']+/g,
  /https?:\/\/[^\s"'/]+\/webhook(?:-test)?\/[^\s"']+/g,
  /https?:\/\/[^\s"']*\.webhook\.office\.com\/[^\s"']+/g,
];

export const SECRET_KEY_RE =
  /(?:^|[_-])(?:api[_-]?key|apikey|x[_-]?api[_-]?key|access[_-]?key|secret|client[_-]?secret|token|access[_-]?token|refresh[_-]?token|auth|authorization|password|passwd|pwd|private[_-]?key|signature|cookie|session|sessionid|webhook[_-]?secret|bearer)(?:$|[_-])/i;

export const SENSITIVE_QUERY_PARAMS = /^(?:key|api_?key|apikey|token|access_token|auth|sig|signature|secret|password|code)$/i;
