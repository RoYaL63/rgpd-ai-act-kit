---
titre: Registre des activités de traitement
slug: registre-des-traitements
domaine: rgpd
mis_a_jour: 2026-12-05
articles: ["RGPD art. 5.2", "RGPD art. 24", "RGPD art. 30", "RGPD art. 33.5", "RGPD cons. 13", "RGPD cons. 82"]
sources:
  - titre: "RGPD – EUR-Lex"
    url: https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
  - titre: "CNIL – Le registre des activités de traitement"
    url: https://www.cnil.fr/fr/RGPD-le-registre-des-activites-de-traitement
  - titre: "G29 – Position paper sur les dérogations de l'art. 30.5 (avril 2018)"
    url: https://ec.europa.eu/newsroom/article29/items/624045
  - titre: "CJUE, 4 mai 2023, Bundesrepublik Deutschland, C-60/22"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-60/22
  - titre: "EPRS – Omnibus IV (briefing mis à jour le 16/11/2026)"
    url: https://research.europarl.europa.eu/EPRS_ATA(2026)797040
  - titre: "Parlement européen – Fiche de procédure 2025/0130(COD) (Omnibus IV)"
    url: https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0130(COD)
---

# Registre des activités de traitement

## L'essentiel
- Le registre est l'**inventaire écrit** des traitements : qui traite quoi, pourquoi, pour qui, combien de temps, avec quelle sécurité. C'est la pièce de base pour démontrer sa conformité (art. 5.2), et la première chose que demande la CNIL lors d'un contrôle.
- **Deux registres distincts** : celui du **responsable** (art. 30.1) et celui du **sous-traitant** (art. 30.2). Une agence d'automatisation tient souvent les deux : le premier pour ses propres traitements (clients, prospects, RH), le second pour ce qu'elle traite pour ses clients.
- **Exemption « moins de 250 salariés » (art. 30.5)** : elle est très limitée. Elle ne joue pas si le traitement n'est **pas occasionnel**, s'il présente un **risque**, ou s'il porte sur des **données sensibles** ou des condamnations. En pratique, toute entreprise qui a des clients ou des salariés doit inscrire ces traitements au registre.
- Le registre est écrit (format électronique admis) et doit être **communiqué à la CNIL** sur demande (art. 30.3 et 30.4).
- Le **registre des violations** (art. 33.5) est un document distinct, obligatoire pour tous.
- **Réforme en cours (Omnibus IV), non entrée en vigueur au 2026-12-05** : l'exemption serait étendue aux organismes de **moins de 1 000 salariés**, sauf traitements à risque élevé.

## Ce que disent les textes
- `TEXTE` **Art. 30.1** (registre du responsable) : a) nom et coordonnées du responsable, du responsable conjoint, du représentant et du DPO ; b) **finalités** ; c) catégories de **personnes** et de **données** ; d) catégories de **destinataires**, y compris hors UE ; e) **transferts** hors UE et garanties ; f) si possible, **délais d'effacement** ; g) si possible, description générale des **mesures de sécurité** (art. 32.1).
- `TEXTE` **Art. 30.2** (registre du sous-traitant) : a) nom et coordonnées du sous-traitant, de **chaque responsable** pour le compte duquel il agit, des représentants et du DPO ; b) **catégories de traitements** effectués pour chaque responsable ; c) transferts hors UE et garanties ; d) si possible, mesures de sécurité.
- `TEXTE` **Art. 30.3** : le registre se présente sous une forme écrite, y compris électronique. **30.4** : il est mis à la disposition de l'autorité de contrôle sur demande.
- `TEXTE` **Art. 30.5** : les obligations ne s'appliquent pas à une entreprise ou une organisation de moins de 250 salariés, **sauf** si le traitement est susceptible de comporter un risque pour les droits et libertés, s'il n'est pas occasionnel, ou s'il porte sur des catégories art. 9 ou art. 10.
- `TEXTE` **Art. 33.5** : documentation de toute violation (faits, effets, mesures), indépendamment de la taille de l'organisme.

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **G29, position sur l'art. 30.5 (avril 2018)** : les trois exceptions sont **alternatives**. Une PME doit tenir le registre pour les traitements non occasionnels (gestion des clients, paie, RH), même si les autres traitements restent hors registre.
- `DOCTRINE` **CNIL** : propose un **modèle de registre** simplifié (tableur) et recommande de tenir le registre **même en cas d'exemption**, comme outil de pilotage. Une fiche par traitement suffit.
- `DOCTRINE` **CJUE C-60/22 (4 mai 2023)** : l'absence de registre (ou d'accord de responsabilité conjointe) ne rend pas en soi le traitement illicite au point d'ouvrir un droit à l'effacement. Elle reste un manquement sanctionnable au titre de l'art. 83.4.
- `DOCTRINE` **Contrôles CNIL** : la demande du registre figure parmi les premières demandes lors d'un contrôle. L'absence ou l'insuffisance du registre est souvent retenue parmi d'autres manquements.

## Interprétation et zones grises
- `INTERPRÉTATION` **Granularité** : un traitement = une finalité principale (par exemple « gestion des demandes de devis », « prospection B2B », « recrutement », « support client assisté par IA »). Un workflow n8n ne correspond pas forcément à un traitement : plusieurs workflows peuvent servir une même finalité, et un workflow peut en servir plusieurs.
- `INTERPRÉTATION` **Agence sous-traitante** : son registre art. 30.2 liste, par client, les catégories de traitements (« automatisation de la qualification de leads pour X », « chatbot support pour Y »), les sous-traitants ultérieurs et les transferts. Cela aide aussi à répondre aux audits clients.
- `ZONE GRISE` **Exemption pour un indépendant ou une micro-entreprise sans salariés** qui n'a qu'un fichier clients : la gestion des clients n'est pas occasionnelle, donc le registre reste dû pour ce traitement selon la lecture du G29. Certains praticiens jugent le risque de sanction faible. La position prudente est de tenir un registre minimal.
- **Réforme en cours, non entrée en vigueur au 2026-12-05** : le paquet « Omnibus IV » (petites entreprises de taille intermédiaire, procédure 2025/0130(COD)) modifie l'art. 30.5. Selon les sources consultées, un accord provisoire a été trouvé en mai 2026. L'exemption couvrirait les organismes de **moins de 1 000 salariés** (750 dans la proposition initiale de la Commission), sauf traitements susceptibles d'engendrer un **risque élevé** et sauf activités de base imposant un DPO. Le vote en plénière du Parlement était annoncé pour la session de fin novembre 2026 (des sources secondaires font état d'un vote le 24 novembre 2026). L'adoption formelle par le Conseil et la publication au JOUE restaient à intervenir. **Jusqu'à l'entrée en vigueur, l'art. 30.5 actuel (250 salariés) s'applique.** Le « Digital Omnibus » (COM(2025) 837) est un texte distinct.

## Concrètement pour un dev / une automatisation
- **Colonnes minimales** (art. 30.1, plus les colonnes utiles en pratique) : finalité · base légale · catégories de personnes · catégories de données · données sensibles (oui/non) · source · destinataires et sous-traitants (avec lien DPA) · transferts hors UE et garantie · durée de conservation · mesures de sécurité · AIPD (oui/non/justification) · workflows et outils concernés · responsable interne · date de mise à jour.
- **Exemple de fiche (T-07, qualification des leads entrants)** :
  - Finalité : qualifier et prioriser les demandes de contact B2B. Base : intérêt légitime (LIA du 2026-03-12).
  - Personnes : prospects B2B. Données : identité, e-mail professionnel, société, message, score calculé.
  - Destinataires : équipe commerciale ; sous-traitants : n8n (auto-hébergé, OVHcloud, France), fournisseur LLM (API, DPF + CCT), HubSpot (DPF + CCT).
  - Durée : 3 ans après le dernier contact ; exécutions n8n purgées à 14 jours.
  - Sécurité : SSO et MFA sur n8n, credentials chiffrées, webhooks authentifiés. AIPD : non (1 critère WP248, justification jointe).
- **Lier le registre aux workflows** : dans chaque workflow n8n, une note (sticky note) « Traitement : T-07 Qualification des leads » ; tag de workflow `rgpd:T-07`. Dans Make, le nom du dossier ou du scénario reprend l'identifiant.
- **Générer un pré-registre** : un script peut parcourir les exports JSON (types de nœuds, domaines appelés) pour lister automatiquement destinataires et transferts. Le juriste ou le DPO complète finalités, bases et durées.
- **Mettre à jour** à chaque nouveau workflow, nouvel outil ou changement de fournisseur LLM. Un registre figé depuis 2018 est un signal négatif lors d'un contrôle.
- **Non conforme** : l'agence qui ne sait pas dire quels clients utilisent quel fournisseur LLM ni où sont hébergées les exécutions.

## Signaux d'alerte à repérer dans un audit
- Pas de registre, ou registre limité à un tableau « liste des logiciels ».
- Registre sans durées de conservation, sans destinataires ou sans transferts, alors que des outils américains sont utilisés.
- Outils présents dans les workflows (domaines `api.openai.com`, `hook.eu1.make.com`, `api.hubapi.com`...) absents du registre.
- Affirmation « nous avons moins de 250 salariés, donc pas de registre ».
- Agence sans registre de sous-traitant ni liste de ses clients responsables.
- Registre non daté, ou mis à jour pour la dernière fois avant l'intégration d'outils d'IA.
- Absence de registre des violations (art. 33.5).

## Questions à poser pour trancher
1. L'organisme agit-il comme responsable, comme sous-traitant, ou les deux ?
2. Quels traitements sont non occasionnels, à risque, ou portent sur des données sensibles ? (Ils sont à inscrire même sous 250 salariés.)
3. Chaque finalité a-t-elle sa fiche avec les mentions de l'art. 30.1 ?
4. Les outils et workflows réels correspondent-ils au registre ?
5. Qui met à jour le registre, et à quelle fréquence ?
6. Un registre des violations existe-t-il ?

## Sources
- RGPD, art. 30 et 33.5 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- CNIL, registre : https://www.cnil.fr/fr/RGPD-le-registre-des-activites-de-traitement
- G29, position sur l'art. 30.5 : https://ec.europa.eu/newsroom/article29/items/624045
- CJUE C-60/22 : https://curia.europa.eu/juris/liste.jsf?num=C-60/22
- Omnibus IV, EPRS : https://research.europarl.europa.eu/EPRS_ATA(2026)797040 ; procédure 2025/0130(COD) : https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0130(COD)
