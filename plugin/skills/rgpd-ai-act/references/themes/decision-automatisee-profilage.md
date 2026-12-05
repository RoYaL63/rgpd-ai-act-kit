---
titre: Décision automatisée et profilage
slug: decision-automatisee-profilage
domaine: rgpd
mis_a_jour: 2026-12-05
articles: ["RGPD art. 4.4", "RGPD art. 13.2.f", "RGPD art. 14.2.g", "RGPD art. 15.1.h", "RGPD art. 21", "RGPD art. 22", "RGPD art. 35.3.a", "RGPD cons. 71", "Loi I&L art. 47"]
sources:
  - titre: "RGPD – EUR-Lex"
    url: https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
  - titre: "G29 (repris par l'EDPB) – Lignes directrices sur la décision individuelle automatisée et le profilage, WP251 rev.01"
    url: https://ec.europa.eu/newsroom/article29/items/612053
  - titre: "CNIL – Profilage et décision entièrement automatisée"
    url: https://www.cnil.fr/fr/profilage-et-decision-entierement-automatisee
  - titre: "CJUE, 7 décembre 2023, SCHUFA Holding (Scoring), C-634/21"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-634/21
  - titre: "CJUE, 27 février 2025, Dun & Bradstreet Austria, C-203/22"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-203/22
  - titre: "CNIL – Liste des traitements pour lesquels une AIPD est requise (PDF)"
    url: https://www.cnil.fr/sites/cnil/files/atoms/files/liste-traitements-aipd-requise.pdf
  - titre: "Parlement européen – Legislative Train, Digital Omnibus"
    url: https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package
---

# Décision automatisée et profilage

## L'essentiel
- Le **profilage** (art. 4.4) consiste à évaluer automatiquement des aspects personnels : rendement, situation économique, santé, préférences, fiabilité, comportement, localisation. Il est permis, mais doit avoir une base légale, être annoncé et pouvoir faire l'objet d'une opposition (art. 21).
- L'**art. 22** interdit en principe les décisions **fondées exclusivement** sur un traitement automatisé (profilage compris) qui produisent des **effets juridiques** ou affectent la personne **de manière significative de façon similaire**.
- **Exceptions** : décision nécessaire à un contrat, autorisée par la loi, ou fondée sur le consentement explicite. Elles s'accompagnent de garanties : intervention humaine, possibilité d'exprimer son point de vue et de contester.
- **SCHUFA (CJUE C-634/21)** : un **score** calculé par un tiers est lui-même une « décision » au sens de l'art. 22 s'il joue un **rôle déterminant** dans la décision finale. Il ne suffit pas qu'un humain signe en bout de chaîne.
- **Droit à une explication** (art. 15.1.h, CJUE C-203/22) : la personne a droit à une explication intelligible de la **procédure et des principes effectivement appliqués**.
- **Tri automatique de CV** avec rejet sans regard humain : cas d'école de l'art. 22 (cons. 71), et AIPD obligatoire selon la liste CNIL.
- Le **scoring de leads** B2B pour prioriser des appels relève en général du profilage simple (pas de l'art. 22). Il bascule dans l'art. 22 s'il exclut ou pénalise des personnes de façon significative.

## Ce que disent les textes
- `TEXTE` **Art. 4.4** : profilage = toute forme de traitement automatisé consistant à utiliser des données personnelles pour évaluer certains aspects personnels, notamment pour analyser ou prédire le rendement au travail, la situation économique, la santé, les préférences, les intérêts, la fiabilité, le comportement, la localisation ou les déplacements.
- `TEXTE` **Art. 22.1** : droit de ne pas faire l'objet d'une décision fondée exclusivement sur un traitement automatisé, y compris le profilage, produisant des effets juridiques ou affectant la personne de manière significative de façon similaire.
- `TEXTE` **Art. 22.2** : exceptions : a) nécessaire à la conclusion ou à l'exécution d'un contrat ; b) autorisée par le droit de l'Union ou de l'État membre, avec des garanties ; c) consentement explicite.
- `TEXTE` **Art. 22.3** : dans les cas a) et c), mesures appropriées, au minimum le droit d'obtenir une **intervention humaine**, d'exprimer son point de vue et de **contester** la décision.
- `TEXTE` **Art. 22.4** : pas de décision automatisée fondée sur des données art. 9, sauf art. 9.2.a ou g avec garanties.
- `TEXTE` **Art. 13.2.f, 14.2.g, 15.1.h** : informer de l'existence d'une décision automatisée et fournir des « informations utiles concernant la logique sous-jacente, ainsi que l'importance et les conséquences prévues ».
- `TEXTE` **Cons. 71** : exemples : refus automatique d'une demande de crédit en ligne, pratiques de recrutement en ligne sans aucune intervention humaine. Ces décisions ne devraient pas concerner un enfant.
- `TEXTE` **Loi I&L art. 47** : aucune décision de justice ne peut être fondée sur un profilage. Il encadre aussi les décisions administratives individuelles automatisées (mention explicite, communication des règles de l'algorithme).

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **WP251 rev.01 (G29, repris par l'EDPB)** : l'art. 22 est une **interdiction de principe**, pas un simple droit d'opposition. L'intervention humaine doit être **significative** : une personne compétente, qui a l'autorité de modifier la décision et qui examine réellement le dossier. Un humain qui valide systématiquement (« rubber stamping ») ne suffit pas. Exemples d'effets similaires : accès à un emploi, au crédit, aux soins, différenciation tarifaire excluante.
- `DOCTRINE` **CJUE C-634/21 SCHUFA (7 déc. 2023)** : l'établissement automatisé, par une agence d'évaluation, d'une **probabilité** (score de solvabilité) constitue une décision au sens de l'art. 22 lorsque le tiers destinataire (la banque) s'en sert **de manière déterminante** pour accorder ou refuser un contrat.
- `DOCTRINE` **CJUE C-203/22 Dun & Bradstreet Austria (27 fév. 2025)** : l'art. 15.1.h donne droit à une explication de la **procédure et des principes concrètement appliqués**, de manière concise, transparente, intelligible et aisément accessible, pour permettre de comprendre et de contester la décision. Il ne s'agit pas nécessairement de communiquer l'algorithme. Un exemple utile consiste à indiquer dans quelle mesure une variation des données aurait changé le résultat. Si des secrets d'affaires ou des données de tiers sont en jeu, ils sont transmis à l'autorité de contrôle ou au juge, qui met en balance. Un refus général est exclu.
- `DOCTRINE` **CNIL, liste AIPD** : les traitements de profilage pouvant conduire à l'**exclusion d'un contrat**, le profilage RH (« traitement visant à faciliter le recrutement, notamment grâce à un algorithme de sélection ») et le profilage à partir de données externes exigent une AIPD.

## Interprétation et zones grises
- `INTERPRÉTATION` **Tri de CV par LLM** :
  - Le LLM **rejette** automatiquement (e-mail de refus envoyé sans relecture) : art. 22 applicable. L'exception « contrat » est discutée pour un recrutement, et le consentement d'un candidat est rarement libre. À éviter.
  - Le LLM **classe** et un recruteur **examine réellement** tous les dossiers : profilage hors art. 22, mais AIPD, information des candidats, contrôle des biais.
  - Le LLM classe et le recruteur ne regarde que le top 10 : l'effet est déterminant (logique SCHUFA). C'est une `ZONE GRISE` qui penche vers l'art. 22.
- `ZONE GRISE` **Scoring de leads** : prioriser des rappels commerciaux B2B n'a en général pas d'effet significatif. En revanche, un score qui exclut des clients d'une offre, fixe un prix différencié ou bloque un compte (anti-fraude) peut en avoir un. Les critères pour trancher : la personne perd-elle l'accès à quelque chose, ou subit-elle un coût ? Un humain peut-il et doit-il revoir le cas ?
- `ZONE GRISE` **Modération automatique** (suspension d'un compte, refus d'une annonce) : il y a souvent un effet significatif. Le DSA impose en outre ses propres garanties aux plateformes.
- **AI Act** : les systèmes d'IA utilisés pour le recrutement et la sélection, l'évaluation des salariés ou l'évaluation de la solvabilité sont classés **à haut risque** (annexe III), avec des obligations propres au déployeur (supervision humaine, information des salariés). Le calendrier d'application a été modifié par l'omnibus IA : voir les fiches AI Act.
- **Réforme en cours, non adoptée au 2026-12-05** : le « Digital Omnibus » (COM(2025) 837) réécrit l'art. 22 sous la forme d'une liste des cas où la décision automatisée est **permise**, notamment lorsqu'elle est nécessaire à un contrat, même si une décision humaine était possible. Le mandat du Conseil (21 oct. 2026) **rétablit le droit** de ne pas faire l'objet d'une telle décision (avec exceptions), supprime la référence à la possibilité d'une décision humaine et ajoute des garanties. Le Parlement n'a pas encore voté.

## Concrètement pour un dev / une automatisation
- **Garde-fou humain** : dans n8n, un nœud « Wait » avec formulaire d'approbation, ou une tâche Slack ou e-mail avec boutons « Valider / Modifier ». Dans Make, un module d'approbation ou une étape manuelle. La décision défavorable ne part **jamais** sans validation humaine tracée (qui, quand, motif).
- **Journaliser** les entrées, le score, la version du modèle et du prompt, la décision et l'intervenant humain. C'est ce qui permet de répondre à une demande d'explication (C-203/22).
- **Explicabilité** : demander au LLM une justification structurée (critères pris en compte), interdire certaines variables (âge, genre, origine, adresse, photo) et les retirer en amont.
- **Information** : mention dans la politique et l'offre d'emploi (« un outil d'IA aide à présélectionner les candidatures ; chaque candidature est examinée par un recruteur ; vous pouvez demander des explications et un réexamen à [contact] »).
- **Tests de biais** : comparer les taux de sélection selon des groupes (avec précaution sur les données utilisées pour le test).
- **Non conforme** : un workflow Typeform → GPT « score de 0 à 100 » → IF score < 60 → Gmail « Nous ne donnerons pas suite » envoyé automatiquement.

## Signaux d'alerte à repérer dans un audit
- Workflow JSON : un nœud LLM ou de classification (`textClassifier`, `informationExtractor`, `agent`) suivi d'un `IF` ou `Switch` sur un score ou un label, puis d'une action définitive (envoi de refus, suppression, blocage de compte, changement de prix) **sans** nœud `wait`, `form` ou d'approbation.
- Prompts contenant « décide si », « accepte ou rejette », « note ce candidat », « évalue la solvabilité », « probabilité de churn » appliqués à des personnes.
- Brief : « présélection automatique des candidats », « refus automatique », « scoring de risque client », « détection de fraude avec blocage ».
- Absence de mention de la logique de décision dans la politique de confidentialité ou l'offre d'emploi.
- Variables sensibles ou indirectes (code postal, prénom, âge, photo, nationalité) transmises au modèle de scoring.
- Absence de journalisation des décisions et de la version du modèle.

## Questions à poser pour trancher
1. Y a-t-il une **décision** à propos d'une personne, ou seulement une aide à la décision ?
2. Cette décision produit-elle un effet juridique ou un effet similaire significatif (emploi, crédit, prix, accès à un service, suspension) ?
3. Un humain compétent examine-t-il réellement chaque cas, avec le pouvoir de modifier la décision ? Ou suit-il le score dans les faits ?
4. Si l'art. 22 s'applique, quelle exception (contrat, loi, consentement explicite) et quelles garanties ?
5. Peut-on expliquer à la personne, simplement, quels critères ont joué et comment ?
6. Des données sensibles ou des mineurs sont-ils concernés ?
7. Une AIPD a-t-elle été réalisée ? Le système relève-t-il du haut risque au sens de l'AI Act ?

## Sources
- RGPD, art. 4.4, 13 à 15, 21, 22 et cons. 71 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- WP251 rev.01 : https://ec.europa.eu/newsroom/article29/items/612053
- CNIL, profilage et décision automatisée : https://www.cnil.fr/fr/profilage-et-decision-entierement-automatisee
- CJUE C-634/21 et C-203/22 : https://curia.europa.eu
- CNIL, liste AIPD : https://www.cnil.fr/sites/cnil/files/atoms/files/liste-traitements-aipd-requise.pdf
- Digital Omnibus (état au 20/11/2026) : https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package
