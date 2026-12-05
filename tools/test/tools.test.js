import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { sanitizeWorkflow, inventory, pseudonymize, pseudonymizeCSV, isValidIban, isValidNir, luhn } from '../src/index.js';

const fx = (f) => readFileSync(new URL(`./fixtures/${f}`, import.meta.url), 'utf8');

test('validateurs', () => {
  assert.ok(isValidIban('FR76 3000 6000 0112 3456 7890 189'));
  assert.ok(!isValidIban('FR76 3000 6000 0112 3456 7890 188'));
  assert.ok(isValidNir('1 85 05 78 006 084 91'));
  assert.ok(!isValidNir('1 85 05 78 006 084 92'));
  assert.ok(luhn('4111 1111 1111 1111'));
  assert.ok(!luhn('4111 1111 1111 1112'));
});

test('n8n : secrets, credentials, webhook, pinData, PII', () => {
  const { format, output, summary } = sanitizeWorkflow(fx('n8n-exemple.json'));
  const s = JSON.stringify(output);
  assert.equal(format, 'n8n');
  assert.deepEqual(output.pinData, {});
  assert.equal(output.staticData, null);
  assert.ok(!s.includes('FAKEKEY123456789'), 'clé dans l\'URL');
  assert.ok(!s.includes('FAKEtokenFAKEtoken'), 'Bearer');
  assert.ok(!s.includes('XyZ123abc'), 'id de credential');
  assert.ok(!s.includes('a1b2c3d4-e5f6'), 'webhookId');
  assert.ok(!s.includes('jeanne.martin@example.fr'), 'e-mail statique');
  assert.ok(!s.includes('06 12 34 56 78'), 'téléphone');
  assert.ok(!s.includes('Durand'), 'nom avec civilité');
  assert.ok(!s.includes('0123456789abcdef0123'), 'instanceId');
  assert.ok(s.includes('{{ $json.body.email }}'), 'les expressions sont conservées');
  assert.ok(s.includes('n8n-nodes-base.googleSheets'), 'la structure est conservée');
  assert.ok(s.includes('1AbCdEfGhIjKlMnOpQrStUvWxYz0123456789'), 'ID de ressource gardé par défaut');
  assert.ok(summary.secret >= 2 && summary.credential === 3);
});

test('n8n : option resourceIds', () => {
  const { output } = sanitizeWorkflow(fx('n8n-exemple.json'), { resourceIds: true });
  assert.ok(!JSON.stringify(output).includes('1AbCdEfGhIjKlMnOpQrStUvWxYz0123456789'));
});

test('Make : connexions, hooks, webhooks Slack, PII', () => {
  const { format, output } = sanitizeWorkflow(fx('make-exemple.json'));
  const s = JSON.stringify(output);
  assert.equal(format, 'make');
  assert.ok(!s.includes('987654'));
  assert.ok(!s.includes('XXXXXXXXXXXXXXXX'));
  assert.ok(!s.includes('paul.dupont@agence.fr'));
  assert.ok(!s.includes('98 76 54 32'));
  assert.ok(s.includes('{{1.email}}'));
  assert.ok(s.includes('hubspotcrm:createContact'));
});

test('inventaire', () => {
  const n = inventory(fx('n8n-exemple.json'));
  assert.equal(n.steps.length, 5);
  assert.ok(n.steps.find((x) => x.type.includes('openAi')).ia);
  assert.ok(n.domains.includes('api.example-enrich.com'));
  assert.ok(n.signals.some((x) => x.includes('pinData')));
  const m = inventory(fx('make-exemple.json'));
  assert.ok(m.steps.some((x) => x.service === 'hubspotcrm'));
  assert.ok(m.steps.some((x) => x.ia));
  assert.ok(m.signals.length >= 2);
});

test('pseudonymisation de texte cohérente', () => {
  const t = 'Bonjour, je suis Claire Dupont (claire.dupont@mail.fr, 06.11.22.33.44). Écrire à claire.dupont@mail.fr. IBAN FR76 3000 6000 0112 3456 7890 189, née le 12/03/1990, 12 rue des Lilas, 63000 Clermont-Ferrand.';
  const { output, stats } = pseudonymize(t);
  assert.ok(!output.includes('Dupont'));
  assert.ok(!output.includes('mail.fr'));
  assert.equal((output.match(/\[EMAIL_1\]/g) || []).length, 2);
  assert.ok(output.includes('[IBAN_1]'));
  assert.ok(output.includes('[DATE_1]'));
  assert.ok(output.includes('[ADRESSE_1]'));
  assert.ok(stats.telephone === 1);
});

test('pas de faux positif grossier', () => {
  const { findings } = pseudonymize('La réunion du comité est fixée. Le Code Civil et la Loi Informatique.');
  assert.equal(findings.length, 0);
});

test('CSV : colonnes reconnues, santé supprimée', () => {
  const csv = 'Prénom;Nom;Email;Formation;Handicap\nLéa;Martin;lea@x.fr;BTS;RQTH\nLéa;Martin;lea@x.fr;Licence;';
  const { output, columns } = pseudonymizeCSV(csv);
  assert.ok(!output.includes('Martin'));
  assert.ok(!output.includes('RQTH'));
  assert.ok(!output.split('\n')[0].includes('Handicap'));
  assert.ok(output.includes('BTS'));
  assert.equal(columns.find((c) => c.header === 'Handicap').action, 'supprimer');
  assert.equal(output.split('\n')[1].split(';')[1], output.split('\n')[2].split(';')[1], 'même personne → même jeton');
});
