---
titre: Sécurité des données et violations
slug: securite-violations
domaine: rgpd
mis_a_jour: 2026-12-05
articles: ["RGPD art. 5.1.f", "RGPD art. 4.12", "RGPD art. 25", "RGPD art. 32", "RGPD art. 33", "RGPD art. 34", "RGPD cons. 83-88"]
sources:
  - titre: "RGPD – EUR-Lex"
    url: https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
  - titre: "CNIL – Guide de la sécurité des données personnelles (édition 2024)"
    url: https://www.cnil.fr/fr/guide-de-la-securite-des-donnees-personnelles-nouvelle-edition-2024
  - titre: "CNIL – Notifier une violation de données personnelles"
    url: https://www.cnil.fr/fr/notifier-une-violation-de-donnees-personnelles
  - titre: "CNIL – Recommandation relative aux mesures de journalisation (2021)"
    url: https://www.cnil.fr/fr/la-cnil-publie-une-recommandation-relative-aux-mesures-de-journalisation
  - titre: "CNIL – Recommandation mots de passe (2022)"
    url: https://www.cnil.fr/fr/mots-de-passe-une-nouvelle-recommandation-pour-maitriser-sa-securite
  - titre: "CNIL – Recommandation technique sur les API (2023, PDF)"
    url: https://www.cnil.fr/sites/cnil/files/2023-07/recommandation_api.pdf
  - titre: "EDPB – Lignes directrices 9/2022 sur la notification des violations"
    url: https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-92022-personal-data-breach-notification-under_en
  - titre: "EDPB – Lignes directrices 01/2021 : exemples de violations"
    url: https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-012021-examples-regarding-personal-data-breach_en
  - titre: "CJUE, 14 décembre 2023, Natsionalna agentsia za prihodite, C-340/21"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-340/21
  - titre: "CNIL – Sanction FREE MOBILE et FREE (42 M€, janvier 2026)"
    url: https://www.cnil.fr/fr/sanction-free-2026
  - titre: "CNIL – 38 sanctions en procédure simplifiée (novembre 2026)"
    url: https://www.cnil.fr/fr/38-sanctions-simplifiees
  - titre: "Parlement européen – Legislative Train, Digital Omnibus"
    url: https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package
---

# Sécurité des données et violations

## L'essentiel
- Le responsable **et** le sous-traitant mettent en œuvre des mesures **appropriées au risque** (art. 32) : pseudonymisation, chiffrement, confidentialité, intégrité, disponibilité, résilience, restauration, tests réguliers.
- **Violation de données** = toute atteinte à la sécurité entraînant destruction, perte, altération, divulgation ou accès non autorisé (art. 4.12). Un webhook public qui expose des données, une clé API qui fuite sur GitHub ou un e-mail envoyé au mauvais destinataire sont des violations.
- **Notification à la CNIL dans les 72 h** après en avoir pris connaissance, sauf si la violation est **improbable** d'engendrer un risque (art. 33). **Toutes** les violations, même non notifiées, sont consignées dans un **registre interne** (art. 33.5).
- **Communication aux personnes** concernées dans les meilleurs délais si le risque est **élevé** (art. 34), sauf exceptions (données chiffrées et inintelligibles, mesures ultérieures, effort disproportionné).
- Le **sous-traitant** (agence, SaaS) notifie le responsable **dans les meilleurs délais** (art. 33.2). Le DPA fixe un délai chiffré.
- Une violation ne prouve pas à elle seule que les mesures étaient insuffisantes, mais c'est au responsable de prouver qu'elles étaient appropriées (CJUE C-340/21).
- **Réforme en cours, non adoptée au 2026-12-05** : le « Digital Omnibus » propose de ne notifier que les violations à **risque élevé**, dans un délai de **96 h**, via un **point d'entrée unique**. Le délai de 72 h reste applicable aujourd'hui.

## Ce que disent les textes
- `TEXTE` **Art. 5.1.f** : intégrité et confidentialité, protection contre le traitement non autorisé ou illicite, la perte, la destruction ou les dégâts accidentels.
- `TEXTE` **Art. 32.1** : compte tenu de l'état des connaissances, des coûts, de la nature et des finalités ainsi que des risques, mesures comprenant selon les besoins : a) pseudonymisation et chiffrement ; b) confidentialité, intégrité, disponibilité et résilience constantes ; c) rétablissement de la disponibilité en cas d'incident ; d) procédure de test et d'évaluation régulière de l'efficacité.
- `TEXTE` **Art. 32.4** : toute personne agissant sous l'autorité du responsable ou du sous-traitant ne traite les données que sur instruction.
- `TEXTE` **Art. 33.1** : notification à l'autorité dans les meilleurs délais et, si possible, **72 heures au plus tard** après en avoir pris connaissance. Au-delà, les motifs du retard accompagnent la notification. **33.3** : nature de la violation, catégories et nombre approximatif de personnes et d'enregistrements, contact du DPO, conséquences probables, mesures prises. **33.4** : notification échelonnée possible. **33.5** : documentation de toutes les violations.
- `TEXTE` **Art. 34.1** : communication à la personne en termes clairs et simples si risque élevé. **34.3** : non requise si les données étaient inintelligibles (chiffrement), si des mesures ultérieures ont supprimé le risque élevé, ou si l'effort est disproportionné (communication publique à la place).

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **EDPB LD 9/2022** : on « prend connaissance » d'une violation lorsqu'on a un degré raisonnable de certitude qu'un incident de sécurité a compromis des données. Une courte phase d'investigation est admise. Un responsable établi hors UE sans établissement principal notifie chaque autorité concernée.
- `DOCTRINE` **EDPB LD 01/2021** : exemples (rançongiciel avec ou sans sauvegarde, exfiltration, erreur d'envoi, vol d'identifiants) et seuils de risque.
- `DOCTRINE` **CJUE C-340/21 (14 déc. 2023)** : une cyberattaque ne suffit pas à prouver que les mesures étaient inappropriées. La juridiction apprécie concrètement, et la **charge de la preuve** pèse sur le responsable. La crainte d'un usage abusif peut constituer un dommage moral.
- `DOCTRINE` **CNIL** : guide sécurité 2024 (fiches pratiques), recommandation **journalisation** 2021 (conserver les traces de 6 mois à 1 an en règle générale, sans mots de passe dans les logs, avec analyse automatique), recommandation **mots de passe** 2022, recommandation **API** 2023 (authentification forte, limitation du débit, journalisation).
- `DOCTRINE` **Sanctions** :
  - FREE MOBILE et FREE, **42 M€** (décisions du 13 janv. 2026) : art. 32 (mesures de base insuffisantes, détection inefficace), art. 34 (communication aux abonnés insuffisante) et, pour Free Mobile, art. 5.1.e.
  - Un assureur, **5 M€** (SAN-2026-016, 12 nov. 2026, art. 32), pour des mots de passe clients stockés en clair selon la presse.
  - Procédure simplifiée 2026 : une douzaine d'organismes sanctionnés pour mot de passe d'un seul caractère, comptes génériques partagés ou hachage obsolète (SHA-1).

## Interprétation et zones grises
- `INTERPRÉTATION` **Fuite d'une clé API** donnant accès à un CRM ou à une base : c'est une violation dès qu'un accès non autorisé est **possible et ne peut pas être exclu** (vérifier les logs d'accès). Elle est à documenter dans tous les cas, et à notifier si des données ont pu être consultées.
- `INTERPRÉTATION` **Prompt injection** qui fait divulguer par un agent LLM des données d'autres clients : c'est une violation de confidentialité, à traiter comme telle.
- `ZONE GRISE` **Envoi d'un fichier au mauvais destinataire de confiance** (partenaire lié par la confidentialité, qui confirme la suppression) : le risque peut être jugé improbable, donc la violation est documentée sans être notifiée. L'appréciation se fait au cas par cas (EDPB LD 01/2021).
- **Réforme en cours, non adoptée au 2026-12-05** : le « Digital Omnibus » (COM(2025) 837) prévoit 1) de ne notifier à l'autorité que les violations susceptibles d'engendrer un **risque élevé** ; 2) un délai porté à **96 heures** ; 3) un **point d'entrée unique** couvrant RGPD, NIS2, DORA et CER ; 4) un modèle commun et une liste de circonstances à risque élevé établis par l'EDPB. Le mandat du Conseil (21 oct. 2026) soutient un délai allongé et le seuil du risque élevé, mais remplace le guichet unique européen par des points d'entrée nationaux. Le Parlement n'a pas encore voté.

## Concrètement pour un dev / une automatisation
- **Secrets** :
  - n8n : utiliser les **Credentials** (chiffrées avec `N8N_ENCRYPTION_KEY`, à définir explicitement et sauvegarder hors de l'instance), jamais de clé en dur dans un nœud Code, un header `httpRequest` ou une URL. Activer les secrets externes (Vault, AWS Secrets Manager...) si disponibles. Restreindre l'accès aux variables d'environnement depuis les nœuds (`N8N_BLOCK_ENV_ACCESS_IN_NODE`).
  - Make : connexions et clés stockées dans les connexions du scénario, pas dans des variables en clair.
  - Ne jamais committer d'export JSON contenant des secrets. Scanner les dépôts (gitleaks, trufflehog).
- **Webhooks** : authentification (header secret, Basic, signature HMAC vérifiée), URL non devinable, limitation du débit, validation du schéma d'entrée. Un webhook « Respond to Webhook » ne doit pas renvoyer plus de données que nécessaire.
- **Instance n8n auto-hébergée** : HTTPS, MFA ou SSO pour l'éditeur, pas d'éditeur exposé publiquement sans protection, mises à jour régulières (des failles critiques ont été corrigées dans n8n en 2025-2026), sauvegardes chiffrées et testées, purge des exécutions.
- **Journalisation** : tracer qui a modifié un workflow et qui a consulté les exécutions. Ne pas journaliser les payloads complets ni les tokens. Conserver de 6 mois à 1 an.
- **Mots de passe** : hachage avec un algorithme adapté (bcrypt, scrypt, Argon2), jamais MD5 ou SHA-1, jamais en clair.
- **Procédure violation** : un workflow d'alerte (erreur ou détection) vers un canal d'incident, un modèle de fiche (date de découverte, nature, données, personnes, mesures), un registre des violations, la décision de notifier tracée et horodatée (compteur de 72 h).
- **Non conforme** : un Google Sheet de leads partagé en « toute personne disposant du lien » ; une clé `sk-...` visible dans un nœud HTTP.

## Signaux d'alerte à repérer dans un audit
- Workflow JSON : chaînes ressemblant à des secrets dans `parameters` (`sk-`, `sk-ant-`, `xoxb-`, `AKIA`, `ghp_`, `Bearer ` suivi d'un jeton, `api_key=` dans une URL) au lieu d'une référence `credentials`.
- Nœud `webhook` avec `authentication: "none"` qui reçoit des données personnelles ; `responseMode` qui renvoie l'intégralité d'un enregistrement.
- Partage de fichiers « public » ou « anyone with the link » dans des nœuds Google Drive ou Sheets.
- Éditeur n8n exposé sans MFA ou SSO, version ancienne, `N8N_ENCRYPTION_KEY` absente de la configuration documentée.
- Logs ou `console.log` d'objets complets contenant e-mails, téléphones, tokens.
- Politique d'incident absente ; DPA sans délai de notification du sous-traitant.
- Page web : formulaire en HTTP, mot de passe renvoyé par e-mail en clair, absence de limitation des tentatives de connexion.
- Brief : « on partage un compte admin entre nous », « pas de sauvegarde, c'est dans le cloud ».

## Questions à poser pour trancher
1. Quelles données, quels accès et quelles interfaces exposées (webhooks, API, éditeur) ? Quel est le niveau de risque ?
2. Où sont stockés les secrets, qui y a accès, et sont-ils renouvelés ?
3. Les accès sont-ils nominatifs, protégés par MFA et journalisés ?
4. Existe-t-il des sauvegardes chiffrées et un test de restauration ?
5. Quelle est la procédure de gestion d'une violation (détection, qualification, notification sous 72 h, registre) ?
6. Les sous-traitants ont-ils un délai contractuel de notification ?

## Sources
- RGPD, art. 4.12, 5.1.f, 32 à 34 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- CNIL, guide sécurité 2024 : https://www.cnil.fr/fr/guide-de-la-securite-des-donnees-personnelles-nouvelle-edition-2024
- CNIL, notifier une violation : https://www.cnil.fr/fr/notifier-une-violation-de-donnees-personnelles
- CNIL, journalisation : https://www.cnil.fr/fr/la-cnil-publie-une-recommandation-relative-aux-mesures-de-journalisation ; mots de passe : https://www.cnil.fr/fr/mots-de-passe-une-nouvelle-recommandation-pour-maitriser-sa-securite ; API : https://www.cnil.fr/sites/cnil/files/2023-07/recommandation_api.pdf
- EDPB, LD 9/2022 et 01/2021 : https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-92022-personal-data-breach-notification-under_en ; https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-012021-examples-regarding-personal-data-breach_en
- CJUE C-340/21 : https://curia.europa.eu/juris/liste.jsf?num=C-340/21
- CNIL, sanction Free : https://www.cnil.fr/fr/sanction-free-2026 ; délibération SAN-2026-016 : https://www.legifrance.gouv.fr/cnil/id/CNILTEXT000055097962 ; sanctions simplifiées : https://www.cnil.fr/fr/38-sanctions-simplifiees
- Digital Omnibus (état au 20/11/2026) : https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package
