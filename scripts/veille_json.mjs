#!/usr/bin/env node
// Met à jour site/public/veille.json après la veille hebdomadaire :
// date de vérification + alertes (textes modifiés, nouvelles publications).
// Usage : node scripts/veille_json.mjs textes.txt news.md
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(ROOT, 'site', 'public', 'veille.json');
const [textesFile, newsFile] = process.argv.slice(2);
const read = (f) => (f && fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '');
const today = new Date().toISOString().slice(0, 10);

const v = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
const alertes = [];
const textes = read(textesFile).trim();
if (textes && !/à jour/.test(textes)) for (const l of textes.split('\n')) alertes.push({ date: today, type: 'texte', message: l });
for (const l of read(newsFile).split('\n')) {
  const m = l.match(/^- \[(.*)\]\((.*)\) — (.*)$/);
  if (m) alertes.push({ date: today, type: 'publication', message: m[1], url: m[2] });
}
v.derniere_verification = today;
// on garde les 30 dernières alertes
v.alertes = [...alertes, ...(v.alertes || [])].slice(0, 30);
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, JSON.stringify(v, null, 2) + '\n');
console.log(`veille.json : ${alertes.length} nouvelle(s) alerte(s).`);
