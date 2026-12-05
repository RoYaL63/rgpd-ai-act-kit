#!/usr/bin/env node
// Outils en ligne de commande. Tout s'exécute en local : aucune donnée n'est envoyée.
import { readFileSync } from 'node:fs';
import { sanitizeWorkflow, inventory } from './sanitize.js';
import { pseudonymize, pseudonymizeCSV } from './anonymize.js';

const [cmd, file, ...rest] = process.argv.slice(2);
const flags = new Set(rest);
const USAGE = `Usage :
  rgpd-kit sanitize <workflow.json> [--keep-pii] [--resource-ids] [--report]
  rgpd-kit inventory <workflow.json>
  rgpd-kit pseudo <fichier.txt|fichier.csv> [--masque] [--mapping]

Le résultat est écrit sur la sortie standard ; le rapport sur la sortie d'erreur.`;

if (!cmd || !file) {
  console.error(USAGE);
  process.exit(2);
}
const input = readFileSync(file === '-' ? 0 : file, 'utf8');

if (cmd === 'sanitize') {
  const res = sanitizeWorkflow(input, { personalData: !flags.has('--keep-pii'), resourceIds: flags.has('--resource-ids') });
  process.stdout.write(JSON.stringify(res.output, null, 2) + '\n');
  console.error(`Format : ${res.format} — ${res.report.length} élément(s) nettoyé(s) ${JSON.stringify(res.summary)}`);
  if (flags.has('--report')) for (const r of res.report) console.error(`  ${r.type.padEnd(18)} ${r.path}  (${r.detail})`);
} else if (cmd === 'inventory') {
  process.stdout.write(JSON.stringify(inventory(input), null, 2) + '\n');
} else if (cmd === 'pseudo') {
  const mode = flags.has('--masque') ? 'masque' : 'jeton';
  const res = file.endsWith('.csv') ? pseudonymizeCSV(input, { mode }) : pseudonymize(input, { mode });
  process.stdout.write(res.output + '\n');
  console.error(`Remplacements : ${JSON.stringify(res.stats)}`);
  console.error('Rappel : il s\'agit de pseudonymisation, pas d\'anonymisation (RGPD, considérant 26).');
  if (flags.has('--mapping')) for (const [k, v] of res.mapping) console.error(`  ${v} ← ${k}`);
} else {
  console.error(USAGE);
  process.exit(2);
}
