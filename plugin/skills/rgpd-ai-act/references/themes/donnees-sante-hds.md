---
titre: Données de santé et hébergement HDS
slug: donnees-sante-hds
domaine: droit-fr
mis_a_jour: 2026-12-05
articles: ["RGPD art. 4.15", "RGPD art. 9", "RGPD cons. 35", "RGPD cons. 53-54", "Loi Informatique et Libertés art. 6", "Loi Informatique et Libertés art. 44", "Loi Informatique et Libertés art. 64 à 77", "CSP art. L.1111-8", "CSP art. L.1115-1", "CSP art. R.1111-8-8", "CSP art. R.1111-9", "CSP art. R.1111-9-1", "CSP art. R.1111-10", "CSP art. R.1111-11"]
sources:
  - titre: "BYCYB – HDS v2.1 : ce qui change pour les hébergeurs (16 novembre 2026, source secondaire, organisme de certification)"
    url: https://bycyb.com/blog/news/hds-v2-1-ce-qui-change-pour-les-hebergeurs-de-donnees-de-sante/
  - titre: "Légifrance – CSP art. L.1111-8 (version en vigueur depuis le 1er juillet 2025)"
    url: https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006685779
  - titre: "Légifrance – CSP art. R.1111-8-8"
    url: https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072665/LEGISCTA000036656497/
  - titre: "Légifrance – CSP art. R.1111-9 à R.1111-11 (modifiés par le décret n° 2026-209 du 24 mars 2026)"
    url: https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072665/LEGISCTA000006196138/
  - titre: "Légifrance – CSP art. L.1115-1 (sanction pénale)"
    url: https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033862544
  - titre: "CNIL – Qu'est-ce qu'une donnée de santé ?"
    url: https://www.cnil.fr/fr/quest-ce-ce-quune-donnee-de-sante
  - titre: "CNIL – Référentiels et méthodologies de référence santé"
    url: https://www.cnil.fr/fr/les-decisions-de-la-cnil/les-referentiels-et-methodologies-de-reference-sante
  - titre: "ANS – Hébergement de données de santé (HDS)"
    url: https://esante.gouv.fr/produits-services/hds
  - titre: "ANS – Liste des hébergeurs certifiés"
    url: https://esante.gouv.fr/offres-services/hds/liste-des-herbergeurs-certifies
  - titre: "ANS – FAQ : transition de la v1.1 vers la v2.0 du référentiel (mise à jour le 22 septembre 2026)"
    url: https://esante.gouv.fr/faq/comment-sorganise-la-transition-avec-la-nouvelle-version-du-referentiel
  - titre: "ANS – Référentiel HDS v2.1 : les évolutions à anticiper dès maintenant (15 juillet 2026)"
    url: https://esante.gouv.fr/actualites/referentiel-hds-v21-les-evolutions-anticiper-des-maintenant
  - titre: "ANS – Certification HDS, page d'accueil (référentiels v2.0 et v2.1 post concertation)"
    url: https://esante.gouv.fr/produits-services/cybersecurite/hds
  - titre: "DPO Partage – HDS 2.1 : accès depuis un pays tiers (1er novembre 2026, source secondaire)"
    url: https://www.dpo-partage.fr/fiche-10-referentiel-cnil-ce-qui-change-hds-2-1-acces-pays-tiers/
  - titre: "Phinasoft – Guide du référentiel HDS (mis à jour le 4 novembre 2026, source secondaire)"
    url: https://phinasoft.com/fr/guides/hds/referentiel-hds/
  - titre: "HAS / CNIL – Guide sur le bon usage des systèmes d'IA en contexte de soins (2026)"
    url: https://www.cnil.fr/sites/default/files/2026-03/guide_has_cnil_recommandations_ia.pdf
  - titre: "CJUE, 4 octobre 2024, Lindenapotheke, C-21/23"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-21/23
  - titre: "CJUE, 1er août 2022, OT, C-184/20"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-184/20
---

# Données de santé et hébergement HDS

## L'essentiel

- Une **donnée de santé** n'est pas seulement un diagnostic : c'est toute information qui révèle l'état de santé physique ou mentale, passé, présent ou futur (RGPD art. 4.15). Cela inclut le handicap, le fait de consulter un professionnel de santé, et des données « banales » qui deviennent de santé **par croisement** ou **par destination** (CNIL).
- C'est une **donnée sensible** : son traitement est interdit, sauf exception de l'art. 9.2 du RGPD (consentement explicite, soins par un professionnel tenu au secret, obligation légale, etc.). Il faut presque toujours une **AIPD** en cas de traitement à grande échelle ou innovant.
- L'**HDS** (CSP art. L.1111-8) est une obligation **française** distincte du RGPD : quiconque **héberge pour le compte d'un tiers** des données de santé **recueillies lors d'activités de prévention, de diagnostic, de soins ou de suivi social et médico-social** doit être **certifié HDS**. Le client (cabinet, clinique, éditeur) doit vérifier ce certificat (R.1111-8-8 II).
- Héberger sans certificat est un délit : **3 ans d'emprisonnement et 45 000 € d'amende** (CSP art. L.1115-1).
- **Nouveau depuis le 26 septembre 2026** (décret n° 2026-209 du 24 mars 2026) : le **stockage** doit se faire **exclusivement dans l'EEE**. Un transfert hors EEE, **y compris un accès à distance**, n'est possible qu'avec une décision d'adéquation ou des garanties de l'art. 46 RGPD décrites dans le contrat. L'hébergeur doit aussi publier une **cartographie** des transferts et accès distants (R.1111-9-1, R.1111-11).
- Référentiel de certification : la **v2.0** (arrêté du 26 avril 2024) est la seule valable depuis le 16 mai 2026 (fin de la transition des certificats v1.1). La **v2.1** (transparence sur les transferts et les lois extra-européennes) était annoncée par l'ANS pour octobre 2026, applicable 3 mois après : au 5 décembre 2026, **son arrêté n'est pas publié au JO**, la v2.0 reste donc le référentiel opposable.
- Pour un dev : la question n'est pas « mon outil est-il bon ? », mais **chaque maillon qui stocke des données de santé** (Calendly, n8n Cloud, Make, Airtable, logs d'exécution, API LLM, vector store) est-il certifié HDS **pour le bon périmètre** ?
- Beaucoup de cas sont des **zones grises** (coach bien-être, école qui demande une RQTH, transcription LLM sans stockage) : on documente l'analyse et, dans le doute, on **minimise** ou on choisit un hébergeur HDS.

## En un coup d'œil : signaux d'alerte

Tri rapide d'un export de workflow ou d'un brief. La liste complète est dans « Signaux d'alerte à repérer dans un audit ».

- **Contexte de soins** (cabinet, clinique, kiné, psy, pharmacie, médico-social) **et** un champ qui révèle la santé (motif, pathologie, traitement, handicap / RQTH) → section « Ce que disent les textes » (L.1111-8, art. 9 RGPD).
- **Outil SaaS dans la chaîne** (Calendly, Google Sheets, Airtable, Notion, n8n Cloud, Make) sans preuve qu'il figure sur la liste ANS pour le bon périmètre → « Concrètement », exemple 1.
- **Historique d'exécutions conservé** sur un flux de santé (`saveDataSuccessExecution` à `all` dans n8n, scénario Make sans « Keep data confidential ») → « Concrètement », règles générales.
- **Appel LLM** (`api.openai.com`, `api.anthropic.com`…) qui reçoit une transcription, un compte rendu ou un dossier patient → « Concrètement », exemple 2.
- **Région ou accès hors EEE** (zone `us1.make.com` / `us2.make.com`, région US, support ou prestataire offshore) → R.1111-9-1 et « Interprétation et zones grises » (accès à distance).
- **Branche d'erreur** qui recopie `$json` vers Slack, Discord ou un e-mail → « Concrètement », règles générales.
- **Brief** « exporter pour faire des stats » ou « entraîner un modèle » sur ces données → « Doctrine », entrepôts de données de santé.
- Prestataire « certifié HDS » sans activité (1° à 6°) ni version précisées, ou certificat v1.1 → « Doctrine », ANS.

## Ce que disent les textes

**Définition et interdiction de principe**

- `TEXTE` RGPD art. 4.15 : les données concernant la santé sont les données relatives à la santé physique ou mentale d'une personne physique, y compris la prestation de services de soins de santé, qui révèlent des informations sur son état de santé.
- `TEXTE` RGPD cons. 35 : la notion couvre toutes les données relatives à l'état de santé, **passé, présent ou futur**. Cela inclut les informations collectées lors de l'inscription pour des soins ou de leur prestation, un numéro ou symbole attribué pour identifier la personne à des fins de santé, les résultats d'examens, ainsi que les informations sur une maladie, un **handicap**, un risque de maladie, des antécédents ou un traitement, **quelle qu'en soit la source**.
- `TEXTE` RGPD art. 9.1 : le traitement des données concernant la santé est **interdit**. L'art. 9.2 énumère les exceptions, dont :
  - (a) le consentement explicite ;
  - (b) les obligations en droit du travail et de la protection sociale ;
  - (h) la médecine préventive, les diagnostics et les soins, sous la responsabilité d'un professionnel soumis au secret (art. 9.3) ;
  - (i) la santé publique ;
  - (j) la recherche.
- `TEXTE` Loi Informatique et Libertés art. 6 reprend cette interdiction. L'art. 44 ajoute des exceptions nationales, dont le 1° : traitements nécessaires à la médecine préventive, aux diagnostics et aux soins, mis en œuvre par un professionnel de santé ou une personne soumise au secret.
- `TEXTE` Loi Informatique et Libertés art. 65 et 66 (modifiés en 2026, voir [loi-informatique-et-libertes.md](../droit-fr/loi-informatique-et-libertes.md)) :
  - les traitements de santé **hors soins courants** (recherche, études, entrepôts…) doivent poursuivre une finalité d'intérêt public ;
  - ils doivent être conformes à un **référentiel CNIL**, avec une déclaration de conformité, ou à défaut être **autorisés par la CNIL** ;
  - les soins courants (art. 44 1°) en sont exclus.

**Obligation d'hébergement certifié (HDS)**

- `TEXTE` CSP art. L.1111-8 I : toute personne qui **héberge** des données de santé recueillies à l'occasion d'activités de **prévention, de diagnostic, de soins ou de suivi social et médico-social**, **pour le compte** de ceux qui les produisent ou les recueillent, ou pour le compte du patient lui-même, doit respecter ce régime. La prestation fait l'objet d'un **contrat**.
- `TEXTE` CSP art. L.1111-8 II : l'hébergeur de ces données **sur support numérique** est titulaire d'un **certificat de conformité**.
- `TEXTE` CSP art. L.1111-8 V : l'hébergeur ne peut utiliser les données qu'aux fins de l'hébergement. Il les **restitue sans en garder de copie** à la fin du contrat et est soumis au **secret professionnel**.
- `TEXTE` CSP art. L.1111-8 VII : la **cession à titre onéreux** de données de santé identifiantes est interdite, même avec l'accord de la personne.
- `TEXTE` CSP art. R.1111-8-8 I : l'hébergement HDS concerne les données hébergées pour le compte des responsables de traitement « à l'origine de la production ou du recueil » ou pour le compte du patient. **N'est pas** de l'hébergement le fait de se voir confier ces données « pour une **courte période** » afin d'effectuer un traitement de **saisie, de mise en forme, de matérialisation ou de dématérialisation**.
- `TEXTE` CSP art. R.1111-8-8 II : le responsable de traitement qui confie l'hébergement à un tiers **s'assure** que celui-ci est certifié.
- `TEXTE` CSP art. R.1111-9 (version au 27 mars 2026) : l'activité HDS couvre tout ou partie de six activités :
  1. les sites physiques ;
  2. l'infrastructure matérielle ;
  3. l'infrastructure virtuelle ;
  4. la plateforme d'hébergement d'applications ;
  5. l'**administration et l'exploitation du SI** ;
  6. la **sauvegarde** et l'archivage électronique.
- `TEXTE` CSP art. R.1111-9-1 (en vigueur au **26 septembre 2026**) : le stockage se fait **exclusivement** dans un État de l'UE ou de l'EEE. Un transfert hors EEE, **y compris un accès à distance**, n'est possible que sur décision d'adéquation (art. 45 RGPD) ou avec des garanties appropriées (art. 46). Dans ce second cas, le contrat le mentionne et décrit les garanties.
- `TEXTE` CSP art. R.1111-11 (en vigueur au 26 septembre 2026) : le contrat HDS contient au moins 15 clauses obligatoires, notamment :
  - le périmètre du certificat ;
  - les lieux d'hébergement ;
  - les accès et transferts hors EEE, y compris à distance ;
  - le recours à des sous-traitants ;
  - la réversibilité ;
  - la restitution et la destruction ;
  - si l'hébergeur est soumis à une **loi extra-européenne**, la liste de ces réglementations, les mesures d'atténuation et les **risques résiduels**.

  Le II impose de répercuter ces clauses quand un prestataire (ex. éditeur SaaS) s'appuie lui-même sur un hébergeur certifié. Le III impose à l'hébergeur de **rendre publique** la cartographie des transferts et accès distants.
- `TEXTE` CSP art. R.1111-10 : le certificat est délivré par un organisme accrédité, sur la base d'un **référentiel** approuvé par arrêté. Référentiel en vigueur : **v2.0**, arrêté du 26 avril 2024 publié au JO du 16 mai 2024.
- `TEXTE` CSP art. L.1115-1 : héberger sans certificat est puni de **3 ans d'emprisonnement et 45 000 € d'amende**.

## Doctrine (CNIL, EDPB, CJUE)

- `DOCTRINE` La **CNIL** distingue trois catégories ([page CNIL](https://www.cnil.fr/fr/quest-ce-ce-quune-donnee-de-sante)) :
  - les données de santé **par nature** : antécédents, maladies, soins, résultats d'examens, traitements, **handicap** ;
  - les données de santé **par croisement** : une donnée banale qui, croisée avec d'autres, permet de tirer une conclusion sur l'état de santé ou un risque (ex. poids + nombre de pas + apports caloriques) ;
  - les données de santé **par destination** : celles qui le deviennent par l'usage médical qui en est fait.
- `DOCTRINE` **CJUE, OT, C-184/20 (1er août 2022)** : des données qui permettent de **déduire indirectement** une information sensible (ex. le nom du conjoint révèle l'orientation sexuelle) relèvent de l'art. 9.
- `DOCTRINE` **CJUE, Lindenapotheke, C-21/23 (4 octobre 2024)** : les données saisies par un client pour commander en ligne des médicaments réservés aux pharmacies, même **sans ordonnance**, sont des données de santé. Il suffit qu'un lien avec la santé d'une personne puisse être établi, sans certitude. C'est une lecture **large**.
- `DOCTRINE` **ANS – transition v1.1 → v2.0** : délai de 6 mois pour les organismes certificateurs (16 novembre 2024) et de 24 mois pour les hébergeurs déjà certifiés, à compter de la publication de l'arrêté du 26 avril 2024. Depuis le **16 mai 2026**, seuls les certificats **v2.0** sont valides ([FAQ ANS, mise à jour le 22 septembre 2026](https://esante.gouv.fr/faq/comment-sorganise-la-transition-avec-la-nouvelle-version-du-referentiel)). La liste officielle des hébergeurs certifiés, avec leur périmètre (les 6 activités) et la version du référentiel, est publiée par l'ANS.
- `DOCTRINE` **ANS – référentiel v2.1** ([actualité du 15 juillet 2026](https://esante.gouv.fr/actualites/referentiel-hds-v21-les-evolutions-anticiper-des-maintenant)) :
  - calendrier annoncé : publication prévue en **octobre 2026**, application **3 mois après** (« soit en décembre 2026 ») ; ensuite, tous les audits (initial, surveillance, renouvellement) se font en v2.1 et l'absence des mentions exigées est une non-conformité ;
  - **pas d'audit supplémentaire** : la conformité v2.1 est vérifiée au prochain audit de surveillance ou de renouvellement ;
  - contrats, **y compris déjà signés** : indiquer que l'hébergeur n'est soumis à aucune loi d'un pays tiers lui imposant un transfert, ou décrire le transfert vers un pays adéquat (motif, types de données, pays) ; un **accès distant est un transfert** ;
  - les **tiers archiveurs** agréés pour l'archivage numérique de données de santé doivent aussi être certifiés HDS.

  Compléments connus **par des sources secondaires** seulement (documents de l'ANS non lus, **à vérifier** sur le PDF « V2.1 post concertation ») :
  - l'ANS a publié la **procédure de certification des hébergeurs le 26 octobre 2026**, après deux webinaires (13 et 28 octobre 2026) ([DPO Partage](https://www.dpo-partage.fr/fiche-10-referentiel-cnil-ce-qui-change-hds-2-1-acces-pays-tiers/)) ;
  - numérotation des exigences dans le projet issu de la concertation : accès à distance depuis un pays tiers qualifié de transfert, soumis au chapitre V du RGPD (**exigence 29**) ; liste des lois extra-européennes pouvant contraindre un accès, avec mesures et risques résiduels, ou déclaration qu'il n'y en a pas (**exigences 23-2 et 23-3**) ; cartographie publiée des transferts et accès distants (**exigence 31**) ([Phinasoft, guide mis à jour le 4 novembre 2026](https://phinasoft.com/fr/guides/hds/referentiel-hds/) ; [DPO Partage](https://www.dpo-partage.fr/fiche-10-referentiel-cnil-ce-qui-change-hds-2-1-acces-pays-tiers/)) ;
  - la v2.1 exige la **transparence** sur les lois extra-européennes, pas l'**immunité** à la manière de SecNumCloud.
  - tableau des changements v2.0 → v2.1 selon [BYCYB](https://bycyb.com/blog/news/hds-v2-1-ce-qui-change-pour-les-hebergeurs-de-donnees-de-sante/) (organisme de certification, article du 16 novembre 2026, non neutre) : sept exigences touchées, dont deux nouvelles, et l'activité 6 renommée :
    - **activité 6** (sauvegarde) : ajoute la conservation « dans le cadre d'un archivage électronique », à reporter sur le certificat ;
    - **EXI 19** : la clause sur les droits des personnes liste les droits des art. 15 à 21 RGPD (rédactionnel) ;
    - **EXI 23-1** (ex-23) : le contrat informe de tout transfert hors UE/EEE, **accès à distance compris** ;
    - **EXI 23-2** (nouvelle, reprend les ex-29 et 30) : le contrat cite les **lois extra-européennes** applicables, la décision d'adéquation ou, à défaut, les mesures et risques résiduels ; la liste des lois reste due même avec une décision d'adéquation ;
    - **EXI 23-3** (nouvelle, reprend l'ex-31) : mention **expresse dans le contrat** de l'absence de soumission à une loi tierce imposant un transfert (avant : simple information sur le site) ;
    - **EXI 28** : stockage dans l'EEE, renvoi à R.1111-9-1 (sans changement de fond) ;
    - **EXI 29** : l'accès à distance hors EEE est un **transfert**, à indiquer au client dans le contrat ;
    - **EXI 31** : cartographie publique des transferts, renvoi à R.1111-11 III.

    BYCYB ne donne ni arrêté ni date de publication : au 16 novembre 2026, il rappelait seulement que l'ANS « l'annonçait pour octobre 2026 », et que la bascule des certificats v2.0 « dépendr[a] de l'arrêté d'approbation ».

  État au 5 décembre 2026 : **aucun arrêté d'approbation de la v2.1 au JO** (recherche Légifrance par titre). Le calendrier a glissé ; l'échéance réelle sera la publication de l'arrêté + 3 mois. Les nouveautés recoupent les clauses de R.1111-11 déjà applicables depuis le 26 septembre 2026 : exigez-les dès maintenant dans les contrats.
- `DOCTRINE` **CNIL – référentiels santé** ([page CNIL](https://www.cnil.fr/fr/les-decisions-de-la-cnil/les-referentiels-et-methodologies-de-reference-sante)) :
  - le référentiel « gestion des cabinets médicaux et paramédicaux » (2020) recommande une conservation de 5 ans en base active après le dernier passage, puis un archivage intermédiaire ;
  - il existe un référentiel sur les traitements de santé hors recherche, un référentiel **entrepôts de données de santé**, et les **méthodologies de référence** (MR-001 et suivantes) pour la recherche.

  `INTERPRÉTATION` Depuis la loi n° 2026-403 du 26 mai 2026, l'art. 66 généralise le modèle « **référentiel + déclaration de conformité** », sinon autorisation. Il faut vérifier quels référentiels la CNIL a programmés.
- `DOCTRINE` **Entrepôts de données de santé (EDS)** : constituer une base pour des réutilisations ultérieures (recherche, études, IA) relève des art. 65-66 de la loi Informatique et Libertés. Il faut soit se conformer au référentiel EDS de la CNIL, avec une déclaration, soit obtenir une autorisation. Ce n'est **jamais** un simple « export vers un Google Sheet pour faire des stats ».
- `DOCTRINE` **Guide HAS-CNIL (2026)** sur les systèmes d'IA en contexte de soins : l'établissement ou le professionnel qui recourt à un système d'IA est en général **responsable de traitement**. Le guide insiste sur la **minimisation** et sur la maîtrise des données transmises au fournisseur.

## Interprétation et zones grises

- `INTERPRÉTATION` **Prise de RDV d'un cabinet médical.** Le fait qu'une personne identifiée prenne RDV chez un praticien de santé, *a fortiori* un spécialiste (psychiatre, oncologue…) ou avec un motif, révèle une information de santé. C'est cohérent avec le cons. 35 (« informations collectées lors de l'inscription pour des soins ») et avec C-21/23. Ces données sont recueillies **à l'occasion d'une activité de soins**. Le prestataire qui stocke l'agenda pour le compte du cabinet fait donc de l'hébergement HDS. C'est la position de fait du marché : les grandes plateformes de RDV médicaux revendiquent la certification HDS.
- `ZONE GRISE` **Agenda « minimal »** (nom + créneau, sans motif, chez un généraliste) :
  - lecture 1 : c'est déjà une donnée de santé et le stockage relève de l'HDS, car il est recueilli dans le parcours de soins ;
  - lecture 2 : la donnée est trop pauvre pour révéler un état de santé. Cette lecture est fragile depuis C-21/23.

  Recommandation prudente : hébergeur HDS **et** minimisation (pas de motif en texte libre).
- `ZONE GRISE` **Transcription / synthèse de consultation par LLM.** Le contenu est sans ambiguïté une donnée de santé. Pour l'HDS :
  - lecture 1 : l'appel API qui traite la transcription sans la stocker pourrait relever de l'exclusion de R.1111-8-8 I : données confiées « pour une courte période » pour un traitement de « mise en forme » ou de « dématérialisation » ;
  - lecture 2 : un fournisseur qui conserve les requêtes (journaux d'abus, 30 jours chez plusieurs fournisseurs par défaut), stocke des fichiers audio, ou administre l'infrastructure, exerce une activité de R.1111-9 (5° administration/exploitation, 6° sauvegarde). Il doit alors être certifié.

  Dans tous les cas, **le stockage** de l'audio, des transcriptions, des comptes rendus et des logs d'exécution doit être sur infrastructure HDS. Le choix prudent : un modèle déployé sur une infrastructure HDS (cloud certifié avec le service IA **dans le périmètre** du certificat), ou on-premise, avec rétention nulle.
- `ZONE GRISE` **Coach bien-être, naturopathe, application de sport.**
  - Art. 9 : si l'on collecte des pathologies, des traitements, une grossesse ou des troubles du sommeil, ce sont des données de santé. Il faut un consentement **explicite** (9.2.a) et souvent une AIPD.
  - HDS : tout dépend de la notion d'« activités de **prévention** ». Lecture stricte : la prévention au sens du CSP vise les actions de santé publique et des professionnels de santé, donc pas le coaching bien-être. Lecture large : un programme qui vise à prévenir une pathologie (ex. prévention du diabète) en relève. L'ANS ne publie pas de critère simple.

  Recommandation : documenter, éviter les champs « pathologies » en texte libre, et préférer un hébergeur HDS dès que l'offre se présente comme préventive ou travaille avec des professionnels de santé.
- `ZONE GRISE` **Formulaire d'admission d'une école ou d'un CFA qui demande une RQTH ou un besoin d'aménagement.**
  - Art. 9 : le handicap est une donnée de santé **par nature**. Il faut une exception de l'art. 9.2. Selon le contexte : obligation légale d'aménagement (9.2.b ou 9.2.g selon les textes applicables) ou consentement explicite (9.2.a). Pour les apprentis, le droit du travail peut s'appliquer.
  - HDS : lecture majoritaire `INTERPRÉTATION`, l'école ne réalise pas une activité de prévention, de diagnostic, de soins ou de suivi médico-social. L'HDS ne s'imposerait donc pas à son hébergeur. Lecture contraire : la RQTH est un document issu du suivi médico-social (MDPH) et la pièce elle-même transite.

  Dans tous les cas : ne demander **ni le justificatif ni la nature du handicap** si un simple « souhaitez-vous être contacté par le référent handicap ? » suffit. Stocker à part, limiter l'accès au référent et définir une durée courte.
- `INTERPRÉTATION` **Auto-hébergement** : un professionnel de santé qui héberge lui-même ses données, sur ses propres serveurs, n'héberge pas « pour le compte d'un tiers ». L'HDS ne s'applique pas à lui, mais l'art. 32 RGPD et le secret médical s'appliquent. Dès qu'un **prestataire** administre ou sauvegarde le système (infogérance, backup cloud), on revient dans R.1111-9.
- `INTERPRÉTATION` **Données pseudonymisées** : elles restent des données personnelles de santé pour qui détient la clé. L'HDS reste en principe applicable à leur hébergement. Seules des données **anonymisées** au sens des lignes directrices EDPB 02/2026 sortent du champ.
- `ZONE GRISE` **Accès à distance par un sous-traitant hors EEE** (support, administration depuis un pays tiers). Depuis le 26 septembre 2026, c'est expressément un « transfert ». Il exige une adéquation ou des garanties art. 46 **décrites dans le contrat HDS**. Pour un fournisseur soumis au droit américain, le DPF peut servir de décision d'adéquation s'il est certifié, mais le contrat doit lister les lois extra-européennes applicables et les risques résiduels (R.1111-11 15°).

## Concrètement pour un dev / une automatisation

**Exemple 1 – Prise de RDV d'un cabinet via Calendly + n8n** (webhook Calendly → n8n → Google Sheet + e-mail de rappel)

- Non conforme en l'état :
  - Calendly, n8n Cloud et Google Sheets stockent tous des données de santé (identité + praticien + motif éventuel) ;
  - il faut vérifier, pour chacun, son inscription sur la [liste ANS des hébergeurs certifiés](https://esante.gouv.fr/offres-services/hds/liste-des-herbergeurs-certifies) **et** le périmètre couvert ;
  - un outil grand public non certifié = délit potentiel (L.1115-1) pour l'hébergeur et manquement à R.1111-8-8 II pour le cabinet.
- Version acceptable :
  - outil de RDV **certifié HDS** ;
  - si n8n est indispensable : instance **auto-hébergée sur une infrastructure HDS** (dans l'EEE), avec `EXECUTIONS_DATA_SAVE_ON_SUCCESS=none` ou redaction des données d'exécution, et un pruning court ;
  - **pas de motif** dans les champs libres ;
  - rappels par SMS ou e-mail sans mention de spécialité (« RDV le 12/01 à 10h au cabinet »), car l'objet d'un e-mail est lu par des tiers ;
  - DPA (art. 28) **et** contrat HDS (R.1111-11) avec chaque prestataire.

**Exemple 2 – Transcription de consultations par LLM** (enregistrement → Whisper/LLM → compte rendu dans le DPI)

- Il faut :
  - une base légale art. 9.2.h (soins) pour le professionnel ;
  - une information du patient (et la possibilité de s'opposer à l'enregistrement) ;
  - une AIPD (données sensibles + technologie innovante) ;
  - un fournisseur d'IA dans l'EEE, **sans entraînement**, avec rétention nulle ou minimale ;
  - un stockage de l'audio et des transcriptions sur infrastructure HDS ;
  - une suppression de l'audio dès la validation du compte rendu ;
  - une relecture humaine obligatoire (exactitude, art. 5.1.d).
- Voir aussi la fiche [llm-et-donnees-personnelles](llm-et-donnees-personnelles.md) et, côté AI Act, vérifier si l'outil est un **dispositif médical** (aide au diagnostic) : système à haut risque via l'annexe I.

**Exemple 3 – Formulaire d'admission demandant une RQTH** (Tally/Typeform → Make → Airtable)

- Remplacer « Joindre votre RQTH » par « Souhaitez-vous qu'un référent handicap vous contacte pour d'éventuels aménagements ? (facultatif) ».
- Si une pièce est indispensable : la collecter **après l'admission**, par un canal séparé, stockée dans un espace à accès restreint, avec une durée limitée. Ne pas la faire transiter par les modules Make dont l'historique conserve les données (activer « Keep data confidential »).
- Mention d'information spécifique et base art. 9.2 identifiée.

**Règles générales**

- Cartographier **chaque** endroit où la donnée de santé est stockée, même temporairement : outil source, plateforme d'automatisation, **historique d'exécutions**, data store, tableur, boîte mail, Slack d'alerte, API LLM, vector store, sauvegardes.
- Chaque stockage = hébergeur certifié HDS (bon périmètre) **ou** données réellement anonymisées.
- Ne jamais envoyer de données de santé dans des canaux d'alerte (Slack, e-mail d'erreur).
- Préférer des identifiants techniques (ID patient interne) aux noms dans les flux.

## Signaux d'alerte à repérer dans un audit

- Champs de formulaire du type « motif de consultation », « pathologie », « traitement en cours », « handicap », « allergies », « grossesse », « RQTH », « mutuelle / n° de sécurité sociale », « IMC », « antécédents ».
- Workflow n8n ou Make lié à un cabinet, une clinique, un kiné, un psy ou une pharmacie, avec des nœuds Calendly, Google Sheets, Airtable, Notion, HubSpot ou Gmail (outils dont la certification HDS doit être vérifiée).
- Instance n8n Cloud ou Make (zone US ou EU) pour des données de soins **sans preuve de certification HDS**.
- Nœud LLM (OpenAI, Anthropic, Mistral…) recevant un compte rendu, une transcription ou un dossier patient, sans mention de rétention nulle ni d'hébergement EEE.
- Nœuds Slack, Discord ou e-mail dans une branche d'erreur qui recopient `$json` (données patient dans les alertes).
- Sauvegarde d'exécutions réussies activée (`saveDataSuccessExecution` absent ou `all`) sur un workflow de santé.
- Données de santé exportées vers un tableur « pour les statistiques » (entrepôt de fait, sans référentiel ni autorisation).
- Rappels de RDV mentionnant la spécialité ou le motif dans l'objet du message.
- Contrat avec l'hébergeur sans liste des lieux d'hébergement, sans clause sur les accès depuis un pays tiers ni réversibilité (R.1111-11).
- Certificat HDS v1.1 présenté comme valide après le 16 mai 2026.
- Contrat HDS muet sur la soumission de l'hébergeur à des lois extra-européennes ou sur les transferts et accès distants (exigé par R.1111-11 depuis le 26 septembre 2026, et contrôlé en audit dès l'application de la v2.1).

## Questions à poser pour trancher

1. Quelles données exactes sont collectées ? L'une d'elles révèle-t-elle, seule ou croisée, une information sur la santé (y compris le handicap ou le fait de consulter un professionnel de santé) ?
2. Qui collecte, et dans quel cadre : professionnel de santé, établissement, structure médico-sociale, ou acteur hors santé (école, employeur, coach) ?
3. Les données sont-elles recueillies à l'occasion d'une activité de **prévention, de diagnostic, de soins ou de suivi social / médico-social** ?
4. Qui stocke les données, et **pour le compte de qui** ? Y a-t-il un prestataire tiers (SaaS, cloud, plateforme d'automatisation, API) ?
5. Chaque prestataire est-il sur la liste ANS, avec un certificat v2.0 couvrant l'activité concernée (1° à 6° de R.1111-9) ?
6. Les données sont-elles stockées exclusivement dans l'EEE ? Y a-t-il des accès à distance ou un support depuis un pays tiers ? Le contrat le décrit-il ?
7. Quelle exception de l'art. 9.2 est mobilisée ? L'information des personnes est-elle spécifique ?
8. Une AIPD a-t-elle été réalisée ?
9. Les données sont-elles réutilisées pour des statistiques, de la recherche ou l'entraînement d'un modèle ? Si oui : art. 65-66 de la loi Informatique et Libertés (référentiel ou autorisation CNIL).
10. Peut-on **éviter** de collecter la donnée de santé (minimisation) ?

## Sources

- RGPD, art. 4.15, art. 9, cons. 35 : https://eur-lex.europa.eu/eli/reg/2016/679/oj
- Loi Informatique et Libertés, art. 6, 44, 64-77 : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000886460 (voir [../droit-fr/loi-informatique-et-libertes.md](../droit-fr/loi-informatique-et-libertes.md))
- CSP art. L.1111-8 : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006685779
- CSP art. R.1111-8-8 : https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072665/LEGISCTA000036656497/
- CSP art. R.1111-9 à R.1111-11 : https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072665/LEGISCTA000006196138/
- CSP art. L.1115-1 : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033862544
- Textes complets cités : [../droit-fr/csp-hds.md](../droit-fr/csp-hds.md)
- CNIL, « Qu'est-ce qu'une donnée de santé ? » : https://www.cnil.fr/fr/quest-ce-ce-quune-donnee-de-sante
- CNIL, référentiels santé : https://www.cnil.fr/fr/les-decisions-de-la-cnil/les-referentiels-et-methodologies-de-reference-sante
- ANS, HDS : https://esante.gouv.fr/produits-services/hds ; liste des hébergeurs certifiés : https://esante.gouv.fr/offres-services/hds/liste-des-herbergeurs-certifies
- ANS, FAQ transition référentiel : https://esante.gouv.fr/faq/comment-sorganise-la-transition-avec-la-nouvelle-version-du-referentiel
- ANS, référentiel HDS v2.1 (actualité du 15 juillet 2026) : https://esante.gouv.fr/actualites/referentiel-hds-v21-les-evolutions-anticiper-des-maintenant ; page HDS : https://esante.gouv.fr/produits-services/cybersecurite/hds
- HDS v2.1, procédure du 26 octobre 2026 et numéros d'exigences (sources secondaires) : DPO Partage, https://www.dpo-partage.fr/fiche-10-referentiel-cnil-ce-qui-change-hds-2-1-acces-pays-tiers/ ; Phinasoft, https://phinasoft.com/fr/guides/hds/referentiel-hds/
- Guide HAS-CNIL IA en contexte de soins (2026) : https://www.cnil.fr/sites/default/files/2026-03/guide_has_cnil_recommandations_ia.pdf
- CJUE C-21/23 Lindenapotheke : https://curia.europa.eu/juris/liste.jsf?num=C-21/23
- CJUE C-184/20 OT : https://curia.europa.eu/juris/liste.jsf?num=C-184/20
- EDPB, Guidelines 02/2026 on Anonymisation (consultation, juillet 2026) : https://www.edpb.europa.eu/public-consultations/guidelines-022026-on-anonymisation_en
- BYCYB, HDS v2.1 : ce qui change (16 novembre 2026, source secondaire) : https://bycyb.com/blog/news/hds-v2-1-ce-qui-change-pour-les-hebergeurs-de-donnees-de-sante/
