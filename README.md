# Kit RGPD & AI Act — pour devs et automatisations

**Par Otterwise Solutions.** Base de connaissance sourcée, skill Claude, pack ChatGPT et outils 100 % locaux pour **vérifier, contredire et construire** des applications et des automatisations (n8n, Make, Zapier, agents LLM, chatbots) au regard du **RGPD**, du droit français associé et du **règlement européen sur l'IA (AI Act)**.

🌐 **Site, documentation et outils : https://royal63.github.io/rgpd-ai-act-kit/**

> Ce kit n'est pas un avis juridique. Le droit s'interprète : chaque réponse distingue ce que dit le texte, la position des autorités, une interprétation argumentée et les zones grises.

## Ce que ça fait

| Mode | Exemple de demande | Résultat |
|---|---|---|
| **Brief** | « Je dois construire un agent qui trie les candidatures d'une école avec Claude et HubSpot » | Questions de cadrage, puis brief *privacy by design* : base légale, outils recommandés, obligations déclenchées (AIPD, DPA, HDS, AI Act haut risque…) |
| **Build** | « Comment envoyer ces formulaires à un LLM sans problème RGPD ? » | Architecture conforme, réglages n8n/Make, textes d'information prêts à l'emploi |
| **Audit** | Export n8n, blueprint Make, URL, capture d'écran, prompt | Rapport : cartographie des données, verdicts ✅ ❌ ⚠️ ❓ avec article et niveau de certitude, solutions |
| **Question** | « Un consentement tacite, ça existe ? », « Mistral a-t-il un DPA ? » | Réponse sourcée |

## Installer

**Claude Code** (mises à jour automatiques) :

```text
/plugin marketplace add RoYaL63/rgpd-ai-act-kit
/plugin install rgpd-ai-act@otterwise
```

**Claude Desktop / claude.ai** : importez [`rgpd-ai-act-skill.zip`](https://royal63.github.io/rgpd-ai-act-kit/downloads/rgpd-ai-act-skill.zip) dans les Skills.

**ChatGPT** : GPT personnalisé ou Projet avec [`gpt/instructions.md`](gpt/instructions.md) et les fichiers de [`gpt/connaissances/`](gpt/connaissances/) — voir [le guide](https://royal63.github.io/rgpd-ai-act-kit/demarrer/chatgpt/).

**n8n, Make, autres agents** : [`gpt/prompt-systeme-autonome.md`](gpt/prompt-systeme-autonome.md) comme message système.

## Outils (dans le navigateur, rien n'est envoyé)

- **Sanitizer de workflows** n8n / Make : retire clés API, credentials, webhooks, `pinData`, données personnelles ; affiche un inventaire RGPD (services, DPA, région, DPF, HDS).
- **Pseudonymiseur** texte et CSV : e-mails, téléphones, noms, adresses, NIR (clé vérifiée), IBAN (mod 97), cartes, IP ; jetons cohérents.
- **Questionnaire AI Act** : interdit / haut risque / transparence / minimal, rôle fournisseur ou déployeur, obligations applicables à la date du jour.
- **Test AIPD** : liste CNIL + critères européens.
- **Générateurs** : fiche registre (art. 30), mention d'information (art. 13), checklist DPA (art. 28), mention IA (AI Act art. 50).

En ligne de commande :

```bash
npx github:RoYaL63/rgpd-ai-act-kit sanitize workflow.json > workflow-propre.json
npx github:RoYaL63/rgpd-ai-act-kit pseudo contacts.csv > contacts-pseudo.csv
```

## Contenu de la base

- **Textes officiels** : RGPD (99 articles, 173 considérants) et AI Act (version consolidée intégrant le règlement 2026/1744 : 119 articles, 14 annexes, 180 considérants), découpés article par article depuis l'Office des publications de l'UE.
- **Droit français** : loi Informatique et Libertés, CPCE L.34-5, Code de la santé publique (HDS).
- **Fiches thématiques** : consentement, bases légales, données sensibles, santé et HDS, cookies, prospection, transferts, sous-traitance, AIPD, LLM, bonnes pratiques d'automatisation, et l'ensemble de l'AI Act (calendrier, qualification, interdictions, haut risque, transparence, GPAI, maîtrise de l'IA).
- **Registre des fournisseurs** : n8n, Make, Zapier, OpenAI, Anthropic, Mistral, Google, Microsoft, HubSpot, Notion, Airtable, Supabase, Brevo, Stripe, Calendly, Slack, Typeform… DPA, résidence UE, DPF, HDS, entraînement sur vos données, avec date de vérification et sources.

## Rester à jour

Chaque lundi, une GitHub Action :
1. interroge l'Office des publications de l'UE pour détecter une **nouvelle version consolidée ou un rectificatif** du RGPD et de l'AI Act, régénère les articles et ouvre une *pull request* ;
2. relève les **nouvelles publications** de la CNIL, de l'EDPB et de la Commission, et ouvre une *issue* à examiner ;
3. met à jour [`veille.json`](https://royal63.github.io/rgpd-ai-act-kit/veille.json), que le skill consulte à chaque analyse pour prévenir si sa base est en retard.

## Structure

```
knowledge/        source de vérité (textes, fiches, fournisseurs YAML, checklists, VEILLE.md)
skill-src/        SKILL.md et instructions ChatGPT (rédigés à la main)
plugin/           skill Claude généré + marketplace (.claude-plugin/)
gpt/              pack ChatGPT généré
tools/            bibliothèque JS : sanitizer, pseudonymiseur, CLI, tests
site/             site Astro Starlight (doc + outils)
scripts/          legal_texts.py (textes officiels), news.py (veille), build.mjs (génération)
```

Développement :

```bash
npm install
npm test                 # tests des outils
npm run build            # régénère plugin/, gpt/ et les pages
npm run site:dev         # site en local
python3 scripts/legal_texts.py check   # textes à jour ?
```

## Contribuer

Corrections, nouveaux fournisseurs, décisions récentes : issues et *pull requests* bienvenues. Lisez [`CONVENTIONS.md`](CONVENTIONS.md) (sources obligatoires, niveaux de certitude, gabarits).

## Licences

- Code (`tools/`, `scripts/`, `site/`) : [MIT](LICENSE).
- Fiches et contenus rédigés (`knowledge/themes`, `knowledge/vendors`, `knowledge/checklists`, `skill-src`) : [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr).
- Textes législatifs : © Union européenne, https://eur-lex.europa.eu, réutilisation autorisée (décision 2011/833/UE) ; Légifrance (licence ouverte). Seules les versions publiées au Journal officiel font foi.
