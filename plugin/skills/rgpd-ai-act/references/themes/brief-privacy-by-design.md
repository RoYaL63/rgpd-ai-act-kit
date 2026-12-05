---
titre: Brief « privacy by design » – questionnaire avant de construire une appli ou une automatisation
slug: brief-privacy-by-design
domaine: transverse
mis_a_jour: 2026-12-05
articles: ["RGPD art. 5", "RGPD art. 6", "RGPD art. 8", "RGPD art. 9", "RGPD art. 10", "RGPD art. 12-14", "RGPD art. 22", "RGPD art. 25", "RGPD art. 28", "RGPD art. 30", "RGPD art. 32", "RGPD art. 35", "RGPD art. 37", "RGPD art. 44-46", "Loi Informatique et Libertés art. 45", "Loi Informatique et Libertés art. 82", "CSP art. L.1111-8", "CPCE art. L.34-5", "AI Act art. 4", "AI Act art. 5", "AI Act art. 6", "AI Act art. 26", "AI Act art. 50", "AI Act annexe III"]
sources:
  - titre: "CNIL – Guide RGPD du développeur"
    url: https://www.cnil.fr/fr/guide-rgpd-du-developpeur
  - titre: "CNIL – Liste des types d'opérations de traitement pour lesquelles une AIPD est requise"
    url: https://www.cnil.fr/fr/liste-traitements-aipd-requise
  - titre: "CNIL – Analyse d'impact relative à la protection des données (AIPD)"
    url: https://www.cnil.fr/fr/RGPD-analyse-impact-protection-des-donnees-aipd
  - titre: "CNIL – Le registre des activités de traitement"
    url: https://www.cnil.fr/fr/RGPD-le-registre-des-activites-de-traitement
  - titre: "CNIL – Les durées de conservation des données"
    url: https://www.cnil.fr/fr/les-durees-de-conservation-des-donnees
  - titre: "EDPB – Guidelines 4/2019 on Article 25 Data Protection by Design and by Default"
    url: https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-42019-article-25-data-protection-design-and_en
  - titre: "Règlement (UE) 2024/1689 (AI Act)"
    url: https://eur-lex.europa.eu/eli/reg/2024/1689/oj
  - titre: "RGPD – Règlement (UE) 2016/679"
    url: https://eur-lex.europa.eu/eli/reg/2016/679/oj
---

# Brief « privacy by design » – questionnaire avant de construire une appli ou une automatisation

## L'essentiel

- Le brief se remplit **avant** de construire. Il transforme l'art. 25 du RGPD (protection dès la conception et par défaut) en une liste de décisions techniques et documentaires.
- Chaque réponse **déclenche** quelque chose : AIPD, hébergement HDS, DPA, consentement, mention AI Act art. 50, minimisation, durée de conservation, etc. Le tableau ci-dessous est la **table de décision** du mode « brief » du skill.
- Le brief produit trois livrables :
  1. une **fiche registre** (art. 30) pré-remplie ;
  2. une **liste d'actions** à faire avant la mise en production ;
  3. la liste des **documents** à rédiger (mentions d'information, DPA, AIPD, contrat HDS…).
- Une réponse « je ne sais pas » n'est pas bloquante : elle devient une **question ouverte** à trancher, avec le niveau de risque associé.
- Le brief ne remplace pas un avis juridique. Il sert à repérer tôt les sujets qui coûtent cher à corriger après coup (hébergeur non HDS, base légale manquante, logs qui conservent tout, IA à haut risque).

## Ce que disent les textes

- `TEXTE` RGPD art. 25.1 : « compte tenu de l'état des connaissances, des coûts de mise en œuvre et de la nature, de la portée, du contexte et des finalités du traitement ainsi que des risques », le responsable met en œuvre, **tant au moment de la détermination des moyens** du traitement qu'au moment du traitement lui-même, des mesures appropriées. L'art. 25.2 impose la protection **par défaut** (quantité, étendue, durée, accessibilité).
- `TEXTE` RGPD art. 5 : licéité, loyauté, transparence ; limitation des finalités ; minimisation ; exactitude ; limitation de la conservation ; intégrité et confidentialité ; **responsabilité** (pouvoir démontrer).
- `TEXTE` RGPD art. 6 (bases légales), art. 9 (données sensibles), art. 10 (données d'infractions), art. 8 et loi Informatique et Libertés art. 45 (consentement des mineurs : **15 ans** en France), art. 12-14 (information), art. 22 (décision automatisée), art. 28 (sous-traitants), art. 30 (registre), art. 32 (sécurité), art. 35 (AIPD), art. 37 (DPO), art. 44-46 (transferts).
- `TEXTE` AI Act :
  - art. 4 : **maîtrise de l'IA** des personnes qui utilisent les systèmes (applicable depuis le 2 février 2025) ;
  - art. 5 : **pratiques interdites**, dont la reconnaissance des émotions au travail et dans l'enseignement, la notation sociale et la manipulation ;
  - art. 6 et annexe III : systèmes **à haut risque** (biométrie, infrastructures critiques, **éducation**, **emploi et RH**, accès aux services essentiels dont crédit et assurance santé ou vie, répression, migration, justice et processus démocratiques) ;
  - art. 26 : obligations des **déployeurs** de systèmes à haut risque ;
  - art. 50 : transparence (interaction avec une IA, contenus de synthèse, hypertrucages).

  Calendrier modifié par l'omnibus IA (règlement (UE) 2026/1744) : obligations haut risque de l'annexe III au **2 décembre 2027**. Voir les fiches AI Act du kit.

## Doctrine (CNIL, EDPB, CJUE)

- `DOCTRINE` **EDPB, Guidelines 4/2019 (art. 25)** : la protection dès la conception s'apprécie au moment du **choix des moyens**, y compris le choix des outils et des prestataires. Le responsable reste responsable des choix par défaut de ses outils.
- `DOCTRINE` **AIPD** : la CNIL publie une **liste de traitements pour lesquels l'AIPD est obligatoire** (ex. profilage RH, surveillance des salariés, données de santé traitées par des établissements, données de personnes vulnérables, traitements à grande échelle de données de localisation). Les lignes directrices WP248 rév.01 du G29, reprises par l'EDPB, retiennent **9 critères** ; à partir de **2 critères**, une AIPD est en principe requise :
  1. évaluation ou scoring ;
  2. décision automatisée avec effet ;
  3. surveillance systématique ;
  4. données sensibles ou hautement personnelles ;
  5. grande échelle ;
  6. croisement de jeux de données ;
  7. personnes vulnérables (salariés, patients, mineurs…) ;
  8. usage innovant (dont l'IA) ;
  9. traitement qui empêche d'exercer un droit ou de bénéficier d'un service.
- `DOCTRINE` **CNIL, guide RGPD du développeur** : minimiser les champs, gérer les durées, sécuriser les environnements, ne pas utiliser de données réelles en test, documenter.
- `DOCTRINE` **CNIL, durées de conservation** : trois phases (base active, archivage intermédiaire, suppression ou anonymisation). Des référentiels sectoriels fixent des durées indicatives, par exemple **3 ans** après le dernier contact pour un prospect.

## Interprétation et zones grises

- `INTERPRÉTATION` Le brief est rempli par le **responsable de traitement** (le client), avec le développeur. Le développeur ou l'intégrateur est généralement **sous-traitant** s'il exploite le système pour le client. S'il ne fait que livrer, il n'a pas de rôle RGPD, mais il a un **devoir de conseil** contractuel.
- `INTERPRÉTATION` « Pas de données personnelles » est rarement vrai. Un e-mail professionnel nominatif, un identifiant de compte, une adresse IP dans les logs ou une voix dans un enregistrement sont des données personnelles.
- `ZONE GRISE` **Haut risque AI Act** quand un LLM « aide » un humain (ex. résumer des CV) :
  - lecture 1 : c'est un système de l'annexe III point 4 (recrutement : analyser et filtrer les candidatures, évaluer les candidats), donc à haut risque ;
  - lecture 2 : l'art. 6.3 permet d'écarter la qualification si le système accomplit une **tâche procédurale étroite** ou **améliore** une activité humaine déjà réalisée, sans influencer substantiellement la décision. Le **profilage** de personnes physiques reste toujours à haut risque.

  À documenter au cas par cas.
- `ZONE GRISE` **HDS** : voir [donnees-sante-hds](donnees-sante-hds.md) (coach, école, transcription LLM).

## Concrètement pour un dev / une automatisation

### Mode d'emploi

1. Poser les questions dans l'ordre des blocs. Si une réponse déclenche un niveau **[BLOQUANT]**, le signaler immédiatement : elle peut changer l'architecture.
2. Pour chaque réponse, noter le **déclencheur** dans la liste d'actions.
3. À la fin, générer :
   - (a) la fiche registre ;
   - (b) la liste d'actions classée par priorité ([BLOQUANT] bloquant avant production, [AVANT PROD] à faire avant production, [RECO] bonne pratique) ;
   - (c) les questions ouvertes.

Légende des niveaux : [BLOQUANT] bloquant / changement d'architecture possible · [AVANT PROD] obligation à remplir avant production · [RECO] recommandation.

### Bloc A – Projet et rôles

| # | Question | Réponses typiques | Ce que ça déclenche |
|---|---|---|---|
| A1 | Que doit faire l'appli ou l'automatisation, en une phrase ? Quelle **finalité** principale, et quelles finalités secondaires (statistiques, amélioration, IA, marketing) ? | « Qualifier les leads entrants », « trier les candidatures »… | [AVANT PROD] Une finalité = une fiche registre. Chaque finalité secondaire doit avoir sa propre base légale. Une finalité vague (« améliorer nos services ») doit être précisée. |
| A2 | Qui est le **client / responsable de traitement** ? Qui exploite (vous, le client, un tiers) ? | Le client exploite / nous exploitons pour lui | [AVANT PROD] Si vous exploitez ou hébergez pour le client : **vous êtes sous-traitant**, il faut un DPA art. 28 entre vous et le client. [RECO] Désigner un référent côté client. |
| A3 | L'organisme a-t-il un **DPO** ? | Oui / non / ne sait pas | [RECO] L'associer au brief. [AVANT PROD] Désignation obligatoire (art. 37) pour les organismes publics, le suivi régulier et systématique à grande échelle, ou les données sensibles à grande échelle. |
| A4 | Date de mise en production visée ? Volume de personnes concernées (ordre de grandeur) ? | < 1 000 / 1 000-100 000 / > 100 000 | [AVANT PROD] « Grande échelle » = critère AIPD. [RECO] Planifier la revue avant le lancement. |

### Bloc B – Personnes et données

| # | Question | Réponses typiques | Ce que ça déclenche |
|---|---|---|---|
| B1 | **Quelles catégories de personnes** ? | Clients, prospects, candidats, salariés, patients, élèves, usagers, visiteurs du site | [AVANT PROD] Information adaptée par catégorie. Salariés, candidats, patients et élèves = personnes vulnérables ou en situation de dépendance (critère AIPD). |
| B2 | **Mineurs** concernés ? Âge ? | Non / oui < 15 ans / oui 15-17 ans | [BLOQUANT] Si < 15 ans et base « consentement » pour un service en ligne : **double consentement** du mineur et des parents (LIL art. 45). [AVANT PROD] Information rédigée pour le mineur, AIPD probable, pas de profilage publicitaire. |
| B3 | Lister **chaque champ** collecté ou traité (formulaire, import, API) | Nom, e-mail, téléphone, adresse, CV, photo, IP… | [AVANT PROD] Pour chaque champ : est-il **nécessaire** à la finalité ? Supprimer les champs « au cas où » (art. 5.1.c, 25.2). Rendre facultatifs les champs non indispensables. |
| B4 | Données **sensibles** (santé, handicap, origine, opinions politiques, religion, syndicat, orientation sexuelle, biométrie, génétique) ? Y compris **déductibles** (croisement, C-184/20) ? | Non / oui : lesquelles | [BLOQUANT] Exception art. 9.2 à identifier (souvent le consentement **explicite**). AIPD très probable. Minimisation renforcée. Si **santé** recueillie lors de prévention, diagnostic, soins ou suivi médico-social : **HDS** pour tout stockage tiers (→ B5). |
| B5 | Contexte **santé** : professionnel de santé, établissement, médico-social, mutuelle, application santé ou bien-être ? | Non / oui | [BLOQUANT] Vérifier la certification **HDS v2.0** de chaque hébergeur (liste ANS), le stockage **EEE**, et un contrat avec les clauses de R.1111-11. Pas d'outil SaaS grand public. Voir [donnees-sante-hds](donnees-sante-hds.md). |
| B6 | **NIR** (numéro de sécurité sociale), données d'**infractions** ou de condamnations, données **financières** (IBAN, carte) ? | Non / oui | [BLOQUANT] NIR : uniquement dans les cas prévus par le décret-cadre (LIL art. 30). Hors santé, la paie et les organismes sociaux sont les cas typiques. Sinon **interdit**. Infractions : art. 10 RGPD et LIL art. 46, réservés à certains acteurs. Carte bancaire : PCI-DSS, ne jamais faire transiter de PAN dans une automatisation. |
| B7 | **Sources** des données : la personne elle-même, un import, un partenaire, un achat de fichier, du scraping, une API d'enrichissement ? | — | [AVANT PROD] Données non collectées auprès de la personne : **information art. 14** (avec la source) au plus tard au premier contact. Scraping ou enrichissement : analyse d'intérêt légitime, respect des CGU de la source ; risque élevé (KASPR). Achat de fichier : **preuve** du consentement à la transmission. |
| B8 | Des données de **tiers** sont-elles saisies en texte libre (commentaires, notes, pièces jointes) ? | Oui / non | [RECO] Limiter les champs libres, ou afficher un avertissement « ne saisissez pas d'informations sensibles ». [AVANT PROD] Les champs libres font souvent entrer des données sensibles non prévues. |

### Bloc C – Base légale et information

| # | Question | Réponses typiques | Ce que ça déclenche |
|---|---|---|---|
| C1 | Sur quelle **base légale** repose chaque finalité ? | Contrat, obligation légale, intérêt légitime, consentement, mission d'intérêt public | [AVANT PROD] **Contrat** : seulement pour ce qui est objectivement nécessaire au service demandé. **Intérêt légitime** : documenter la mise en balance (3 étapes) et offrir l'opposition. **Consentement** : case non pré-cochée par finalité, preuve, retrait aussi simple. |
| C2 | Y a-t-il de la **prospection** (e-mail, SMS, téléphone) ? Vers des particuliers ou des pros ? | — | [BLOQUANT] B2C par e-mail ou SMS : consentement préalable (L.34-5), sauf l'exception clients. B2C par téléphone : **opt-in depuis le 11 août 2026**, valable 12 mois maximum, preuve 3 ans. [AVANT PROD] B2B : lien avec la fonction, information et opposition. Voir [prospection-commerciale](prospection-commerciale.md). |
| C3 | Y a-t-il un **site, une landing page ou une appli** avec traceurs (analytics, pixels publicitaires, chat, vidéos intégrées) ? Les **e-mails** contiennent-ils un suivi d'ouverture ? | — | [AVANT PROD] CMP avec refus aussi simple qu'acceptation. Blocage des scripts avant le consentement. Pixels e-mail : consentement sauf sécurité ou délivrabilité stricte. Voir [cookies-traceurs](cookies-traceurs.md). |
| C4 | Où et comment les personnes sont-elles **informées** ? | Mention sous le formulaire, politique de confidentialité, e-mail | [AVANT PROD] Mention de premier niveau au point de collecte (responsable, finalités, base, destinataires, durée, droits, lien vers la politique). Mettre à jour la politique avec **les nouveaux outils et transferts**. |
| C5 | Les données seront-elles **réutilisées** pour une autre finalité (statistiques, entraînement d'IA, revente, partage avec un partenaire) ? | — | [AVANT PROD] Test de compatibilité (art. 6.4) ou nouvelle base légale et nouvelle information. [BLOQUANT] Revente ou partage pour la prospection : consentement spécifique avec la liste des partenaires. Santé : la cession onéreuse est interdite (CSP L.1111-8 VII). |

### Bloc D – Outils, destinataires, pays

| # | Question | Réponses typiques | Ce que ça déclenche |
|---|---|---|---|
| D1 | Lister **tous les outils et services** qui verront passer les données (plateforme d'automatisation, CRM, tableur, ESP, API LLM, stockage, outil de signature, analytics, Slack…) | n8n, Make, HubSpot, Airtable, OpenAI… | [AVANT PROD] Pour chacun : **DPA** (art. 28) signé ou accepté, liste des sous-traitants ultérieurs, mesures de sécurité. Voir les fiches de [knowledge/vendors/](../vendors/). Un outil sans DPA est bloquant pour des données de clients. |
| D2 | **Pays** d'hébergement et de traitement de chaque outil (y compris le support et l'accès à distance) ? | UE / US / autre / inconnu | [AVANT PROD] Hors EEE : décision d'adéquation (DPF : vérifier la certification de l'entité sur la liste officielle) ou CCT + analyse d'impact du transfert. [RECO] Préférer une région UE (Make eu1/eu2, n8n auto-hébergé UE, API LLM avec résidence UE). [BLOQUANT] Santé : stockage **EEE exclusivement** (R.1111-9-1). |
| D3 | Plateforme d'automatisation : **cloud ou auto-hébergée** ? Quelle zone ? | n8n Cloud / n8n self-hosted / Make eu1… | [AVANT PROD] Configurer la rétention des exécutions (n8n : `EXECUTIONS_DATA_SAVE_ON_SUCCESS=none` ou par workflow, `EXECUTIONS_DATA_MAX_AGE` court, « Redact production execution data » ; Make : « Keep data confidential »). Voir [automatisation-bonnes-pratiques](automatisation-bonnes-pratiques.md). |
| D4 | Qui, **en interne**, aura accès aux données et aux historiques d'exécution ? | — | [AVANT PROD] Habilitations par rôle, MFA, comptes nominatifs, pas de credential partagé. |
| D5 | Des **destinataires externes** reçoivent-ils les données (partenaires, clients du client, autorités) ? | — | [AVANT PROD] À lister dans l'information et le registre. Distinguer les sous-traitants des tiers responsables (base légale du partage). |

### Bloc E – Conservation, droits, sécurité

| # | Question | Réponses typiques | Ce que ça déclenche |
|---|---|---|---|
| E1 | **Durée de conservation** pour chaque catégorie de données, et pour chaque **stockage** (base, tableur, data store, logs d'exécution, vector store, sauvegardes) ? | « 3 ans après le dernier contact », « 30 jours », « je ne sais pas » | [AVANT PROD] Fixer une durée par stockage (référentiels CNIL). [AVANT PROD] Implémenter la **purge automatique** (job planifié, TTL, pruning). « Indéfiniment » n'est pas une réponse acceptable. |
| E2 | Comment répondre à une demande d'**accès, de rectification, d'effacement ou d'opposition** ? | — | [AVANT PROD] Prévoir un **workflow de suppression en cascade** dans tous les outils et une **liste d'opposition** propagée. Délai de réponse : 1 mois. |
| E3 | Mesures de **sécurité** : authentification des webhooks et API, stockage des secrets, chiffrement, sauvegardes, journalisation ? | — | [AVANT PROD] Webhooks authentifiés (Header, Basic, JWT, HMAC), secrets dans le gestionnaire de credentials, HTTPS, MFA, logs sans données personnelles, alertes d'erreur **sans** contenu. |
| E4 | Environnement de **test** : quelles données ? | Fictives / copie de production | [AVANT PROD] Données **fictives** ou anonymisées. Pas de pinData réel dans les workflows. Credentials de sandbox. |
| E5 | Que se passe-t-il en cas de **fuite** (webhook exposé, token volé) ? | — | [RECO] Procédure de violation : qualification, registre des violations, notification CNIL **sous 72 h** si risque (art. 33), information des personnes si risque élevé (art. 34). |

### Bloc F – Intelligence artificielle

| # | Question | Réponses typiques | Ce que ça déclenche |
|---|---|---|---|
| F1 | Une **IA** est-elle utilisée ? Laquelle (fournisseur, modèle, offre API ou grand public) ? Hébergée où ? | GPT via API, Claude via Bedrock UE, Mistral, modèle local… | [AVANT PROD] DPA, **pas d'entraînement** sur les données, **rétention** (ZDR si possible), **région** UE. [BLOQUANT] Offre grand public ou clé personnelle pour des données de tiers = à proscrire. Voir [llm-et-donnees-personnelles](llm-et-donnees-personnelles.md). |
| F2 | **Rôle** de l'IA : rédiger, résumer, classer, extraire, converser, **évaluer ou noter des personnes**, **décider** ? | — | [AVANT PROD] Rédiger, résumer ou extraire : minimisation du prompt et relecture. [BLOQUANT] Évaluer, noter ou décider sur des personnes : art. 22 (intervention humaine réelle, droit de contester) et **analyse haut risque AI Act** (→ F4). AIPD (critères « évaluation » + « usage innovant »). |
| F3 | Quelles données personnelles entrent dans le **prompt, le contexte RAG, la mémoire** ? Peut-on pseudonymiser ? | — | [AVANT PROD] Pseudonymiser ou retirer les identifiants avant l'appel. Vector store avec métadonnées de suppression. TTL de la mémoire. Logs d'exécution non conservés. |
| F4 | Le cas d'usage relève-t-il de l'**annexe III de l'AI Act** : recrutement ou gestion RH, éducation (admission, évaluation, surveillance d'examens), crédit ou scoring, assurance santé ou vie, accès aux prestations publiques, biométrie, etc. ? | Non / oui / peut-être | [BLOQUANT] Si oui : système **à haut risque**. Déployeur : obligations de l'art. 26 (usage conforme à la notice, supervision humaine, journaux, information des personnes et des représentants du personnel, AIPD) ; applicables au 2 décembre 2027 pour l'annexe III selon l'omnibus IA. Vérifier l'exception de l'art. 6.3. [BLOQUANT] Vérifier aussi les **pratiques interdites** de l'art. 5 (ex. reconnaissance des émotions au travail ou à l'école). |
| F5 | L'IA **interagit-elle directement** avec des personnes (chatbot, voicebot, agent e-mail) ou **génère-t-elle** des contenus diffusés (texte publié, images, voix, vidéo) ? | — | [AVANT PROD] **AI Act art. 50** : informer que l'on interagit avec une IA ; marquer ou signaler les contenus de synthèse et les hypertrucages. Ajouter la mention dans l'interface et dans les e-mails générés. |
| F6 | Les utilisateurs internes sont-ils **formés** à l'outil d'IA ? | — | [RECO] **AI Act art. 4** (maîtrise de l'IA) : sensibilisation adaptée, consignes d'usage (pas de données sensibles dans les prompts, vérification des sorties). |

### Bloc G – Synthèse automatique (à produire par l'agent)

**AIPD requise ?** Oui si l'une des conditions suivantes est remplie :

- le traitement figure sur la **liste CNIL** ;
- **2 critères ou plus** parmi les 9 critères EDPB/G29 (B1 personnes vulnérables, B2 mineurs, B4 données sensibles, A4 grande échelle, B7 croisement de sources, F1 ou F2 usage innovant ou IA, F2 évaluation ou décision, surveillance systématique, exclusion d'un droit ou service) ;
- un système **à haut risque** de l'AI Act (F4).

**Documents à produire** :

- fiche registre ;
- mentions d'information (art. 13 / 14) ;
- DPA avec chaque sous-traitant (D1), et entre vous et le client si vous exploitez (A2) ;
- analyse d'intérêt légitime (C1) ;
- AIPD ;
- contrat HDS (B5) ;
- CMP et politique cookies (C3) ;
- procédure de droits (E2) ;
- mention IA (F5) ;
- note de qualification AI Act (F4).

**Paramétrages à appliquer** :

- rétention des exécutions ;
- redaction et « Keep data confidential » ;
- authentification des webhooks ;
- secrets ;
- purge planifiée ;
- liste d'opposition ;
- région UE ;
- ZDR ou rétention minimale chez le fournisseur LLM.

**Modèle de fiche registre** (sortie du brief) :

```yaml
traitement: "<nom>"
responsable: "<organisme>"
sous_traitants: ["<outil> (<pays>, DPA: oui/non)"]
finalites:
  - finalite: "<…>"
    base_legale: "<contrat | intérêt légitime | consentement | obligation légale>"
personnes: ["<catégories>"]
donnees: ["<champs>"]
donnees_sensibles: "<aucune | lesquelles + exception art. 9.2>"
mineurs: "<non | oui (âge)>"
sources: ["<…>"]
destinataires: ["<…>"]
transferts_hors_ue: "<non | pays + garantie>"
durees:
  - stockage: "<base / logs d'exécution / vector store / sauvegardes>"
    duree: "<…>"
securite: ["webhooks authentifiés", "secrets chiffrés", "MFA", "rétention des exécutions <…>"]
ia:
  utilisee: <true|false>
  fournisseur: "<…>"
  role: "<…>"
  haut_risque_ai_act: "<non | oui | à analyser>"
  mention_art_50: <true|false>
aipd: "<non requise | requise | réalisée le …>"
hds: "<non applicable | requis : hébergeurs …>"
questions_ouvertes: ["<…>"]
```

## Signaux d'alerte à repérer dans un audit

(Signaux qui montrent qu'aucun brief n'a été fait, ou qu'il est obsolète.)

- Aucune fiche registre pour un workflow en production, ou une fiche qui ne mentionne ni la plateforme d'automatisation ni l'API LLM.
- Formulaire avec des champs sans usage identifiable (date de naissance, adresse postale, situation familiale « pour info »).
- Durée de conservation « indéfinie », ou absence de purge.
- Outils ajoutés au workflow après coup (nouveau nœud SaaS) sans DPA ni mise à jour de l'information.
- IA ajoutée à un flux existant (résumé, scoring) sans réévaluation (AIPD, art. 22, AI Act).
- Champs libres qui contiennent manifestement des données sensibles.
- Données de mineurs ou de patients traitées avec des outils grand public.
- Tests réalisés avec des exports de production.

## Questions à poser pour trancher

1. Le brief a-t-il été rempli **avant** la construction et mis à jour depuis ?
2. Chaque réponse « je ne sais pas » a-t-elle été transformée en action avec un responsable et une échéance ?
3. Les déclencheurs [BLOQUANT] ont-ils été traités avant la mise en production ?
4. La fiche registre produite correspond-elle au workflow **réellement** déployé (comparer avec l'export JSON) ?
5. Quand le brief sera-t-il revu (date ou événement : nouvel outil, nouvelle finalité, ajout d'IA) ?

## Sources

- RGPD : https://eur-lex.europa.eu/eli/reg/2016/679/oj
- AI Act : https://eur-lex.europa.eu/eli/reg/2024/1689/oj
- Loi Informatique et Libertés : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000886460 (voir [../droit-fr/loi-informatique-et-libertes.md](../droit-fr/loi-informatique-et-libertes.md))
- CNIL, guide RGPD du développeur : https://www.cnil.fr/fr/guide-rgpd-du-developpeur
- CNIL, liste des AIPD obligatoires : https://www.cnil.fr/fr/liste-traitements-aipd-requise
- CNIL, AIPD : https://www.cnil.fr/fr/RGPD-analyse-impact-protection-des-donnees-aipd
- CNIL, registre : https://www.cnil.fr/fr/RGPD-le-registre-des-activites-de-traitement
- CNIL, durées de conservation : https://www.cnil.fr/fr/les-durees-de-conservation-des-donnees
- EDPB, Guidelines 4/2019 art. 25 : https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-42019-article-25-data-protection-design-and_en
- G29, lignes directrices AIPD WP248 rév.01 (reprises par l'EDPB) : https://ec.europa.eu/newsroom/article29/items/611236
- Fiches liées : [donnees-sante-hds](donnees-sante-hds.md), [cookies-traceurs](cookies-traceurs.md), [prospection-commerciale](prospection-commerciale.md), [llm-et-donnees-personnelles](llm-et-donnees-personnelles.md), [automatisation-bonnes-pratiques](automatisation-bonnes-pratiques.md)
