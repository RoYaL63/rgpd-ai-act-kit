---
titre: Checklist d'audit d'un workflow (n8n, Make, Zapier, agent)
mis_a_jour: 2026-12-05
---

# Audit d'un workflow d'automatisation

À appliquer sur un export JSON n8n, un blueprint Make, une capture de scénario ou une description.

## 0. Avant tout : l'export est-il propre ?

- [ ] L'export contient-il des **secrets** (clés API, `Authorization`, tokens, mots de passe) ? → prévenir l'utilisateur, recommander de **révoquer** ces clés si l'export a circulé, et de passer par le sanitizer (site du kit ou `npx rgpd-kit sanitize`).
- [ ] n8n : `pinData` non vide = **données réelles** dans l'export. Make : `metadata.restore` contient souvent des libellés de comptes (e-mails).
- [ ] Ne jamais recopier dans le rapport une donnée personnelle trouvée dans l'export : la désigner (« un e-mail en dur dans le nœud X »).

## 1. Inventaire

Pour chaque nœud ou module : nom, type, **service** (voir `vendors/INDEX.md` → colonnes n8n / Make / domaines), action (lecture, écriture, envoi), déclencheur ou non.

- n8n : `nodes[].type` (ex. `n8n-nodes-base.hubspot`, `@n8n/n8n-nodes-langchain.lmChatOpenAi`), `credentials`, `parameters.url` des `httpRequest`.
- Make : `flow[].module` (`app:action`, ex. `hubspotcrm:createContact`), routes imbriquées (`routes[].flow`), `onerror`.
- Nœuds HTTP génériques : identifier le service par le domaine appelé.
- Nœuds Code / Function : lire le code, il peut appeler des API ou journaliser des données.
- **Connexions** : vérifier `connections` (n8n) ou les routes (Make). Des nœuds orphelins ou désactivés signalent un export incomplet : le dire, et s'appuyer sur la description de l'utilisateur.
- **Noms des credentials et connexions** (« OpenAI compte perso », une adresse e-mail) : ce sont des indices sur **qui possède les comptes** (l'agence ou le client), donc sur les rôles RGPD (art. 28) et AI Act (fournisseur ou déployeur). Ne pas recopier les adresses.
- **Domaine HTTP inconnu du registre** : ne rien affirmer sur ce service. Le signaler ❓, demander son identité, et donner la méthode de vérification (DPA, région, sous-traitants, liste DPF : `vendors/_listes-officielles.md`). S'interroger d'abord sur la nécessité de l'appel (minimisation).

## 2. Cartographie des flux de données

Construire le tableau : **source → transformation → destination**, avec pour chaque flux :

| Étape | Service | Données | Pays / région | Rôle du service | DPA ? |
|---|---|---|---|---|---|

Questions :
- **Texte libre** (message, commentaire, transcription) : des données sensibles peuvent y être fournies **spontanément** (santé, handicap, grossesse, religion…). Leur réception n'est pas fautive, mais les **traiter** (stocker, envoyer à un LLM, publier dans Slack) suppose une exception de l'art. 9.2. Recommander : champs fermés, avertissement sous le champ, canal dédié (ex. référent handicap), filtre ou pseudonymisation avant les tiers.
- Quelles **catégories** de données transitent ? Repérer les champs (`email`, `phone`, `nom`, `adresse`, `date_naissance`, `message` libre…). Un champ de **texte libre** peut contenir n'importe quoi, y compris des données de santé : à signaler.
- Y a-t-il des **données sensibles** (art. 9 : santé, origine, opinions, religion, syndicat, génétique, biométrie, vie ou orientation sexuelle) ? des données d'infraction (art. 10) ? un **NIR** ? des **mineurs** ?
- Où sont **stockées** les données, y compris de façon involontaire :
  - historique d'exécutions n8n (`saveDataSuccessExecution`, `saveDataErrorExecution`, purge `EXECUTIONS_DATA_PRUNE` / `EXECUTIONS_DATA_MAX_AGE`) ;
  - historique Make (option « Data is confidential », exécutions incomplètes / DLQ) ;
  - data stores, Google Sheets « de log », canaux Slack d'erreur, e-mails d'alerte ;
  - mémoire d'agent, bases vectorielles (RAG), journaux du fournisseur LLM.
- Y a-t-il un **transfert hors UE** (service américain, région US, sous-traitants) ? → `themes/transferts-hors-ue.md`.

## 3. Contrôles RGPD

| Contrôle | Référence | Fiche |
|---|---|---|
| Finalité déterminée et explicite ; pas de réutilisation incompatible | art. 5.1.b, 6.4 | bases-legales |
| Base légale identifiée pour chaque finalité | art. 6 | bases-legales |
| Si consentement : libre, spécifique, éclairé, univoque, prouvable, retirable ; jamais tacite | art. 4.11, 7, cons. 32 | consentement |
| Données sensibles : exception de l'art. 9.2 applicable ? HDS si santé hébergée pour un tiers | art. 9 ; CSP L.1111-8 | donnees-sensibles, donnees-sante-hds |
| Minimisation : seules les données nécessaires vont à chaque service (surtout au LLM) | art. 5.1.c, 25 | minimisation-pseudonymisation, llm-et-donnees-personnelles |
| Information des personnes (formulaire, mentions) | art. 12-14 | information-transparence |
| Chaque service est sous DPA (art. 28) ; sous-traitants ultérieurs connus | art. 28 | sous-traitance-dpa |
| Transferts encadrés (adéquation / DPF / CCT) | chap. V | transferts-hors-ue |
| Durées de conservation définies et appliquées (purge) | art. 5.1.e | conservation |
| Sécurité : secrets dans le gestionnaire de credentials, webhooks authentifiés, accès restreints, chiffrement | art. 32 | securite-violations |
| Droits des personnes : peut-on retrouver et supprimer une personne dans **tous** les outils du flux ? | art. 15-21 | droits-des-personnes |
| Décision produisant des effets juridiques ou significatifs prise **uniquement** par la machine ? | art. 22 | decision-automatisee-profilage |
| AIPD nécessaire ? | art. 35 + liste CNIL | aipd |
| Inscription au registre | art. 30 | registre-des-traitements |
| Prospection : B2B / B2C, consentement e-mail/SMS | CPCE L.34-5 | prospection-commerciale |
| Enrichissement de contacts (Kaspr, Dropcontact…) : base légale, information art. 14 | art. 6.1.f, 14 | enrichissement-de-contacts |

## 4. Contrôles AI Act (si un modèle d'IA intervient)

1. Est-ce un **système d'IA** au sens de l'art. 3.1 ? (un appel LLM intégré à une chaîne qui produit des sorties influençant des décisions ou des contenus : en général oui)
2. **Rôle** de l'utilisateur et de son client : fournisseur (art. 3.3, art. 25) ou déployeur (art. 3.4) ? → `themes/ai-act-qualification.md`
3. **Pratique interdite** ? (art. 5) → `themes/ai-act-pratiques-interdites.md`
4. **Haut risque** ? (art. 6 + annexe III : recrutement, éducation/évaluation, crédit, accès aux services essentiels…) → `themes/ai-act-haut-risque.md`
5. **Transparence** (art. 50) : chatbot qui parle à des personnes, contenus générés publiés, deepfakes → `themes/ai-act-transparence.md`
6. **Maîtrise de l'IA** (art. 4) des personnes qui utilisent le système → `themes/ai-act-maitrise-ia.md`
7. Calendrier : l'obligation est-elle **déjà applicable** à la date du jour ? → `themes/ai-act-calendrier.md`

## 5. Recommandations types

- Pseudonymiser ou retirer les champs inutiles **avant** le nœud LLM (nœud Set/Edit Fields, Code).
- Choisir une offre avec **DPA**, **résidence UE**, **sans entraînement** sur les données, rétention minimale (voir fiche du fournisseur).
- n8n : `saveDataSuccessExecution: none` pour les flux qui traitent des données personnelles, purge des exécutions, pas de `pinData` réel, workflow d'erreur qui n'envoie pas le contenu.
- Make : activer « Data is confidential », désactiver le stockage des exécutions incomplètes si non nécessaire, zone `eu1`/`eu2`.
- Webhooks : authentification (header secret, basic auth, signature HMAC), ne jamais publier l'URL.
- Prévoir un sous-workflow « droit à l'effacement » qui supprime la personne dans chaque outil.
- Documenter le traitement (fiche registre) et l'information des personnes.
