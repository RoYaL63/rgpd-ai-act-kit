---
titre: Automatisations (n8n, Make, Zapier) – bonnes pratiques de protection des données
slug: automatisation-bonnes-pratiques
domaine: transverse
mis_a_jour: 2026-12-05
articles: ["RGPD art. 5.1.c", "RGPD art. 5.1.e", "RGPD art. 5.1.f", "RGPD art. 5.2", "RGPD art. 17", "RGPD art. 19", "RGPD art. 25", "RGPD art. 28", "RGPD art. 30", "RGPD art. 32", "RGPD art. 33"]
sources:
  - titre: "n8n – Executions environment variables"
    url: https://docs.n8n.io/hosting/configuration/environment-variables/executions/
  - titre: "n8n – Security environment variables"
    url: https://docs.n8n.io/hosting/configuration/environment-variables/security/
  - titre: "n8n – Workflow settings"
    url: https://docs.n8n.io/workflows/settings/
  - titre: "n8n – Manage execution data"
    url: https://docs.n8n.io/hosting/scaling/execution-data/
  - titre: "n8n Cloud – Manage your data (rétention par plan)"
    url: https://docs.n8n.io/deploy/use-n8n-cloud/configure-cloud/manage-your-data
  - titre: "n8n – Webhook node"
    url: https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/
  - titre: "n8n – Data pinning"
    url: https://docs.n8n.io/data/data-pinning/
  - titre: "Make – Scenario settings"
    url: https://help.make.com/scenario-settings
  - titre: "Make – Scenario history"
    url: https://help.make.com/scenario-history
  - titre: "Make – AI providers and data zones in Make"
    url: https://help.make.com/ai-providers-and-data-zones-in-make
  - titre: "Make – API structure (zones eu1/eu2/us1/us2)"
    url: https://developers.make.com/api-documentation/getting-started/api-structure
  - titre: "CNIL – Guide de la sécurité des données personnelles"
    url: https://www.cnil.fr/fr/guide-de-la-securite-des-donnees-personnelles
  - titre: "CNIL – Le registre des activités de traitement"
    url: https://www.cnil.fr/fr/RGPD-le-registre-des-activites-de-traitement
---

# Automatisations (n8n, Make, Zapier) – bonnes pratiques de protection des données

## L'essentiel

- Une automatisation est **un traitement de données personnelles à part entière**. Elle a une finalité, des sources, des destinataires et des durées. Elle doit apparaître au **registre** (art. 30) et être conçue « privacy by design » (art. 25).
- La plateforme d'automatisation est un **stockage caché** :
  - **historique des exécutions** : n8n auto-hébergé sauvegarde par défaut toutes les exécutions réussies, en erreur et manuelles. Il les garde **336 heures (14 jours)**, dans la limite de **10 000** exécutions (doc n8n, vérifié le 05/12/2026, détail en section 2) ;
  - n8n Cloud : **7 jours** et 2 500 exécutions (Starter), **30 jours** et 25 000 (Pro), durée illimitée et 50 000 (Enterprise) ;
  - Make conserve les données de chaque run selon le plan ;
  - data stores et data tables ;
  - données épinglées (pinData) ;
  - files d'attente de webhooks.
- **Secrets** : jamais en clair dans un nœud, une expression, un Code node ou un export JSON. Utiliser les credentials chiffrés (n8n : `N8N_ENCRYPTION_KEY`), les connexions Make ou un gestionnaire de secrets.
- **Webhooks** : toujours authentifiés (Header auth, Basic auth, JWT ou HMAC), avec liste d'IP autorisées si possible et validation du schéma d'entrée.
- **Gestion d'erreurs** : une alerte Slack ou e-mail ne doit contenir **que** l'ID d'exécution et le nom du nœud, **jamais** `$json` complet.
- **Droits des personnes** : prévoir dès la conception une **suppression en cascade** (CRM, tableur, ESP, vector store, logs) et une liste d'opposition propagée.
- **Tests** avec des **données fictives**, pas des exports de production. Purger les pinData avant de partager ou de versionner un workflow.
- Choisir la **région** (Make eu1/eu2, n8n auto-hébergé dans l'UE) et vérifier les **sous-traitants** de chaque nœud. Chaque nœud tiers est un destinataire.

## En un coup d'œil : signaux d'alerte

Détail dans la section « Signaux d'alerte à repérer dans un audit » plus bas.

- Clé `pinData` non vide dans l'export JSON → données réelles stockées dans le workflow (section 2, pinData).
- Chaîne de type `sk-`, `Bearer `, `api_key=` ou `password` en clair dans un nœud → secret exposé (section 2, Credentials).
- Pas de `saveDataSuccessExecution: "none"` dans `settings`, ou `EXECUTIONS_DATA_PRUNE=false` → historique conservé sans limite justifiée (section 2, tableau).
- Webhook avec `authentication: "none"` ou CORS `*` → déclenchement par n'importe qui (section 5).
- Alerte d'erreur qui envoie `$json` ou `JSON.stringify(...)` vers Slack ou un e-mail → fuite de données dans la messagerie (section 6).
- Scénario Make sans « Keep data confidential », ou organisation en zone `us1` / `us2` → stockage et transfert à analyser (section 3).
- Aucun workflow de suppression, ou désinscription gérée dans un seul outil → droits non exerçables sur toute la chaîne (section 7).

## Ce que disent les textes

- `TEXTE` RGPD art. 25.1 : le responsable met en œuvre, dès la conception, des mesures techniques et organisationnelles appropriées, telles que la pseudonymisation, destinées à mettre en œuvre les principes (minimisation…). Art. 25.2 : **par défaut**, seules les données nécessaires à chaque finalité sont traitées, ce qui vaut pour la quantité collectée, l'étendue du traitement, la **durée de conservation** et l'accessibilité.
- `TEXTE` RGPD art. 5.1.c (minimisation), 5.1.e (limitation de la conservation), 5.1.f (intégrité et confidentialité), 5.2 (**responsabilité** : être en mesure de démontrer la conformité).
- `TEXTE` RGPD art. 30 : le **registre** mentionne notamment les finalités, les catégories de personnes et de données, les destinataires, les transferts hors UE, les délais d'effacement et une description des mesures de sécurité.
- `TEXTE` RGPD art. 28 : chaque service tiers qui traite des données pour votre compte (plateforme d'automatisation, API, SaaS) est un **sous-traitant**. Il faut un contrat, et chaque sous-traitant ultérieur doit être autorisé.
- `TEXTE` RGPD art. 32 : la sécurité doit être adaptée au risque (pseudonymisation, chiffrement, confidentialité, disponibilité, tests réguliers). Art. 33 : une **violation** (ex. webhook ouvert ayant exposé des données, token fuité) doit être notifiée à la CNIL sous **72 h** si elle présente un risque.
- `TEXTE` RGPD art. 17 et 19 : en cas d'effacement, le responsable notifie l'effacement à **chaque destinataire** auquel les données ont été communiquées, sauf impossibilité ou effort disproportionné.

## Doctrine (CNIL, EDPB, CJUE)

- `DOCTRINE` **CNIL, guide de la sécurité des données personnelles** (édition 2024) :
  - gestion des habilitations et authentification forte ;
  - journalisation (traçabilité des accès, conservation des journaux en principe de 6 mois à 1 an) ;
  - chiffrement ;
  - sauvegardes ;
  - gestion des sous-traitants ;
  - sécurisation des API (authentification, limitation de débit, validation des entrées) ;
  - environnements de développement **sans données réelles** ou avec des données anonymisées.
- `DOCTRINE` **CNIL, registre** : un registre par organisme, une fiche par activité de traitement. Un outil d'automatisation transverse peut figurer comme « outil » ou « sous-traitant » dans plusieurs fiches.
- `DOCTRINE` **EDPB, lignes directrices 4/2019 sur l'art. 25** : la protection par défaut s'applique aussi aux **durées** et à l'**accessibilité**. Un paramétrage par défaut qui conserve tout « au cas où » n'est pas conforme.
- `DOCTRINE` **Sanctions CNIL liées à la sécurité** : la CNIL sanctionne régulièrement des mots de passe ou secrets mal protégés, des API ou URL accessibles sans authentification et des journaux insuffisants. Exemples : la sanction de 3,5 M€ de décembre 2025 retient notamment des règles de complexité faibles et l'usage de SHA-256, jugé inadapté, pour stocker les mots de passe ; une amende de 5 M€ en novembre 2026 pour des mots de passe clients insuffisamment protégés.

## Interprétation et zones grises

- `INTERPRÉTATION` **Historique d'exécutions = traitement de conservation.** Il doit avoir une durée justifiée, souvent quelques jours pour le débogage, et figurer au registre. Garder 14 jours de prompts LLM ou de formulaires RH « parce que c'est le défaut » est difficile à justifier au titre de l'art. 25.2.
- `ZONE GRISE` **Conserver les exécutions en erreur** :
  - lecture 1 : c'est nécessaire pour rejouer et corriger (intérêt légitime, sécurité et continuité) ;
  - lecture 2 : ce sont des données complètes conservées sans limite claire.

  Compromis : conserver les erreurs avec une rétention courte (ex. 7 jours) et une redaction si possible.
- `INTERPRÉTATION` **Plateforme cloud (n8n Cloud, Make, Zapier) ou auto-hébergement** :
  - le cloud est un sous-traitant de plus, avec ses propres hébergeurs et zones ;
  - l'auto-hébergement donne la maîtrise des données et de la région, mais transfère la responsabilité de la **sécurité** (mises à jour, sauvegardes chiffrées, exposition réseau).

  Pour la santé, seul un hébergement **HDS** convient ([donnees-sante-hds](donnees-sante-hds.md)).
- `INTERPRÉTATION` **Zone Make EU** : elle détermine le stockage de l'organisation, mais **pas** nécessairement le lieu de traitement des fonctions IA intégrées ni des services tiers appelés par les modules (voir la doc « AI providers and data zones »).
- `INTERPRÉTATION` **Communauté / nœuds non officiels** (community nodes n8n, apps Make tierces) : du code tiers exécuté avec vos credentials. Il faut évaluer l'éditeur, les domaines appelés et les permissions.

## Concrètement pour un dev / une automatisation

**1. Cartographier les flux (avant de construire)**

- Schéma *source → transformations → destinations*, avec pour chaque nœud : données traitées, service, pays, rôle (sous-traitant ou tiers), stockage éventuel.
- Lister les **stockages implicites** : historique d'exécutions, data stores et data tables, pinData, files d'attente, binaires (`N8N_DEFAULT_BINARY_DATA_MODE`, stockage filesystem ou S3), logs du reverse proxy, outils d'observabilité.
- Reporter le tout dans le **registre** (voir [brief-privacy-by-design](brief-privacy-by-design.md)).

**2. Réglages n8n (auto-hébergé)** – noms exacts selon la doc officielle

Valeurs par défaut de rétention des exécutions **vérifiées le 05/12/2026** sur [Executions environment variables](https://docs.n8n.io/hosting/configuration/environment-variables/executions/) et [Manage execution data](https://docs.n8n.io/hosting/scaling/execution-data/). Elles peuvent changer d'une version à l'autre : revérifier pour la version installée.

| Variable / réglage | Défaut (doc n8n) | Recommandation |
|---|---|---|
| `EXECUTIONS_DATA_SAVE_ON_SUCCESS` | `all` | `none` pour les workflows de production qui traitent des données personnelles (ou par workflow) |
| `EXECUTIONS_DATA_SAVE_ON_ERROR` | `all` | `all` avec un pruning court, ou `none` si l'alerte suffit |
| `EXECUTIONS_DATA_SAVE_MANUAL_EXECUTIONS` | `true` | `false` en production |
| `EXECUTIONS_DATA_SAVE_ON_PROGRESS` | `false` | laisser `false` |
| `EXECUTIONS_DATA_PRUNE` | `true` (suppression automatique au fil de l'eau) | laisser `true` |
| `EXECUTIONS_DATA_MAX_AGE` | `336` (heures, soit 14 jours) | ex. `72` à `168` selon le besoin de débogage |
| `EXECUTIONS_DATA_PRUNE_MAX_COUNT` | `10000` (les plus anciennes sont supprimées en premier) | réduire selon le volume (`0` = pas de limite : à éviter) |
| `EXECUTIONS_DATA_HARD_DELETE_BUFFER` | `1` (heure) | laisser |
| `EXECUTIONS_DATA_PRUNE_SOFT_DELETE_INTERVAL` | `60` (minutes) | laisser |
| `EXECUTIONS_DATA_PRUNE_HARD_DELETE_INTERVAL` | `15` (minutes) | laisser |
| `N8N_ENCRYPTION_KEY` | générée au premier démarrage | la fixer explicitement, la stocker dans un coffre, la sauvegarder **séparément** des données |
| `N8N_BLOCK_ENV_ACCESS_IN_NODE` | `true` | laisser `true` (les nœuds Code n'accèdent pas aux variables d'environnement) |
| `N8N_SECURE_COOKIE` | `true` | laisser `true` (HTTPS) |
| `N8N_DATA_REDACTION_ENFORCEMENT_SCOPE` | `none` | imposer la redaction si la politique de sécurité est gérée par l'environnement (`N8N_SECURITY_POLICY_MANAGED_BY_ENV=true`) |
| `N8N_MFA_ENFORCED_ENABLED` | `false` | `true` si la politique est gérée par l'environnement |

- Réglages **par workflow** (Workflow settings) :
  - « Save successful production executions » = *Do not save* (clé JSON `settings.saveDataSuccessExecution: "none"`) ;
  - « Save manual executions » désactivé (`saveManualExecutions: false`) ;
  - « **Redact production execution data** » = *Redact* (masque les entrées et sorties des nœuds dans l'historique) ;
  - un « Error Workflow » dédié.

  La page [Workflow settings](https://docs.n8n.io/workflows/settings/) (consultée le 05/12/2026) décrit ces options sans indiquer de valeur par défaut. Si rien n'est réglé dans le workflow, ce sont les variables d'instance ci-dessus qui s'appliquent (`INTERPRÉTATION`, à vérifier dans l'éditeur de la version installée). Si l'administrateur impose la redaction au niveau de l'instance, les options de redaction sont verrouillées sur *Redact*.
- **n8n Cloud** : la rétention est fixée par plan ([Manage your data](https://docs.n8n.io/deploy/use-n8n-cloud/configure-cloud/manage-your-data), vérifié le 05/12/2026) :

  | Plan | Exécutions conservées (max) | Durée de rétention |
  |---|---|---|
  | Start / Starter | 2 500 | 7 jours |
  | Pro | 25 000 | 30 jours |
  | Enterprise | 50 000 | illimitée |

  Le premier seuil atteint (durée ou nombre) déclenche la suppression, en commençant par les plus anciennes. La page ne donne **pas** de valeur pour les plans Trial, Business et l'ancien plan Power : **à vérifier** auprès de n8n. Sur Enterprise, la rétention illimitée impose de fixer soi-même une durée (réglages par workflow, purge via l'API).
- **pinData** : les données épinglées sont enregistrées **dans le workflow** (propriété `pinData` du JSON exporté). Les supprimer avant export, partage, commit Git ou publication d'un template. Elles ne servent qu'en test.
- **Credentials** : toujours via le gestionnaire de credentials (chiffré). Jamais `Authorization: Bearer sk-...` en dur dans un nœud HTTP Request ni dans un Code node. Un credential par environnement et par usage (moindre privilège). Rotation en cas de départ ou de fuite.
- **Accès** : SSO et MFA, rôles (projets) pour limiter qui voit les exécutions, et l'instance ne doit pas être exposée sans reverse proxy HTTPS.

**3. Réglages Make**

- Organisation créée dans la bonne **zone** (`eu1.make.com` / `eu2.make.com`). La zone n'est pas modifiable ensuite.
- Scénario > Settings :
  - **« Keep data confidential »** : Make ne conserve pas les données des runs, mais le débogage est plus limité ;
  - **« Store incomplete executions »** seulement si le rejeu est nécessaire (ces données sont stockées) ;
  - éviter « Discard data if storage is full » sur les flux critiques.
- **Historique** : la durée de conservation dépend du plan (doc Make) et doit être reportée au registre.
- **Data stores** : pas de données personnelles sans purge planifiée (scénario de nettoyage), structure minimale.
- **Fonctions IA de Make** : vérifier la région réelle de traitement. Avec vos propres connexions IA, la garantie UE de Make ne s'applique plus.

**4. Zapier et autres** : mêmes principes (historique des Zaps, durée de conservation, région, DPA). Vérifier les réglages de rétention de l'historique dans la documentation de l'éditeur.

**5. Webhooks**

- n8n Webhook node : authentification *Header auth*, *Basic auth* ou *JWT auth* (jamais *None* en production). Option **IP(s) Allowlist**. **Allowed Origins (CORS)** restreint (le défaut `*` accepte tout).
- Vérifier les **signatures HMAC** des émetteurs (Stripe, Calendly, Typeform, GitHub…) dans un nœud Code ou Crypto avant tout traitement.
- Le chemin du webhook n'est **pas** un secret : il fuit dans les logs, les e-mails et les captures.
- Valider le schéma (champs attendus) et rejeter le reste, pour éviter de stocker des données non sollicitées.
- Make « Custom webhook » : restreindre par IP et vérifier un en-tête secret.

**6. Gestion des erreurs et journalisation**

- Message d'alerte type : `[ERREUR] Workflow "Onboarding" – nœud "HubSpot" – exécution #12345 – voir n8n`. **Pas** de `{{ JSON.stringify($json) }}`.
- Les journaux techniques (reverse proxy, application) ne doivent pas contenir de corps de requête. Durée de conservation définie.
- Journaliser **qui** accède aux exécutions et aux credentials (logs d'audit des offres entreprise, ou du reverse proxy).

**7. Droits des personnes et suppression en cascade**

- Un workflow « DSAR » dédié :
  - recherche par e-mail ou ID dans chaque système (CRM, tableur, ESP, outil de support, vector store, data store) ;
  - export pour une demande d'accès ;
  - suppression ou anonymisation pour un effacement ;
  - **ajout à une liste de suppression** (e-mail haché) pour ne pas réimporter la personne ;
  - journal de la demande (date, réponse, sans recopier les données).
- Ne pas oublier les exécutions passées : avec une rétention courte, elles disparaissent d'elles-mêmes. Sinon, purge manuelle via l'API.

**8. Environnements**

- Dev et test avec des **données fictives** (Faker, jeux synthétiques), credentials de **sandbox**, instance séparée.
- Aucun export CSV de production sur un poste ou dans un pinData.
- Versionner les workflows (Git) **sans** pinData ni secrets.

**9. Documentation**

- Pour chaque workflow, une note (sticky note ou README) : finalité, données, destinataires, durées, responsable, date de revue.
- Mise à jour du **registre** et du **brief** à chaque évolution.

## Signaux d'alerte à repérer dans un audit

- Export JSON contenant une clé `pinData` non vide (données réelles), ou des chaînes ressemblant à des secrets : `sk-`, `sk-ant-`, `xoxb-`, `ghp_`, `AKIA`, `Bearer `, `api_key=`, `password`.
- `settings` du workflow sans `saveDataSuccessExecution: "none"` sur des flux de données personnelles. Variables `EXECUTIONS_DATA_PRUNE=false`, `EXECUTIONS_DATA_MAX_AGE` > 336, `EXECUTIONS_DATA_PRUNE_MAX_COUNT=0`.
- Nœud Webhook avec `authentication: "none"` (ou paramètre absent), CORS `*`, pas d'allowlist, pas de vérification de signature.
- Branche d'erreur ou Error Workflow qui envoie `$json`, `$input.all()` ou le corps complet vers Slack, Discord, Teams ou un e-mail.
- Nœud HTTP Request avec un en-tête `Authorization` en clair, ou un Code node avec un token en dur.
- Scénario Make sans « Keep data confidential » traitant des données sensibles. Data store contenant des e-mails ou téléphones sans scénario de purge.
- Organisation Make en zone `us1` / `us2` pour des données de personnes dans l'UE, sans analyse de transfert.
- Google Sheets ou Airtable utilisés comme base de données de personnes sans durée de conservation ni contrôle de partage (« toute personne disposant du lien »).
- Community nodes ou apps tierces non identifiées.
- Absence de workflow ou de procédure de suppression. Désinscription traitée dans un seul outil.
- Même credential (compte admin) utilisé partout, comptes personnels d'employés comme credentials de production.

## Questions à poser pour trancher

1. Quelles données personnelles traversent ce workflow, et lesquelles sont **stockées** (même temporairement) par la plateforme ?
2. Combien de temps les exécutions, data stores et binaires sont-ils conservés ? Est-ce justifié ?
3. Où la plateforme et chaque service appelé sont-ils hébergés ? Y a-t-il un DPA et des transferts encadrés ?
4. Comment les webhooks sont-ils authentifiés ? Qui peut déclencher le workflow ?
5. Où sont les secrets ? Qui y a accès ? Sont-ils dans un export ou un dépôt Git ?
6. Que contiennent les alertes d'erreur ?
7. Comment supprimer toutes les données d'une personne dans toute la chaîne ?
8. Les tests utilisent-ils des données réelles ?
9. Le workflow est-il inscrit au registre, avec une fiche à jour ?

## Sources

- RGPD : https://eur-lex.europa.eu/eli/reg/2016/679/oj
- EDPB, Guidelines 4/2019 on Article 25 : https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-42019-article-25-data-protection-design-and_en
- CNIL, guide de la sécurité des données personnelles : https://www.cnil.fr/fr/guide-de-la-securite-des-donnees-personnelles
- CNIL, registre : https://www.cnil.fr/fr/RGPD-le-registre-des-activites-de-traitement
- n8n, executions env vars (valeurs par défaut vérifiées le 05/12/2026) : https://docs.n8n.io/hosting/configuration/environment-variables/executions/
- n8n, security env vars : https://docs.n8n.io/hosting/configuration/environment-variables/security/
- n8n, workflow settings : https://docs.n8n.io/workflows/settings/
- n8n, execution data : https://docs.n8n.io/hosting/scaling/execution-data/
- n8n Cloud, manage your data (rétention par plan, vérifié le 05/12/2026) : https://docs.n8n.io/deploy/use-n8n-cloud/configure-cloud/manage-your-data
- n8n, Webhook node : https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/
- n8n, data pinning : https://docs.n8n.io/data/data-pinning/
- Make, scenario settings : https://help.make.com/scenario-settings
- Make, scenario history : https://help.make.com/scenario-history
- Make, AI providers and data zones : https://help.make.com/ai-providers-and-data-zones-in-make
- Make, API structure (zones) : https://developers.make.com/api-documentation/getting-started/api-structure
