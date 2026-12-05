---
title: Exemple d'audit d'un workflow n8n
description: Ce que produit le skill sur un workflow fictif (formulaire de candidature d'une école → enrichissement → OpenAI → Google Sheets → Slack).
sidebar:
  order: 5
---

Rapport produit par le skill (version condensée) à partir de l'export **fictif** [`tools/test/fixtures/n8n-exemple.json`](https://github.com/RoYaL63/rgpd-ai-act-kit/blob/main/tools/test/fixtures/n8n-exemple.json), avec cette demande :

> « Je suis une agence d'automatisation. Pour une école de formation professionnelle, j'ai fait ce workflow n8n : un formulaire de contact/candidature arrive par webhook, on enrichit le contact, OpenAI résume la demande, ça part dans Google Sheets et une alerte Slack. Audite-le RGPD et AI Act. »

---

> **Base à jour au 05/12/2026.** Points provisoires : lignes directrices de la Commission sur l'art. 6 (haut risque) encore en projet ; autorité française compétente pour l'AI Act pas encore désignée.

## Synthèse

**Risque global élevé.** Trois priorités :

1. révoquer les clés exposées et nettoyer l'export (secrets en clair, `pinData` avec une donnée de santé et un NIR) ;
2. couper le NIR et le texte libre avant d'envoyer quoi que ce soit aux tiers ;
3. signer les DPA et passer OpenAI, Sheets et Slack en région UE.

Côté AI Act, résumer une **candidature à une formation** touche l'**annexe III, point 3 a)** (admission). Un résumé neutre peut relever de la dérogation de l'art. 6.3 d) (tâche préparatoire). Dès que le système note, classe ou filtre les candidats, il devient haut risque, avec des obligations au **2 décembre 2027**.

| # | Point | Verdict | Certitude | Référence |
|---|---|---|---|---|
| 1 | Secrets en clair dans l'export (clé dans l'URL, Bearer) | ❌ Non conforme | TEXTE | RGPD art. 32 |
| 2 | `pinData` avec données d'apparence réelle (santé, NIR) | ❌ Non conforme | TEXTE | art. 5.1.c, 5.1.f, 32 |
| 3 | Données personnelles en dur (e-mail de debug, nom et téléphone dans Slack) | ❌ Non conforme | TEXTE | art. 5.1.b, 5.1.c |
| 4 | NIR collecté par un formulaire de contact | ❌ Non conforme | TEXTE | Loi I&L art. 30 |
| 5 | Texte libre pouvant contenir des données de santé, envoyé sans filtre à 4 tiers | ⚠️ Risque | INTERPRÉTATION | art. 9, 5.1.c, 25 |
| 6 | Webhook sans authentification | ❌ Non conforme (probable) | INTERPRÉTATION | art. 32 |
| 7 | Enrichissement par un service inconnu du registre | ⚠️ / ❓ | ZONE GRISE | art. 6.1.f, 14, 28 |
| 8 | OpenAI : DPA, région US par défaut, compte « perso » | ⚠️ Risque | TEXTE + fiche fournisseur | art. 28, 44-46 |
| 9 | Google Sheets via le compte individuel d'une personne de l'agence | ⚠️ Risque | INTERPRÉTATION | art. 28, 32 |
| 10 | Slack : données dans l'alerte, US par défaut, rétention illimitée | ⚠️ Risque | fiche fournisseur | art. 5.1.c, 5.1.e, 28 |
| 11 | Exécutions n8n conservées (réglage par défaut) | ⚠️ Risque | TEXTE | art. 5.1.e |
| 12-14 | Information, base légale, durées de conservation | ❓ À clarifier | — | art. 6, 13, 5.1.e |
| 15 | Effacement dans les 5 lieux de stockage | ⚠️ Risque | INTERPRÉTATION | art. 15-21 |
| 16 | Décision entièrement automatisée | ✅ Aucune visible | INTERPRÉTATION | art. 22 |
| 17 | AIPD | ❓ Probable si candidatures | DOCTRINE | art. 35 |
| 18 | Rôles agence / école | ❓ À clarifier | TEXTE | art. 28, 30 |
| 19 | AI Act : annexe III 3 a) | ⚠️ | ZONE GRISE | art. 6.2, 6.3 |
| 20 | AI Act : maîtrise de l'IA | ❓ À démontrer | TEXTE | art. 4 |
| 21 | AI Act : transparence | ℹ️ Art. 50.1 non applicable (pas d'interaction directe) | INTERPRÉTATION | art. 50 |

## Extrait du détail : le texte libre (point 5)

- **Constat** : le champ `message` est libre ; l'exemple montre qu'il porte facilement une donnée de santé. Il part tel quel à OpenAI, puis dans Sheets.
- **Pourquoi** : une donnée de santé est toute information révélant l'état de santé, « quelle qu'en soit la source » (cons. 35, `TEXTE`). Les données permettant de **déduire** une information sensible relèvent aussi de l'art. 9 (CJUE C-184/20, `DOCTRINE`).
- **Interprétation** (`ZONE GRISE`) : une candidate signale une grossesse ou un handicap pour obtenir un aménagement. Lecture 1 : donnée fournie spontanément, mais la **traiter** (stocker, envoyer à un LLM) exige une exception de l'art. 9.2. Lecture 2 : le traitement automatique de tout le texte n'a pas cette finalité, il faut minimiser en amont. Retenu : minimiser, et orienter ces demandes vers le référent handicap. L'HDS ne s'impose probablement pas : une école ne fait ni prévention, ni diagnostic, ni soins.
- **Solution** : champs fermés (formation visée, type de demande, case « contacter le référent handicap »), avertissement sous le champ, nœud Code de pseudonymisation avant OpenAI.
- **Effort** : moyen.

## Qualification AI Act

- **Système d'IA** : oui (appel gpt-4o qui produit un résumé destiné à orienter le traitement).
- **Rôle** (`ZONE GRISE`) : l'école fait développer et met en service sous son nom, donc elle est fournisseur et déployeur ; ou l'agence garde la maîtrise (credentials, prompts, réutilisation), donc elle est fournisseur. **À trancher par contrat.**
- **Haut risque** : le prompt actuel (« Résume la demande… ») n'évalue pas la personne. Si le prompt évolue (motivation, adéquation, score, tri), le système devient haut risque.
- **Applicable aujourd'hui** : art. 4 (former les chargés d'admission aux limites du résumé). **Au 2 décembre 2027** : régime haut risque si le système glisse vers l'évaluation.

## À faire

- [ ] **P1** : révoquer clé et jeton ; purger `pinData` ; retirer le NIR et les données en dur ; authentifier le webhook.
- [ ] **P2** : supprimer l'enrichissement (ou le justifier, l'informer, le contractualiser) ; OpenAI en projet UE (`eu.api.openai.com`), DPA, ZDR, prompt sans nom ; Sheets dans le Workspace de l'école ; Slack sans donnée personnelle ; `saveDataSuccessExecution: none`.
- [ ] **P3** : mention art. 13, durées et purge, sous-workflow d'effacement, contrat art. 28 agence ↔ école, fiche registre, test AIPD, analyse documentée annexe III / art. 6.3.

*Analyse indicative, ne constitue pas un avis juridique.*
