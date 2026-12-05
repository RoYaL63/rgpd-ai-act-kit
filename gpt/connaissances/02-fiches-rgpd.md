# Fiches thématiques RGPD

# Analyse d'impact relative à la protection des données (AIPD)

## L'essentiel
- Une AIPD (en anglais DPIA, aussi appelée PIA) est **obligatoire avant** de mettre en œuvre un traitement **susceptible d'engendrer un risque élevé** pour les droits et libertés des personnes (art. 35.1).
- Trois cas sont toujours visés par le texte (art. 35.3) : évaluation systématique et approfondie (profilage) fondant des décisions à effet juridique ou similaire ; traitement **à grande échelle** de données sensibles (art. 9) ou de condamnations (art. 10) ; **surveillance systématique à grande échelle** d'une zone accessible au public.
- Les lignes directrices WP248 listent **9 critères**. Un traitement qui en remplit **au moins 2** doit en principe faire l'objet d'une AIPD.
- La CNIL publie une **liste de 14 types de traitements** pour lesquels l'AIPD est obligatoire, et une liste de traitements qui en sont dispensés.
- Contenu minimum : description, nécessité et proportionnalité, évaluation des risques, mesures envisagées (art. 35.7). L'outil **PIA** de la CNIL (gratuit, open source) guide la démarche.
- Si le risque résiduel reste élevé, il faut **consulter la CNIL** avant de démarrer (art. 36).
- Un projet d'IA générative qui traite des données de clients, de salariés ou de candidats coche souvent 2 critères (usage innovant + autre critère) : l'AIPD est alors la règle, pas l'exception.

## Ce que disent les textes
- `TEXTE` **Art. 35.1** : AIPD préalable lorsqu'un traitement, en particulier par le recours à de **nouvelles technologies**, est susceptible d'engendrer un risque élevé. Une seule analyse peut couvrir plusieurs opérations similaires.
- `TEXTE` **Art. 35.2** : le responsable demande conseil au DPO s'il en a désigné un.
- `TEXTE` **Art. 35.3** : AIPD requise en particulier pour a) une évaluation systématique et approfondie, y compris le profilage, fondant des décisions à effet juridique ou affectant la personne de manière significative de façon similaire ; b) le traitement à grande échelle de données art. 9 ou art. 10 ; c) la surveillance systématique à grande échelle d'une zone accessible au public.
- `TEXTE` **Art. 35.4 et 35.5** : l'autorité publie la liste des traitements soumis à AIPD et peut publier la liste des traitements dispensés.
- `TEXTE` **Art. 35.7** : contenu minimum : a) description systématique des opérations et des finalités, y compris l'intérêt légitime ; b) évaluation de la nécessité et de la proportionnalité ; c) évaluation des risques pour les droits et libertés ; d) mesures envisagées (garanties, sécurité).
- `TEXTE` **Art. 35.9** : avis des personnes concernées ou de leurs représentants « s'il y a lieu ». **35.11** : réexamen en cas de changement du risque.
- `TEXTE` **Art. 36.1** : consultation préalable de l'autorité si l'AIPD indique un risque élevé en l'absence de mesures pour l'atténuer.

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **WP248 rev.01 (G29, repris par l'EDPB) – les 9 critères** :
  1. Évaluation ou notation (y compris profilage et prédiction)
  2. Décision automatisée avec effet juridique ou effet similaire significatif
  3. Surveillance systématique
  4. Données sensibles ou **hautement personnelles** (dont données de localisation, financières, NIR, communications privées)
  5. Données traitées **à grande échelle**
  6. Croisement ou combinaison d'ensembles de données
  7. Personnes **vulnérables** (salariés, mineurs, patients, personnes âgées, demandeurs d'asile...)
  8. **Usage innovant** ou application de nouvelles solutions technologiques ou organisationnelles
  9. Traitement qui **empêche** d'exercer un droit ou de bénéficier d'un service ou d'un contrat
  - Règle pratique : **2 critères ou plus → AIPD en principe**. Un seul critère peut suffire dans certains cas, et inversement 2 critères peuvent ne pas suffire si le responsable le justifie par écrit.
- `DOCTRINE` **Liste CNIL des AIPD obligatoires** (délibération n° 2018-327 du 11 octobre 2018, 14 types), notamment : données de santé traitées par les établissements de santé ou médico-sociaux ; données génétiques de personnes vulnérables ; **profils à des fins de gestion des ressources humaines** ; **surveillance constante de l'activité des salariés** ; gestion des alertes professionnelles et des signalements sociaux et sanitaires ; entrepôts de données de santé et registres ; **profilage pouvant conduire à l'exclusion d'un contrat** ou à sa suspension ; fichiers mutualisés de manquements contractuels ; **profilage utilisant des données de provenance externe** ; biométrie de reconnaissance impliquant des personnes vulnérables ; gestion des logements sociaux ; accompagnement social ou médico-social ; **données de localisation à large échelle**. Consultez le PDF pour la liste exacte et les exemples. Parmi ces exemples figurent un « traitement visant à faciliter le recrutement, notamment grâce à un algorithme de sélection », l'analyse des courriels sortants (DLP) et le score d'octroi de crédit.
- `DOCTRINE` **Liste CNIL des dispenses** (délibération n° 2019-118) : par exemple la gestion du personnel des organismes de moins de 250 salariés (hors profilage), la gestion des fournisseurs, la gestion des membres et donateurs d'une association (hors données sensibles). Même dispensé, le traitement doit rester conforme, et en cas de doute la CNIL recommande de faire l'AIPD.
- `DOCTRINE` **CNIL, fiches IA (2024-2025)** : le développement de systèmes d'IA impliquant des données personnelles relève souvent de l'AIPD (usage innovant, grande échelle, personnes vulnérables). Les fiches précisent des risques propres à l'IA : régurgitation, attaques par inférence d'appartenance, biais, réutilisation détournée.
- `DOCTRINE` **Outil PIA de la CNIL** : logiciel libre (version web ou bureau) qui suit la méthode de la CNIL : contexte, principes fondamentaux, risques (accès illégitime, modification non désirée, disparition), plan d'action et validation.

## Interprétation et zones grises
- `INTERPRÉTATION` **« Grande échelle »** n'est pas chiffrée. L'EDPB retient le nombre de personnes (en valeur absolue ou en proportion), le volume, la durée et l'étendue géographique. Une PME qui traite 2 000 clients n'est généralement pas « à grande échelle ». Une plateforme nationale l'est.
- `INTERPRÉTATION` **LLM = « usage innovant »** : la CNIL et plusieurs autorités considèrent l'IA générative comme une technologie nouvelle au sens du critère 8. Combinée au scoring, aux salariés ou à des données sensibles, elle déclenche l'AIPD.
- `ZONE GRISE` **Petits workflows d'automatisation** (tri d'e-mails par LLM chez une TPE) : l'usage est innovant (1 critère), mais sans données sensibles, sans grande échelle et sans décision significative. Une AIPD n'est pas strictement requise, mais une **analyse de risque documentée** (même courte) est recommandée pour démontrer la conformité (art. 5.2, 24).
- **AI Act** : pour certains déployeurs de systèmes à haut risque, l'**analyse d'impact sur les droits fondamentaux** (FRIA, art. 27 AI Act) peut compléter l'AIPD existante. Voir les fiches AI Act.
- **Réforme en cours, non adoptée au 2026-12-05** : le « Digital Omnibus » (COM(2025) 837) vise à rationaliser les AIPD, avec des **listes harmonisées à l'échelle de l'UE** (traitements soumis ou dispensés), un modèle et une méthodologie communs établis avec l'EDPB. Le Conseil a arrêté son mandat le 21 octobre 2026 ; le Parlement n'a pas encore voté. Les listes nationales de la CNIL restent applicables.

## Concrètement pour un dev / une automatisation
- **Grille rapide** à appliquer à chaque projet de workflow :
  - Scoring de leads, de candidats ou de clients ? (critère 1)
  - Rejet ou acceptation automatique ? (critère 2)
  - Suivi d'activité de salariés (lecture des e-mails, messages Slack, temps passé) ? (critères 3 et 7)
  - Données de santé, NIR, données financières, localisation ? (critère 4)
  - Croisement CRM + enrichissement + données web ? (critère 6)
  - LLM, agent autonome, reconnaissance vocale ou faciale ? (critère 8)
  - Deux réponses « oui » ou plus : lancer une AIPD avec l'outil PIA ou un modèle maison reprenant l'art. 35.7.
- **Exemples** :
  - Agent RH qui pré-trie les CV avec un LLM et propose un classement (critères 1, 7, 8, voire 2) : **AIPD obligatoire** (liste CNIL « profils RH »).
  - Analyse automatique des e-mails des salariés pour détecter un « désengagement » (critères 1, 3, 4, 7, 8) : AIPD obligatoire, et proportionnalité très douteuse.
  - Chatbot de prise de rendez-vous médical (critères 4, 7, 8) : AIPD.
  - Workflow qui synchronise un formulaire de contact vers un CRM : pas d'AIPD.
- **Livrables** : PDF de l'AIPD versionné dans le dépôt du projet, avis du DPO, plan d'action avec des responsables, date de réexamen (au moins à chaque changement de modèle, de fournisseur ou de finalité).

## Signaux d'alerte à repérer dans un audit
- Brief mentionnant « scoring », « notation », « classement », « prédiction », « détection de fraude », « surveillance », « productivité des salariés », « tri des candidats », « reconnaissance faciale », « géolocalisation ».
- Workflow JSON combinant un nœud LLM (`lmChatOpenAi`, `lmChatAnthropic`, `agent`) avec des sources RH (`bamboohr`, `workday`, `lucca`), santé ou e-mails de salariés (`gmail`, `microsoftOutlook` sur des boîtes de salariés).
- Nœud `IF` ou `Switch` qui rejette ou accepte automatiquement à partir d'un score calculé par un LLM.
- Registre de traitement sans colonne « AIPD : oui / non / justification ».
- AIPD réalisée **après** la mise en production, ou jamais réexaminée depuis le changement de modèle ou de fournisseur.
- Vidéosurveillance, géolocalisation de véhicules ou badge biométrique sans AIPD.

## Questions à poser pour trancher
1. Le traitement figure-t-il dans la liste CNIL des AIPD obligatoires ou dans celle des dispenses ?
2. Combien de critères WP248 sont remplis ?
3. Le traitement relève-t-il de l'un des 3 cas de l'art. 35.3 ?
4. Le DPO a-t-il été consulté ? Les personnes ou leurs représentants (CSE pour les salariés) l'ont-ils été ?
5. Les risques résiduels sont-ils acceptables après mesures ? Sinon, une consultation préalable de la CNIL est nécessaire.
6. Quand l'AIPD sera-t-elle réexaminée ?

## Sources
- RGPD, art. 35 et 36 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- CNIL, AIPD : https://www.cnil.fr/fr/RGPD-analyse-impact-protection-des-donnees-aipd ; ce qu'il faut savoir : https://www.cnil.fr/fr/ce-quil-faut-savoir-sur-lanalyse-dimpact-relative-la-protection-des-donnees-aipd
- CNIL, listes : https://www.cnil.fr/sites/cnil/files/atoms/files/liste-traitements-aipd-requise.pdf ; https://www.cnil.fr/sites/cnil/files/atoms/files/liste-traitements-aipd-non-requise.pdf
- CNIL, outil PIA : https://www.cnil.fr/fr/outil-pia-telechargez-et-installez-le-logiciel-de-la-cnil
- WP248 rev.01 (FR) : https://www.cnil.fr/sites/default/files/atoms/files/wp248_rev.01_fr.pdf
- CNIL, fiches IA : https://www.cnil.fr/fr/les-fiches-pratiques-ia
- Digital Omnibus (état au 20/11/2026) : https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package

---

# Bases légales du traitement

## L'essentiel
- Tout traitement de données personnelles doit reposer sur **une** des six bases de l'art. 6.1 : consentement, contrat, obligation légale, intérêts vitaux, mission d'intérêt public, intérêt légitime. Aucune n'est « meilleure » qu'une autre : il faut prendre celle qui correspond à la réalité du traitement.
- La base se choisit **par finalité**, **avant** de commencer, et elle s'affiche dans l'information (art. 13.1.c). Changer de base après coup, par exemple passer au « contrat » quand le consentement est retiré, n'est pas admis.
- Le **contrat** (6.1.b) ne couvre que ce qui est **objectivement indispensable** pour exécuter le contrat demandé par la personne. La personnalisation publicitaire, l'analytics ou l'enrichissement de données n'en font pas partie (CJUE C-252/21).
- L'**intérêt légitime** (6.1.f) suppose de réussir un test en 3 étapes : intérêt légitime, nécessité, mise en balance. Ce test doit être **documenté**. L'intérêt commercial peut être légitime (CJUE C-621/22).
- Le **consentement** n'est valable que s'il est libre, spécifique, éclairé et univoque, et il peut être retiré à tout moment (voir fiche `consentement`).
- Pour les données sensibles (art. 9), il faut **en plus** une exception de l'art. 9.2.
- L'e-mailing commercial B2C et les cookies non essentiels relèvent aussi de règles spéciales (CPCE art. L.34-5, loi Informatique et Libertés art. 82), qui imposent souvent le consentement quelle que soit la base RGPD retenue.

## Ce que disent les textes
- `TEXTE` **Art. 6.1 RGPD** : le traitement n'est licite que si au moins une condition est remplie : a) consentement pour une ou plusieurs finalités spécifiques ; b) exécution d'un contrat auquel la personne est partie ou mesures précontractuelles prises à sa demande ; c) obligation légale du responsable ; d) sauvegarde des intérêts vitaux ; e) mission d'intérêt public ou exercice de l'autorité publique ; f) intérêts légitimes du responsable ou d'un tiers, « à moins que ne prévalent les intérêts ou les libertés et droits fondamentaux de la personne concernée », notamment lorsqu'il s'agit d'un enfant.
- `TEXTE` **Art. 6.1, dernier alinéa** : les autorités publiques ne peuvent pas invoquer l'intérêt légitime pour les traitements effectués dans l'exécution de leurs missions.
- `TEXTE` **Art. 6.4** : en cas de réutilisation pour une autre finalité sans consentement ni loi, il faut évaluer la **compatibilité** : lien entre les finalités, contexte de collecte, nature des données, conséquences, garanties (chiffrement, pseudonymisation).
- `TEXTE` **Cons. 47** : l'intérêt légitime s'apprécie au regard des **attentes raisonnables** des personnes. La prévention de la fraude et la prospection peuvent constituer un intérêt légitime.
- `TEXTE` **Art. 13.1.c et d** : la base légale doit être indiquée et, pour l'art. 6.1.f, l'intérêt poursuivi aussi.
- `TEXTE` **Art. 21.1 et 21.2** : un traitement fondé sur 6.1.e ou f ouvre un droit d'opposition. En prospection, ce droit est absolu.

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **Test en 3 étapes**, conditions cumulatives (CJUE C-252/21, pt 106 ; EDPB LD 1/2024) :
  1. **Intérêt légitime** : licite, formulé clairement et précisément, réel et présent, pas hypothétique.
  2. **Nécessité** : le traitement est-il nécessaire pour atteindre cet intérêt, ou un moyen moins intrusif suffirait-il ? Ce critère se combine avec la minimisation.
  3. **Mise en balance** : impact sur les personnes, attentes raisonnables, garanties (opt-out facilité, pseudonymisation, durée courte).
- `DOCTRINE` **CJUE C-621/22 KNLTB (4 oct. 2024)** : un intérêt **commercial** (par exemple vendre des données à des sponsors) peut être légitime s'il n'est pas contraire à la loi. Les étapes de nécessité et de mise en balance restent strictes, et la Cour suggère de recueillir le consentement en pareil cas.
- `DOCTRINE` **CJUE C-394/23 Mousse (9 janv. 2025)** : collecter la civilité (M./Mme) pour vendre un billet de train n'est **pas nécessaire** au contrat. L'intérêt légitime n'est recevable que s'il a été **communiqué** à la personne lors de la collecte.
- `DOCTRINE` **CJUE C-252/21 Meta (4 juil. 2023)** : le contrat ne justifie que ce qui est **objectivement indispensable** au service. La personnalisation publicitaire n'est pas nécessaire au contrat, et les intérêts de Meta ne l'emportent pas sur ceux des utilisateurs pour ce profilage massif.
- `DOCTRINE` **EDPB LD 2/2019** : il faut vérifier que le traitement est essentiel au service tel qu'il est raisonnablement compris par les deux parties. Une clause rédigée « fourre-tout » ne suffit pas.
- `DOCTRINE` **EDPB LD 1/2024 sur l'art. 6.1.f** : version 2.0 publiée en novembre 2026 après consultation, avec un logigramme d'analyse (LIA). Le responsable doit **documenter** son analyse.
- `DOCTRINE` **IA** : l'EDPB (avis 28/2024) et la CNIL (recommandations de juin 2025) admettent que l'intérêt légitime **peut** fonder le développement d'un modèle ou d'un système d'IA. Il faut alors des garanties fortes : exclusion de catégories de données, opposition préalable facilitée, filtrage des sorties, transparence.

## Interprétation et zones grises
- `INTERPRÉTATION` Un même workflow combine souvent **plusieurs finalités** : livrer la commande (contrat), envoyer la facture (obligation légale), enrichir le lead (intérêt légitime, voire consentement), envoyer une newsletter (consentement si B2C). Chaque finalité a sa propre base.
- `ZONE GRISE` **Enrichissement de leads B2B** à partir de sources tierces (scraping, bases achetées) sur le fondement de l'intérêt légitime. Pour : la prospection B2B est reconnue par le cons. 47, et la CNIL admet l'opt-out pour un e-mail B2B en rapport avec la profession. Contre : les attentes raisonnables sont dépassées lorsque la personne a restreint la visibilité de ses données (CNIL, sanction KASPR, 2024), et l'information art. 14 est rarement faite. Pour trancher : quelle source, quelle information, quel opt-out ?
- `ZONE GRISE` **Envoyer des données clients à une API LLM** pour résumer ou classer. On peut le rattacher à la base du traitement principal (contrat, intérêt légitime) si l'usage est compatible et attendu. Si le fournisseur réutilise les données pour son propre entraînement, cette réutilisation lui est propre et requiert sa propre base (voir fiche `sous-traitance-dpa`).
- **Réforme en cours, non adoptée au 2026-12-05** : la proposition « Digital Omnibus » (COM(2025) 837, 19 nov. 2025) prévoit un nouvel article (88c, renuméroté en cours de négociation) qui reconnaîtrait expressément l'intérêt légitime pour le développement et l'exploitation de systèmes d'IA. Le Conseil a arrêté son mandat le 21 octobre 2026 : il **supprime** cet article et ajoute un considérant selon lequel le développement d'une IA ne constitue pas **en soi** un intérêt légitime, l'analyse restant à faire au cas par cas. Le Parlement européen n'a pas encore adopté sa position (commissions ITRE-LIBE). Aucun trilogue n'a commencé. **Le droit applicable reste l'art. 6.1.f actuel.**

## Concrètement pour un dev / une automatisation
- **Conforme** : un formulaire de devis → n8n → CRM → e-mail de réponse. Base : mesures précontractuelles prises à la demande de la personne (6.1.b). Aucune case à cocher n'est nécessaire pour traiter la demande.
- **Conforme sous conditions** : scoring de leads entrants par un LLM pour prioriser les rappels commerciaux. Base : intérêt légitime, avec une LIA documentée, une mention dans la politique de confidentialité, aucun effet juridique (voir fiche `decision-automatisee-profilage`) et des données minimisées dans le prompt.
- **Non conforme** : faire passer en « contrat » l'inscription automatique à la newsletter de tous les clients B2C. En B2C, il faut un consentement (CPCE L.34-5), sauf exception « client pour produits ou services analogues » avec opt-out à chaque envoi.
- **Non conforme** : réutiliser la base « candidats » pour entraîner un modèle de scoring sans analyse de compatibilité (art. 6.4) ni information.
- **Bonne pratique** : ajouter dans le registre une colonne « base légale » par finalité, et pour chaque 6.1.f un lien vers la LIA (une page suffit : intérêt, nécessité, balance, garanties).
- Dans un export n8n ou Make, consignez la finalité de chaque branche dans une note (sticky note) : cela facilite l'audit et la tenue du registre.

## Signaux d'alerte à repérer dans un audit
- Politique de confidentialité sans base légale par finalité, ou mention unique « en application du RGPD, nous traitons vos données ».
- La formule « sur la base de votre consentement » pour un traitement indispensable au service (livraison, facturation). Le consentement est alors vicié : la personne ne peut pas refuser.
- À l'inverse, « intérêt légitime » ou « contrat » invoqué pour des cookies publicitaires, un partage avec des partenaires ou une newsletter B2C.
- La mention « intérêt légitime » sans que l'intérêt soit précisé (art. 13.1.d).
- CGU qui intègrent le profilage publicitaire ou l'entraînement d'IA comme partie du « contrat ».
- Workflow JSON : nœud qui pousse des contacts vers un outil d'e-mailing (`mailchimp`, `brevo`, `sendinblue`, `lemlist`) sans champ ni filtre de consentement (`optin`, `consent`, `marketing_consent`).
- Workflow ou brief qui réutilise une base existante pour une finalité nouvelle (« on a déjà les e-mails des clients, on va les envoyer à l'IA pour... »).
- Scraping (Phantombuster, Apify, extension de type « LinkedIn email finder ») avec la justification « données publiques donc libres ».
- Brief indiquant « on changera de base légale si besoin ».

## Questions à poser pour trancher
1. Quelle est la finalité exacte de chaque étape du traitement ?
2. Le traitement est-il objectivement indispensable au service demandé par la personne ? Sans lui, le service est-il impossible ?
3. Une loi impose-t-elle ce traitement (comptabilité, déclarations sociales, lutte anti-blanchiment) ?
4. Si l'intérêt légitime est retenu : quel intérêt précis ? Existe-t-il un moyen moins intrusif ? La personne s'attend-elle à ce traitement ? Quelles garanties ?
5. Le traitement touche-t-il des données sensibles (art. 9), des mineurs ou des personnes vulnérables ?
6. Une règle spéciale (cookies, prospection électronique) impose-t-elle de toute façon le consentement ?
7. Les données sont-elles réutilisées pour une finalité différente de celle de la collecte ? Si oui, le test de compatibilité de l'art. 6.4 a-t-il été fait ?

## Sources
- RGPD, art. 5, 6, 13, 21 et cons. 40 à 50 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- CNIL, Les bases légales : https://www.cnil.fr/fr/les-bases-legales
- CNIL, L'intérêt légitime : https://www.cnil.fr/fr/les-bases-legales/interet-legitime
- EDPB, LD 1/2024 (intérêt légitime), v2.0 : https://www.edpb.europa.eu/documents/guideline/guidelines-12024-on-processing-of-personal-data-based-on-article-61f-gdpr_en
- EDPB, LD 2/2019 (contrat) : https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-22019-processing-personal-data-under-article-61b_en
- CJUE C-252/21, C-621/22, C-394/23 : https://curia.europa.eu
- CNIL, recommandations IA et intérêt légitime (juin 2025) : https://www.cnil.fr/fr/recommandations-developpement-ia-interet-legitime
- EDPB, avis 28/2024 (modèles d'IA) : https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-282024-certain-data-protection-aspects_en
- Digital Omnibus, COM(2025) 837 : https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025PC0837 ; état de la procédure 2025/0360(COD) : https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)

---

# Consentement

## L'essentiel
- Un consentement valide est **libre, spécifique, éclairé et univoque**, et résulte d'un **acte positif clair** (art. 4.11). Le silence, l'inaction et les cases pré-cochées ne valent **jamais** consentement (cons. 32, CJUE Planet49).
- « En continuant votre navigation, vous acceptez... » n'est **pas** un consentement valide (EDPB LD 05/2020).
- Il faut un **consentement par finalité** (granularité). On ne conditionne pas un service à un consentement qui n'est pas nécessaire à ce service (couplage, art. 7.4).
- Le responsable doit pouvoir **prouver** le consentement (art. 7.1) : qui, quand, comment, quelle version de l'information, pour quelles finalités.
- Le retrait doit être **aussi simple** que le don (art. 7.3) : un clic pour accepter suppose un clic pour retirer.
- En France, un mineur consent seul à partir de **15 ans** pour les services en ligne (loi I&L art. 45). Voir fiche `mineurs`.
- Le consentement n'est souvent pas la bonne base. Ne l'utilisez que si la personne a un **vrai choix**.

## Ce que disent les textes
- `TEXTE` **Art. 4.11** : « toute manifestation de volonté, libre, spécifique, éclairée et univoque par laquelle la personne concernée accepte, par une déclaration ou par un acte positif clair, que des données à caractère personnel la concernant fassent l'objet d'un traitement ».
- `TEXTE` **Art. 7.1** : le responsable doit être en mesure de démontrer que la personne a consenti.
- `TEXTE` **Art. 7.2** : une demande de consentement intégrée à une déclaration écrite portant sur d'autres questions doit s'en distinguer clairement et être rédigée en termes clairs et simples.
- `TEXTE` **Art. 7.3** : retrait possible à tout moment, sans effet rétroactif. La personne en est informée avant de consentir, et retirer doit être aussi simple que donner.
- `TEXTE` **Art. 7.4** : pour apprécier la liberté du consentement, on tient le plus grand compte du fait que l'exécution d'un contrat est subordonnée à un consentement non nécessaire à ce contrat.
- `TEXTE` **Cons. 32** : cocher une case, choisir des paramètres techniques ou toute autre déclaration ou comportement indiquant clairement l'acceptation peut valoir consentement. « Il ne saurait dès lors y avoir de consentement en cas de silence, de cases cochées par défaut ou d'inactivité. » Si le traitement a plusieurs finalités, le consentement doit être donné pour chacune d'elles.
- `TEXTE` **Cons. 42** : pour être éclairée, la personne doit connaître au moins l'identité du responsable et les finalités. Le consentement n'est pas libre sans véritable liberté de choix ou si la personne ne peut refuser ou retirer son consentement sans subir de préjudice.
- `TEXTE` **Cons. 43** : le consentement n'est pas un fondement valable en cas de **déséquilibre manifeste** (autorité publique, employeur). Il est présumé non libre si des opérations distinctes ne peuvent pas faire l'objet de consentements distincts, ou si le contrat en dépend alors que ce n'est pas nécessaire.
- `TEXTE` **Art. 9.2.a** : pour les données sensibles, le consentement doit être **explicite**.
- `TEXTE` **Loi I&L art. 82** (transposition de l'art. 5.3 ePrivacy) : le dépôt et la lecture de traceurs non strictement nécessaires exigent un consentement préalable. **CPCE art. L.34-5** : la prospection par e-mail ou SMS vers des particuliers exige un consentement préalable, sauf pour les clients et des produits ou services analogues.

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **CJUE C-673/17 Planet49 (1er oct. 2019)** : une case pré-cochée que l'utilisateur doit décocher pour refuser n'est pas un consentement valide. L'information doit inclure la durée de fonctionnement des cookies et l'éventuel accès de tiers.
- `DOCTRINE` **CJUE C-61/19 Orange România (11 nov. 2020)** : un contrat où l'opérateur a coché lui-même la case « accord » ne prouve pas le consentement. La charge de la preuve pèse sur le responsable.
- `DOCTRINE` **CJUE C-252/21 Meta (4 juil. 2023)** : une position dominante n'interdit pas le consentement, mais elle pèse sur sa liberté. Les utilisateurs doivent pouvoir refuser des traitements non nécessaires au contrat, au besoin contre une alternative équivalente moyennant une rémunération appropriée. Des consentements distincts sont attendus pour des traitements distincts.
- `DOCTRINE` **EDPB LD 05/2020** : le défilement ou le balayage d'une page ne vaut pas consentement. Le « cookie wall » qui conditionne l'accès au contenu n'est pas libre. Le consentement ne peut pas être « recyclé » vers une autre base après son retrait.
- `DOCTRINE` **CNIL, lignes directrices et recommandation « cookies » (2020)** : refuser doit être aussi simple qu'accepter (bouton « Tout refuser » au même niveau que « Tout accepter »). La CNIL recommande de conserver le choix pendant **6 mois**. Elle exige la preuve du consentement et un retrait accessible à tout moment.
- `DOCTRINE` **Sanctions récentes** : en 2025-2026, la CNIL a sanctionné de nombreux bandeaux cookies incomplets, sans finalités ni bouton de refus, et le dépôt de traceurs publicitaires malgré un refus. Bilan de novembre 2026 : une douzaine de sanctions « cookies » en procédure simplifiée. Elle a aussi sanctionné des formulaires de jeux-concours qui **mettaient en avant** l'option d'acceptation des offres partenaires.

## Interprétation et zones grises
- `INTERPRÉTATION` **Consentement « par défaut » dans un formulaire de contact** : une case « J'accepte de recevoir la newsletter » pré-cochée est invalide. Une case **obligatoire** « J'accepte la politique de confidentialité » n'est ni nécessaire ni un consentement utile : traiter la demande repose sur des mesures précontractuelles, et la politique s'**informe**, elle ne s'accepte pas.
- `INTERPRÉTATION` **Bouton unique « Envoyer » valant inscription marketing** : ce couplage rend le consentement non libre (art. 7.4).
- `ZONE GRISE` **« Consent or pay » (payer ou accepter)** : admis sous conditions par la CJUE (C-252/21, à propos d'une plateforme dominante) et l'EDPB (avis 08/2024 pour les très grandes plateformes, qui demande une troisième option gratuite moins intrusive). Pour les sites de presse et les petits éditeurs, la CNIL apprécie au cas par cas (prix raisonnable, alternative réelle).
- `ZONE GRISE` **Consentement des salariés** à des outils d'IA ou de surveillance : présumé non libre (cons. 43), sauf avantage réel et refus sans conséquence. Préférez une autre base.
- **Réforme en cours, non adoptée au 2026-12-05** : le « Digital Omnibus » (COM(2025) 837) propose d'intégrer au RGPD les règles sur les traceurs qui visent des données personnelles (nouveaux art. 88a et 88b). Il prévoit des exemptions élargies (mesure d'audience agrégée, sécurité), une interdiction de redemander le consentement pendant 6 mois après un refus et des signaux de choix lisibles par machine. Le mandat du Conseil (21 oct. 2026) renvoie ces exemptions dans la directive ePrivacy, ramène le délai de non-sollicitation à 4 mois et exige un refus en un clic. Le Parlement n'a pas encore voté sa position. **En attendant, l'art. 82 de la loi I&L et la doctrine CNIL s'appliquent.**

## Concrètement pour un dev / une automatisation
- **Formulaire** : une case **non cochée** par finalité facultative (newsletter, partage partenaires, utilisation pour améliorer un modèle d'IA). Pas de case pour ce qui est nécessaire au service.
- **Preuve** : stocker `consent_marketing: true`, `consent_timestamp` (ISO 8601), `consent_source` (URL ou formulaire), `consent_text_version`, l'adresse IP ou l'identifiant de session si pertinent. Dans n8n : un nœud Set qui ajoute ces champs avant l'écriture dans le CRM. Dans Make : un mapping explicite vers des propriétés dédiées du CRM.
- **Retrait** : lien de désinscription dans chaque e-mail, webhook « unsubscribe » qui met à jour **tous** les outils (CRM, outil d'e-mailing, tableur, base vectorielle si le contact y figure) et ajoute l'adresse à une liste de suppression.
- **Filtrer avant d'envoyer** : un nœud IF / filtre `consent_marketing === true` avant tout nœud d'e-mailing ou de synchronisation d'audience publicitaire.
- **Cookies** : aucun script de mesure ou publicitaire (`gtag`, `fbq`, `hotjar`, `clarity`, `linkedin insight`) ne doit se charger avant le choix. Vérifiez-le dans l'onglet Réseau, pas seulement dans le code.
- **Non conforme** : un webhook Typeform → Brevo qui ajoute tous les répondants à la liste « Newsletter » sans champ de consentement.

## Signaux d'alerte à repérer dans un audit
- Texte : « en continuant », « en poursuivant votre navigation », « en utilisant ce site, vous acceptez », « en soumettant ce formulaire, vous acceptez de recevoir nos offres ».
- HTML : `<input type="checkbox" checked>` ou `defaultChecked` sur une case d'opt-in. Une case marketing marquée `required`.
- Bandeau cookies sans bouton « Tout refuser » au premier niveau, ou avec un refus moins visible (lien gris contre bouton coloré). Une croix de fermeture qui vaut acceptation.
- Requêtes vers `google-analytics.com`, `googletagmanager.com`, `connect.facebook.net`, `doubleclick.net` avant toute interaction avec le bandeau.
- Une seule case qui couvre plusieurs finalités (« J'accepte les CGU et de recevoir des offres »).
- Désinscription par e-mail ou courrier uniquement, ou nécessitant une connexion au compte.
- Workflow JSON : nœud d'ajout à une liste marketing sans condition (`IF`/`Filter`) sur un champ de consentement ; absence de nœud de traitement des désinscriptions ; champ `consent` codé en dur à `true`.
- Brief : « on considère que tous les clients ont accepté », « on importe le fichier acheté et on envoie la campagne ».
- Jeux-concours où la participation est conditionnée à l'acceptation des offres partenaires.

## Questions à poser pour trancher
1. Le traitement est-il nécessaire au service ? Si oui, le consentement n'est pas la bonne base.
2. La personne peut-elle refuser sans subir de préjudice ni perdre le service principal ?
3. Chaque finalité facultative a-t-elle sa propre case, décochée par défaut ?
4. Comment prouve-t-on le consentement (horodatage, version du texte, source) ?
5. Comment retire-t-on son consentement, et le retrait est-il propagé dans tous les outils ?
6. La personne peut-elle avoir moins de 15 ans ?
7. Y a-t-il un déséquilibre de pouvoir (employeur, administration) ?

## Sources
- RGPD, art. 4.11, 7, 8, cons. 32, 42, 43 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- EDPB, LD 05/2020 : https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052020-consent-under-regulation-2016679_en
- CNIL, consentement : https://www.cnil.fr/fr/les-bases-legales/consentement et https://www.cnil.fr/fr/conformite-rgpd-comment-recueillir-le-consentement-des-personnes
- CNIL, cookies et traceurs : https://www.cnil.fr/fr/cookies-et-autres-traceurs
- CJUE C-673/17, C-61/19, C-252/21 : https://curia.europa.eu
- Loi n° 78-17 (art. 45, 82) : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000886460
- CNIL, bilan des sanctions simplifiées (nov. 2026) : https://www.cnil.fr/fr/38-sanctions-simplifiees
- Digital Omnibus, état au 20/11/2026 : https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package

---

# Durées de conservation et purge

## L'essentiel
- Les données ne sont conservées que le temps **nécessaire à la finalité** (art. 5.1.e). Ensuite, elles sont supprimées, **anonymisées** ou, si une obligation l'impose, placées en **archivage intermédiaire** à accès restreint.
- La durée (ou les critères qui la déterminent) doit être **fixée à l'avance**, **annoncée** dans l'information (art. 13.2.a) et inscrite au **registre** (art. 30.1.f).
- La CNIL distingue **trois phases** : base active (usage courant), archivage intermédiaire (obligation légale ou contentieux, accès limité), archivage définitif (rare, valeur historique), ou destruction.
- La CNIL publie des **référentiels** et un guide qui donnent des durées de référence par secteur et par finalité.
- La conservation **illimitée** ou « au cas où » est l'un des motifs de sanction les plus fréquents (Free Mobile 2026, KASPR 2024).
- En automatisation, la donnée se **duplique** : historique d'exécutions, logs, fichiers temporaires, bases vectorielles, rétention chez le fournisseur LLM. **Chaque copie** a besoin d'une durée et d'une purge automatique.
- **Organisme de formation** : pas de référentiel CNIL dédié. Repères : prospects 3 ans après le dernier contact ; preuves de réalisation d'une formation CPF 5 ans après son exécution ; contrôle de l'État jusqu'à la fin de la 3e année qui suit la clôture de l'exercice des fonds (10 ans seulement en cas de fraude ou de manquements, L.6362-8-2) ; durées propres à chaque financeur ; pièces comptables 10 ans ; candidats non admis, durée courte à justifier. On retient le **maximum documenté, clause par clause**, pas 10 ans par défaut (voir la matrice plus bas).

## Ce que disent les textes
- `TEXTE` **Art. 5.1.e** : données conservées sous une forme permettant l'identification pendant une durée n'excédant pas celle nécessaire au regard des finalités. Une conservation plus longue n'est admise que pour l'archivage dans l'intérêt public, la recherche ou la statistique (art. 89), avec des garanties.
- `TEXTE` **Cons. 39** : la durée doit être limitée au strict minimum. Le responsable devrait fixer des **délais pour l'effacement ou pour un examen périodique**.
- `TEXTE` **Art. 13.2.a / 14.2.a** : information sur la durée de conservation ou, si c'est impossible, sur les critères utilisés pour la déterminer.
- `TEXTE` **Art. 17.1.a** : droit à l'effacement lorsque les données ne sont plus nécessaires.
- `TEXTE` **Art. 25.2** : protection des données **par défaut**. Par défaut, seules les données nécessaires sont traitées, y compris pour leur durée de conservation.
- `TEXTE` **Obligations légales françaises** (exemples) : pièces comptables, **10 ans** (C. com., art. L.123-22) ; prescription civile de droit commun, **5 ans** (C. civ., art. 2224), qui justifie souvent l'archivage intermédiaire des contrats.
- `TEXTE` **Formation professionnelle, contrôle** : l'organisme de formation doit présenter aux agents de contrôle les pièces établissant l'origine des fonds reçus et la nature et la réalité des dépenses (C. trav., art. L.6362-5). Le texte **ne fixe pas de durée** de conservation. L'art. R.6351-17 fixe, pour l'**administration**, la conservation des données de la déclaration d'activité (durée de validité + 4 ans) et du **bilan pédagogique et financier (4 ans)** « pour les besoins du contrôle » de l'art. L.6361-2 : c'est une obligation de l'administration, pas de l'organisme.
- `TEXTE` **Formation professionnelle, période de contrôle de l'État** (C. trav., art. L.6362-8-2, créé par l'art. 106 de la loi n° 2026-534 du 25 juin 2026, en vigueur depuis le 27 juin 2026) : « Le droit de reprise de l'administration s'exerce jusqu'à la fin de la troisième année qui suit celle de la clôture de l'exercice au cours duquel les fonds versés en vue du financement des actions mentionnées à l'article L. 6313-1, qui font l'objet de la reprise, ont été comptabilisés par l'entreprise ou par l'organisme. » Par dérogation, ce délai va jusqu'à la **fin de la dixième année** lorsque : 1° l'employeur ou l'organisme n'a pas respecté, au cours des deux années précédant celle de la clôture de l'exercice, deux au moins des obligations du « titre III du livre II » (apprentissage) **ou du « titre V du présent livre »** (livre III, titre V : organismes de formation) ; 2° l'employeur ou l'organisme a commis l'une des manœuvres frauduleuses de l'art. L.6362-7-2 ; 3° des manquements sont révélés par une procédure judiciaire, une procédure devant les juridictions administratives ou une réclamation contentieuse. Le cas 1° vise donc aussi bien les CFA et employeurs d'apprentis que les organismes de formation. Le point de départ est la **clôture de l'exercice** de comptabilisation des fonds, pas la date de l'action : des fonds comptabilisés dans l'exercice clos le 31 décembre 2026 restent contrôlables jusqu'au 31 décembre 2029. C'est une **période de contrôle**, pas une durée de conservation imposée : aucun article du Titre VI ne fixe de durée de conservation.
- `TEXTE` (contractuel) **CPF / Mon Compte Formation** : l'organisme référencé conserve « tout document et pièce de nature à justifier de la réalité de la formation pendant une période de 5 (cinq) ans à compter de l'exécution de la formation » (CG Mon Compte Formation V16, oct. 2026, art. 7.3). La Caisse des dépôts peut demander ces pièces pendant 5 ans, et elles doivent permettre d'identifier le stagiaire (CP organismes de formation V16, art. 5.1.2). Ce sont des conditions d'utilisation de la plateforme, pas une loi, mais elles s'imposent à l'organisme référencé.

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **CNIL, durées de référence** (guide et référentiels, à vérifier par secteur) :
  - **Prospects** : 3 ans à compter de la collecte ou du dernier contact émanant du prospect (une demande de documentation, un clic dans un e-mail ; la simple ouverture d'un e-mail ne compte pas). À l'échéance, on peut redemander à la personne ; sans réponse positive et explicite, on supprime ou on archive (référentiel « gestion des activités commerciales »). Ce référentiel indique qu'il n'a pas vocation à encadrer les **établissements de santé ou d'éducation**.
  - **Clients** : durée de la relation commerciale. Prospection des anciens clients : 3 ans après la fin de la relation.
  - **Candidats à un emploi non retenus** (référentiel RH publié le 2 avril 2026, mis à jour le 20 mai 2026) : en base active, le temps de la procédure de recrutement ; puis, à des fins de preuve contre une éventuelle action en discrimination, **archivage intermédiaire de 5 ans** à compter de la date où le poste a été pourvu (C. trav., art. L.1134-5, présenté par la CNIL comme une obligation). **Vivier de CV** : jusqu'à **2 ans** après le dernier contact, seulement si le profil intéresse l'employeur et sauf opposition, ou avec l'accord du candidat (recommandation).
  - **Traceurs (cookies)** : durée de vie de 13 mois maximum. Données de mesure d'audience exemptées conservées 25 mois maximum. Choix de consentement conservé 6 mois (recommandation).
  - **Journaux (logs)** : de 6 mois à 1 an en principe (recommandation journalisation 2021).
  - **Vidéosurveillance** : quelques jours, 1 mois au maximum.
  - **Données de carte bancaire** : supprimées après la transaction, sauf archivage pour une éventuelle contestation (13 mois, ou 15 mois en cas de débit différé) ou accord exprès pour faciliter les paiements ultérieurs.
- `DOCTRINE` **Pas de référentiel CNIL dédié à la formation ou à l'enseignement** : au 2026-12-05, la page CNIL des durées de conservation propose des référentiels pour la santé, la recherche en santé, le social et médico-social, les cabinets médicaux et la gestion RH, mais aucun pour les organismes de formation, les CFA ou les écoles. Il faut donc combiner le référentiel RH (alternance, recrutement), le référentiel commercial (prospects), les textes de la formation professionnelle et le guide pratique CNIL.
- `DOCTRINE` **Notice officielle du contrat d'apprentissage** (ministère du Travail, notice 51649#09 du Cerfa 10103) : le Cerfa est conservé par l'**employeur** (original signé) et par l'**OPCO** ou l'entité chargée du dépôt (version dématérialisée) pendant **5 ans à compter de sa conclusion** ; pour les contrats conclus entre le 1er juillet 2020 et le 31 décembre 2023 (financements européens NextGenerationEU), **jusqu'au 31 décembre 2031**. La notice ne fixe pas de durée pour le CFA.
- `DOCTRINE` **CJUE C-446/21 Schrems c. Meta (4 oct. 2024)** : conserver et utiliser **sans limite de durée** toutes les données d'un utilisateur à des fins publicitaires viole le principe de minimisation (et de limitation).
- `DOCTRINE` **CNIL, sanction Free Mobile (janv. 2026)** : conservation excessive des données d'anciens abonnés, sans tri pour ne garder que ce qu'exige la comptabilité. La CNIL a ordonné un tri et une purge dans un délai de 6 mois.
- `DOCTRINE` **CNIL, sanction KASPR (déc. 2024)** : renouvellement **automatique** de la durée de conservation (relancée lors des mises à jour des données) jugé contraire à l'art. 5.1.e. La CNIL a enjoint d'y mettre fin.

## Interprétation et zones grises
- `INTERPRÉTATION` **Historique d'exécutions n8n ou Make** : c'est un traitement à part entière (débogage, preuve). Une durée courte (7 à 30 jours) est généralement proportionnée. Au-delà, il faut une justification documentée.
- `INTERPRÉTATION` **Bases vectorielles (RAG)** : les chunks issus de documents ou de conversations doivent suivre la durée des données sources. Supprimer la source sans supprimer les embeddings ne suffit pas.
- `ZONE GRISE` **Rétention chez le fournisseur LLM** (par exemple pour la surveillance des abus, ou une conservation imposée par une procédure judiciaire aux États-Unis) : elle échappe en partie au contrôle du client. Une lecture suffisante consiste à documenter cette rétention dans le DPA et l'information, et à choisir des options de rétention nulle ou réduite quand elles existent. Une lecture plus stricte exclut l'outil pour les données sensibles. Voir les fiches `vendors`.
- `ZONE GRISE` **Prospects d'un organisme de formation ou d'une école** : le référentiel commercial exclut les « établissements d'éducation ». Lecture 1 : un organisme de formation continue n'est pas un établissement d'éducation, le référentiel s'applique. Lecture 2 : il n'est qu'un repère pour tous. Dans les deux cas, **3 ans après le dernier contact émanant de la personne** reste la durée de référence défendable ; plus long demande une justification.
- `INTERPRÉTATION` **Candidats à une formation non admis** : aucune durée n'est fixée par un texte ou par la CNIL. Le référentiel RH vise le recrutement à un emploi, pas l'admission en formation. Lecture raisonnable : base active jusqu'à la réponse au candidat (et la fin de la session d'admission) ; ensuite, une trace minimale de la décision (identité, date, motif) en archivage intermédiaire pour se défendre en cas de contestation ou d'accusation de discrimination, dans la limite de la prescription applicable (à déterminer ; la prescription civile de droit commun est de 5 ans) ; vivier pour une session suivante seulement avec l'accord du candidat, 2 ans au plus par analogie avec le référentiel RH.
- `INTERPRÉTATION` **Utiliser la période de contrôle de l'État (L.6362-8-2) dans une politique de conservation** : l'organisme doit présenter les pièces (L.6362-5) pendant la période de contrôle. Cela fonde un **archivage intermédiaire d'au moins 3 ans après la clôture de l'exercice** de comptabilisation des fonds, soit environ 4 ans après l'action. Les **10 ans** dépendent d'événements qu'on ne connaît qu'après coup (fraude, procédure) : ils peuvent justifier de garder plus longtemps un dossier précis, mais ce **n'est pas une durée par défaut**. La règle est un **maximum documenté, clause par clause** : contrôle de l'État, conditions du financeur (CPF 5 ans, OPCO, fonds européens), comptabilité (10 ans, en ne gardant que les données utiles). Chaque durée cite son fondement dans le registre.
- `ZONE GRISE` **Qualiopi** : le certificat est valable 3 ans, avec un audit de surveillance en cours de cycle (sources secondaires, qui rattachent ces règles au décret n° 2019-564 et à l'arrêté du 6 juin 2019 ; article primaire non lu). Les sources divergent sur la fenêtre de l'audit de surveillance : du **14e au 22e mois** selon le Centre Inffo, du **14e au 28e mois** selon la DREETS PACA, pour un cycle qui démarre à la décision initiale de certification. Aucune durée de conservation des preuves n'a été trouvée, ni dans le référentiel national qualité, ni dans le support d'audit du Centre Inffo de mars 2026 (il recommande de garder les preuves des 7 critères et 32 indicateurs, sans chiffre) ; **à vérifier** auprès du certificateur. Lecture prudente : garder les preuves au moins sur le cycle en cours, jusqu'à l'audit de renouvellement, sans aller au-delà des autres durées applicables. C'est une déduction, pas une règle écrite.
- `ZONE GRISE` **Sauvegardes** : on ne purge pas immédiatement chaque sauvegarde. Il faut documenter le cycle de rotation, et une donnée restaurée doit être re-purgée.

## Concrètement pour un dev / une automatisation
- **Matrice de conservation** : pour chaque table, outil et copie : durée active · événement déclencheur (date de collecte, dernier contact, fin de contrat) · action en fin de durée (suppression, anonymisation, archivage) · mécanisme (job, TTL, paramètre de l'outil).
- **Purge automatisée** : un workflow planifié (Schedule Trigger quotidien ou hebdomadaire) qui sélectionne `last_contact_at < now() - 3 ans` dans le CRM, appelle le sous-workflow de suppression en cascade (voir fiche `droits-des-personnes`) et journalise le nombre d'enregistrements supprimés.
- **n8n** : `EXECUTIONS_DATA_PRUNE=true`, `EXECUTIONS_DATA_MAX_AGE` (en heures, par exemple 168 pour 7 jours), `EXECUTIONS_DATA_PRUNE_MAX_COUNT`. Désactiver la sauvegarde des exécutions réussies (`saveDataSuccessExecution: none`) pour les workflows sensibles. Supprimer les fichiers binaires temporaires.
- **Make** : régler la rétention de l'historique selon l'offre, activer l'option qui empêche le stockage des données d'exécution pour les scénarios sensibles, et vider les data stores.
- **Bases** : TTL natif (index TTL MongoDB, `expire` Redis, job `pg_cron` Postgres), champs `created_at`, `last_activity_at`, `retention_until`.
- **LLM** : préférer les options sans rétention ou avec une rétention minimale, ne pas stocker les prompts complets dans les logs applicatifs, et purger l'historique des conversations du chatbot selon une durée définie.
- **Non conforme** : un Google Sheet « tous les leads depuis 2019 » alimenté par Zapier, sans aucune suppression.

### Organisme de formation, CFA, école : matrice de départ

À adapter et à documenter dans le registre. « Fin de formation » = date de la dernière session ou de la sortie du stagiaire.

| Catégorie | Base active | Archivage intermédiaire | Fondement | Certitude |
|---|---|---|---|---|
| **Demande d'information / prospect** (formulaire de contact, brochure, webinaire) | 3 ans après la collecte ou le dernier contact émanant de la personne | Non, sauf preuve d'une opposition (liste d'opposition) | CNIL, référentiel gestion des activités commerciales | `DOCTRINE` (`ZONE GRISE` pour une école : référentiel non applicable aux établissements d'éducation) |
| **Candidat à une formation non admis** | Jusqu'à la réponse et la clôture de la session d'admission | Trace minimale de la décision pendant le délai de prescription retenu (à justifier) | RGPD art. 5.1.e ; aucune durée spécifique trouvée | `INTERPRÉTATION` |
| **Candidat non admis, vivier** (pour une prochaine session) | 2 ans max après le dernier contact, avec accord | — | Par analogie avec le référentiel RH (vivier de CV) | `INTERPRÉTATION` |
| **Candidat admis** → devient stagiaire ou apprenti | Le dossier de candidature bascule dans le dossier du stagiaire ; supprimer les pièces inutiles à la formation (ex. lettre de motivation) | Voir lignes suivantes | RGPD art. 5.1.c et 5.1.e | `INTERPRÉTATION` |
| **Stagiaire, dossier administratif** (identité, coordonnées, convention ou contrat, financement) | Durée de la formation + délivrance des attestations | Jusqu'à la plus longue des durées de preuve applicables (ci-dessous), en accès restreint | Finalité ; obligations de preuve | `INTERPRÉTATION` |
| **Stagiaire CPF : preuves de réalisation** (émargements, attestations d'assiduité, preuves de connexion, évaluations, accompagnement) | Durée de la formation | **5 ans à compter de l'exécution** de la formation | CG Mon Compte Formation V16, art. 7.3 ; CP OF V16, art. 5.1.2 | `TEXTE` (contractuel) |
| **Stagiaire financé par un OPCO, France Travail, une région** | Durée de la formation | Selon chaque financeur. **OPCO Atlas** : 3 ans après la fin de l'année du dernier paiement (10 ans avec cofinancement FSE). **OPCO Santé** : 6 ans après la fin de l'année du dernier paiement (10 ans avec fonds européens). **FSE+** : 5 ans à compter du 31 décembre de l'année du dernier paiement de l'autorité de gestion au bénéficiaire. France Travail, régions, autres OPCO : **à vérifier** | OPCO Atlas (page prestataire) ; OPCO Santé, CG-OF (12/2023) ; règl. (UE) 2021/1060, art. 82 | `TEXTE` (contractuel pour les OPCO) / **À vérifier** (France Travail, régions, autres OPCO) |
| **Pièces présentées en cas de contrôle de l'État** (origine des fonds, réalité des dépenses et des actions) | — | **3 ans après la clôture de l'exercice** de comptabilisation des fonds (10 ans en cas de fraude ou de manquements révélés). C'est une période de contrôle, pas une durée de conservation imposée ; l'administration conserve le BPF 4 ans (R.6351-17) | C. trav., art. L.6362-5, L.6362-8-2, R.6351-17 | `TEXTE` |
| **Factures, conventions de formation, pièces comptables** | — | **10 ans** (en ne gardant que les données utiles à la comptabilité) | C. com., art. L.123-22 | `TEXTE` |
| **Apprenti : Cerfa du contrat d'apprentissage** | Durée du contrat | Employeur et OPCO : **5 ans** après la conclusion ; contrats du 1.7.2020 au 31.12.2023 : jusqu'au **31.12.2031**. CFA : **aucune durée propre** trouvée ; il retient le maximum entre L.6362-8-2, les conditions de l'OPCO financeur et, par analogie, les 5 ans de la notice | Notice officielle 51649#09 ; C. trav., art. L.6362-8-2 ; conditions de l'OPCO | `DOCTRINE` (employeur, OPCO) / `INTERPRÉTATION` (CFA) |
| **Candidat à un contrat d'apprentissage non retenu par l'entreprise** (côté employeur) | Durée du recrutement | **5 ans** après que le poste a été pourvu (preuve, discrimination) | CNIL, référentiel RH ; C. trav., art. L.1134-5 | `DOCTRINE` |
| **Preuves Qualiopi** (indicateurs, questionnaires de satisfaction, réclamations) | Cycle de certification (3 ans) | À vérifier auprès du certificateur | Référentiel national qualité (aucune durée trouvée) | `ZONE GRISE` |
| **NIR** (si et seulement si une finalité autorisée existe) | Le temps de la transmission prévue | Aucun stockage hors du dossier où le texte l'impose | Décret 2019-341 ; voir fiche `donnees-sensibles` | `TEXTE` / `INTERPRÉTATION` |

- **Financeurs** : les conditions d'OPCO Santé visent expressément les émargements, les extractions du LMS, les résultats de positionnement et les attestations de suivi à distance, donc des données d'apprenants. Côté adhérents, ses conditions générales de gestion 2026 parlent d'une durée « ne pouvant être inférieure à 6 ans » à compter de la fin de l'action (lu par extrait seulement). Les **10 ans** exigés par les OPCO en cas de fonds européens sont une **marge contractuelle** : l'art. 82 du règlement 2021/1060 fixe 5 ans à partir du dernier paiement de l'autorité de gestion, qui peut intervenir longtemps après l'action, et ce délai est interrompu en cas de procédure judiciaire ou à la demande de la Commission. Un blog de conseil cite 6 ans pour OPCO 2i, OPCO EP, Constructys et L'Opcommerce, et 15 ans pour OCAPIAT : **non vérifié** dans leurs conditions. Les conditions de contrôle d'OPCO Mobilités évoquent 3 ans dans un passage ambigu. France Travail (AIF, conventions, marchés) et régions : aucune clause trouvée.
- **Démarchage CPF** : pour les formations éligibles au CPF, la prospection par téléphone, e-mail ou réseaux sociaux pour collecter des données ou obtenir une inscription est **interdite** (C. trav., art. L.6323-8-1, rappelé par les CP organismes de formation V16, art. 3.3.1). Un fichier de prospects « CPF » alimenté par de l'achat de leads ou du scraping est un signal fort.
- **Automatisation** : un champ `statut` (prospect, candidat, admis, non admis, stagiaire, ancien stagiaire, apprenti) et des dates (`dernier_contact_at`, `decision_at`, `fin_formation_at`) sont indispensables pour que le workflow de purge sache quelle règle appliquer.

## Signaux d'alerte à repérer dans un audit
- Politique de confidentialité avec « aussi longtemps que nécessaire » sans critère, ou « indéfiniment », ou aucune durée.
- Workflow JSON : aucun Schedule Trigger de purge ; `saveDataSuccessExecution: "all"` sans purge ; nœuds `append` vers un tableur sans suppression symétrique.
- Variables d'environnement n8n sans `EXECUTIONS_DATA_PRUNE` (selon la version, la purge par défaut peut être insuffisante pour un usage à données sensibles).
- Tables sans champ de date d'activité permettant de calculer la fin de conservation.
- Renouvellement automatique de la durée à chaque mise à jour technique de l'enregistrement (cas KASPR).
- Anciens clients et prospects mélangés sans statut, ce qui rend la purge impossible.
- Brief : « on garde tout, ça pourra servir pour entraîner un modèle plus tard ».
- Organisme de formation : candidats non admis conservés sans limite « pour les relancer à la prochaine session » ; anciens stagiaires relancés commercialement 10 ans après la formation ; même durée appliquée à tout le dossier du stagiaire (lettre de motivation, justificatifs) alors que seules les preuves de réalisation et les pièces comptables justifient une longue conservation.
- Politique de confidentialité d'un organisme de formation qui invoque « Qualiopi » ou « les financeurs » pour une durée illimitée, sans citer de durée.

## Questions à poser pour trancher
1. Quelle est la finalité, et à quel moment est-elle atteinte ?
2. Une obligation légale impose-t-elle une conservation, et pour quelles données exactement ?
3. Existe-t-il un référentiel CNIL pour ce secteur ou cette finalité ?
4. Où se trouvent toutes les copies (logs, exécutions, sauvegardes, embeddings, prestataires) ?
5. La purge est-elle automatisée, journalisée et testée ?
6. L'anonymisation est-elle réelle (voir fiche `minimisation-pseudonymisation`) ou s'agit-il d'une simple pseudonymisation ?
7. Formation : quels financeurs (CPF, OPCO, France Travail, région, fonds européens) et quelles conditions de prise en charge imposent une durée de conservation des preuves ? L'organisme est-il un CFA (Cerfa, contrats) ?

## Sources
- RGPD, art. 5.1.e, 13, 17, 25, 30 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- CNIL, durées de conservation : https://www.cnil.fr/fr/les-durees-de-conservation-des-donnees
- CNIL, journalisation : https://www.cnil.fr/fr/la-cnil-publie-une-recommandation-relative-aux-mesures-de-journalisation
- CNIL, cookies : https://www.cnil.fr/fr/cookies-et-autres-traceurs
- CNIL, sanction Free : https://www.cnil.fr/fr/sanction-free-2026 ; sanction KASPR : https://www.cnil.fr/fr/aspiration-de-donnees-sanction-de-240-000-euros-lencontre-de-la-societe-kaspr
- CJUE C-446/21 : https://curia.europa.eu/juris/liste.jsf?num=C-446/21
- CNIL, référentiel durées de conservation RH (2 avril 2026, mis à jour le 20 mai 2026) : https://www.cnil.fr/sites/default/files/2026-04/referentiel_durees_de_conservation_gestion_des_ressources_humaines.pdf
- CNIL, référentiel gestion des activités commerciales : https://www.cnil.fr/sites/default/files/atoms/files/referentiel_traitements-donnees-caractere-personnel_gestion-activites-commerciales.pdf
- CNIL, liste des référentiels de durées (consultée le 2026-12-05) : https://www.cnil.fr/fr/passer-laction/les-durees-de-conservation-des-donnees
- Mon Compte Formation, CG V16 (art. 7.3) : https://of.moncompteformation.gouv.fr/espace-public/sites/of/files/2026-10/Conditions-generales-d'utilisation_V16.pdf ; CP organismes de formation V16 (art. 3.3.1, 5.1.2) : https://of.moncompteformation.gouv.fr/espace-public/sites/of/files/2026-10/Conditions-particulieres-of_V16.pdf
- Notice du contrat d'apprentissage 51649#09 : https://www.formulaires.service-public.gouv.fr/cerfas/10103/notice/51649
- Code du travail, L.6362-5 : https://code.travail.gouv.fr/code-du-travail/l6362-5 ; R.6351-17 : https://code.travail.gouv.fr/code-du-travail/r6351-17
- DREETS Pays de la Loire, fiche Qualiopi (validité 3 ans) : https://pays-de-la-loire.dreets.gouv.fr/sites/pays-de-la-loire.dreets.gouv.fr/IMG/pdf/qualiopi.pdf
- Loi n° 2026-534 du 25 juin 2026 : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000054309429/ ; Code du travail, Titre VI (L.6362-8-2, version au 5 décembre 2026) : https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072050/LEGISCTA000006160829/ ; art. L.6362-8-2 : https://www.legifrance.gouv.fr/loda/id/LEGIARTI000054312217/2026-06-27
- OPCO Atlas, pièces justificatives : https://www.opco-atlas.fr/prestataire/actions-formation-et-pieces-justificatives-obligatoires.html
- OPCO Santé, CG-OF (12/2023) : https://www.opco-sante.fr/app/uploads/2025/07/opco0146_conditions-generales-applicables-aux-organismes-de-formation_pdf_site.pdf ; CGG 2026 adhérents (extrait) : https://www.opco-sante.fr/app/uploads/2026/01/opco0235_conditions-generales-de-gestion-hp-2026_pdf_site.pdf
- Règlement (UE) 2021/1060, art. 82 : https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:32021R1060
- OPCO Mobilités, conditions générales de contrôle : https://www.opcomobilites.fr/fileadmin/user_upload/OPCO_Mobilites/CGC/CONDITIONS_GENERALES_DE_CONTROLE.pdf ; Formaswift (source secondaire, autres OPCO) : https://www.formaswift.com/blog/duree-conservation-documents-organisme-formation/
- Centre Inffo, support d'audit (mars 2026) : https://www.centre-inffo.fr/content/uploads/2026/03/of-audit.pdf ; modalités d'audit Qualiopi : https://www.centre-inffo.fr/site-droit-formation/referentiel-national-sur-la-qualite-des-actions-concourant-au-developpement-des-competences-modalites-daudit
- DREETS PACA, certification Qualiopi : https://paca.dreets.gouv.fr/La-certification-qualite-QUALIOPI-18834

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

---

# Données sensibles, condamnations, NIR et biométrie

## L'essentiel
- Les **catégories particulières** (art. 9.1) sont interdites par principe : origine raciale ou ethnique, opinions politiques, convictions religieuses ou philosophiques, appartenance syndicale, données génétiques, données biométriques servant à identifier une personne de manière unique, santé, vie sexuelle, orientation sexuelle.
- On ne peut les traiter que si l'on dispose **à la fois** d'une base de l'art. 6 **et** d'une exception de l'art. 9.2 (consentement explicite, droit du travail, données manifestement rendues publiques, intérêt public en santé, etc.).
- Une donnée **qui permet de déduire** une information sensible est elle-même sensible (CJUE C-184/20, C-252/21). C'est déterminant pour les LLM qui classent, résument ou profilent.
- Les données relatives aux **condamnations et infractions** (art. 10) ne peuvent être traitées que sous le contrôle de l'autorité publique ou dans les cas prévus par la loi (en France : loi I&L art. 46).
- Le **NIR** (numéro de sécurité sociale) n'est pas une donnée « sensible » au sens de l'art. 9, mais la France l'encadre strictement : son usage n'est permis que dans les cas listés par le décret cadre n° 2019-341.
- **Formation professionnelle** : le décret autorise le NIR pour des finalités précises (CPF, contrats d'apprentissage et de professionnalisation, paie). Les **OPCO** peuvent le collecter ; un **organisme de formation** seulement pour le partage d'informations du système d'information du CPF ; les **CFA** ne sont pas cités. Jamais dans un formulaire de contact ou de pré-inscription.
- **Santé** : l'hébergement de données de santé pour le compte d'un tiers impose en France un hébergeur certifié **HDS** (CSP art. L.1111-8).
- Le traitement de données sensibles à grande échelle déclenche en principe une **AIPD** (art. 35.3.b).

## Ce que disent les textes
- `TEXTE` **Art. 9.1** : interdiction de traiter les catégories citées ci-dessus.
- `TEXTE` **Art. 9.2** : l'interdiction est levée notamment en cas de : a) consentement **explicite** (sauf si le droit l'interdit) ; b) obligations en droit du travail et de la protection sociale ; c) intérêts vitaux ; d) fondation ou association à but non lucratif, pour ses membres ; e) données **manifestement rendues publiques** par la personne ; f) défense d'un droit en justice ; g) intérêt public important ; h) médecine préventive ou du travail, diagnostic, prise en charge sanitaire ou sociale ; i) santé publique ; j) archives, recherche, statistique.
- `TEXTE` **Art. 9.4** : les États membres peuvent ajouter des conditions pour les données génétiques, biométriques ou de santé.
- `TEXTE` **Art. 4.14** : donnée biométrique = donnée issue d'un traitement technique spécifique, relative aux caractéristiques physiques, physiologiques ou comportementales, permettant ou confirmant l'identification unique (image faciale, empreinte digitale). **Cons. 51** : une photographie n'est une donnée biométrique que si elle est traitée par un moyen technique spécifique d'identification.
- `TEXTE` **Art. 4.15** : données de santé = données relatives à la santé physique ou mentale, y compris la prestation de soins, qui révèlent des informations sur l'état de santé.
- `TEXTE` **Art. 10** : les données sur les condamnations pénales et les infractions ne peuvent être traitées que sous le contrôle de l'autorité publique, ou si le droit de l'Union ou d'un État membre le prévoit avec des garanties appropriées.
- `TEXTE` **Loi I&L art. 46** : liste limitative des personnes autorisées à traiter ces données (juridictions, auxiliaires de justice, victimes pour la défense de leurs droits, etc.).
- `TEXTE` **Loi I&L art. 30** (ancien art. 22 avant la renumérotation de 2019) : le traitement du NIR est autorisé par décret en Conseil d'État pris après avis de la CNIL. C'est l'objet du décret cadre n° 2019-341, qui liste par secteur les responsables et les finalités autorisés (protection sociale, santé, travail, fiscalité, etc.).

### NIR et formation professionnelle (décret 2019-341, art. 2, C)

Lecture de la version consolidée sur Légifrance (consultée le 2026-12-05 ; dernière modification de l'art. 2 signalée : décret n° 2025-1366 du 26 décembre 2025). La partie C couvre « l'insertion, le travail et l'emploi du secteur privé et du secteur public ».
- `TEXTE` **Décret n° 2025-1366 du 26 décembre 2025** (JO du 28 décembre 2025, en vigueur le 1er janvier 2026) : il crée le « registre national des cancers ». Son art. 2 ajoute seulement deux points, **13° et 14°, au B (santé)** de l'art. 2, pour l'appariement des données des registres national et locaux des cancers. Il **ne modifie ni le C 12° ni le C 25°** et ne touche pas la formation professionnelle. Légifrance n'a été lu que par extraits : le texte exact des 12° et 25° reste **à recopier**.
- `TEXTE` **C, 1°** : les **employeurs** (et leurs tiers déclarants) pour les déclarations sociales et la paie. L'employeur d'un **apprenti** ou d'un salarié en formation traite donc son NIR à ce titre, comme pour tout salarié.
- `TEXTE` **C, 12° (compte personnel de formation)** : finalités = mise en œuvre du CPF, connexion à son système d'information et partage d'informations prévu à l'**art. L.6353-10** du Code du travail. Responsables cités, notamment : services de l'État chargés de la formation professionnelle, ministères et organismes **certificateurs**, **Caisse des dépôts**, **France compétences**, « les **organismes de formation** » (pour le partage d'informations de l'art. L.6353-10 et l'alimentation du passeport de prévention, art. L.4141-5), organismes paritaires agréés de l'**art. L.6332-1** (c'est-à-dire les **OPCO** : « Les organismes paritaires agréés sont dénommés "opérateurs de compétences" »), régions, opérateurs du conseil en évolution professionnelle, **France Travail**, Cap emploi, missions locales, employeurs publics, CNFPT.
- `TEXTE` **C, 25° (alternance)** : gestion, contrôle et prise en charge financière des **contrats d'apprentissage et de professionnalisation**. Responsables cités : services de l'État chargés de la formation professionnelle, **OPCO** (art. L.6332-1), CNFPT. Les **centres de formation d'apprentis ne sont pas cités**, ni au 25° ni ailleurs dans l'art. 2 (selon notre lecture de la version consolidée).
- `TEXTE` **Art. L.6353-10 C. trav.** : les organismes de formation informent les financeurs du début, des interruptions et de la fin des formations, via le système d'information du CPF. L'article ne mentionne pas le NIR lui-même : c'est le décret cadre qui autorise son usage pour ce partage.

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **CJUE C-184/20 OT (1er août 2022)** : des données qui permettent de **déduire indirectement** une information sensible (le nom du conjoint ou du partenaire révélant l'orientation sexuelle) relèvent de l'art. 9.
- `DOCTRINE` **CJUE C-252/21 Meta (4 juil. 2023)** : collecter des données de navigation sur des sites ou applications qui révèlent une information sensible (site de rencontre, parti politique, application de santé) est un traitement de données sensibles, **même si l'information n'est pas exacte et même si le responsable n'a pas l'intention de l'exploiter**. Visiter un site ou cliquer sur un bouton ne revient pas à rendre **manifestement publiques** ses données.
- `DOCTRINE` **CJUE C-21/23 Lindenapotheke (4 oct. 2024)** : les informations saisies lors de la commande en ligne de médicaments réservés aux pharmacies (même sans ordonnance) sont des données de santé.
- `DOCTRINE` **CJUE C-446/21 Schrems c. Meta (4 oct. 2024)** : une personne qui évoque publiquement son orientation sexuelle la rend « manifestement publique ». Cela n'autorise pas pour autant le traitement d'autres données sensibles la concernant, collectées ailleurs, à des fins publicitaires.
- `DOCTRINE` **CNIL, biométrie** : sur le lieu de travail, règlement type de 2019, avec une préférence pour les dispositifs où le gabarit reste sous le contrôle de la personne (badge, téléphone). Un dispositif biométrique doit être justifié par une nécessité de sécurité renforcée, pas par la simple commodité.
- `DOCTRINE` **CNIL, NIR** : tout usage hors des cas du décret cadre (ou d'un autre texte) est interdit. Le NIR est une donnée « hautement personnelle », ce qui compte parmi les critères d'AIPD. Aucune publication CNIL spécifique aux organismes de formation ou aux CFA n'a été trouvée au 2026-12-05.
- `DOCTRINE` **Notice officielle du contrat d'apprentissage** (ministère du Travail, notice 51649#09) : « Les OPCO et les services de l'Etat chargés de la formation professionnelle sont habilités à collecter le NIR » ; il est transmis en 13 chiffres, **sans la clé**. La notice rappelle que ces traitements sont encadrés par le décret 2019-341 modifié.
- `TEXTE` (contractuel) **Mon Compte Formation** : l'organisme de formation référencé s'engage à ne pas demander au titulaire du compte, ni laisser ses sous-traitants lui demander, **son numéro de sécurité sociale**, ses identifiants Mon Compte Formation ou FranceConnect+, ni la validation d'une connexion FranceConnect+ (CP organismes de formation V16, oct. 2026, art. 3.3.1).

## Interprétation et zones grises
- `INTERPRÉTATION` **Classification par LLM** : demander à un modèle de détecter un « risque de burn-out » dans des e-mails RH, l'« état de santé » d'un client à partir de tickets de support, ou l'« appartenance syndicale » à partir de messages Slack crée des données sensibles par **inférence**. Il faut alors une exception de l'art. 9.2, sinon c'est interdit, et une AIPD.
- `INTERPRÉTATION` **CV et lettres de motivation** : ils contiennent souvent photo, nationalité, handicap (RQTH), religion implicite. Les envoyer à un LLM pour tri n'est pas en soi interdit, mais il faut minimiser (retirer les champs sensibles avant l'appel) et interdire au modèle d'en tenir compte.
- `ZONE GRISE` **Photos de profil et reconnaissance faciale** : une photo est une donnée ordinaire tant qu'elle ne passe pas par un traitement technique d'identification. Utiliser un modèle de vision qui compare des visages fait basculer en biométrie (art. 9). Décrire une image (« une personne souriante ») reste ordinaire, mais déduire l'origine ou la religion la rend sensible.
- `ZONE GRISE` **Données sensibles « résiduelles » dans un corpus d'entraînement** : aucune exception spécifique n'existe dans le droit en vigueur. **Réforme en cours, non adoptée au 2026-12-05** : le « Digital Omnibus » (COM(2025) 837) prévoit une dérogation pour les données sensibles résiduelles dans le développement et l'exploitation de l'IA, ainsi qu'une exception pour la vérification biométrique sous le seul contrôle de la personne. Le mandat du Conseil (21 oct. 2026) restreint ces exceptions : données résiduelles incidentes dont l'effacement est techniquement impossible ou disproportionné, vérification biométrique « un pour un » seulement. Le Parlement n'a pas encore arrêté sa position.
- `INTERPRÉTATION` **Qui peut collecter le NIR en formation** : l'**OPCO**, oui (C 12° et 25°) ; en pratique, les OPCO l'exigent pour les demandes de prise en charge (OPCO EP : obligatoire depuis le 17 février 2022) et le transmettent à la plateforme publique AGORA (selon OPCO Mobilités, conservation de 3 ans maximum dans AGORA). L'**organisme de formation**, seulement pour le partage d'informations du système d'information du CPF (et le passeport de prévention) : pas pour sa gestion commerciale, son CRM ou son LMS. Pour une inscription via **Mon Compte Formation / EDOF**, il n'a pas à le demander, et les conditions de la Caisse des dépôts le lui interdisent. L'**employeur**, au titre de la paie (C 1°) ; il renseigne aussi le NIR de l'apprenti dans le Cerfa transmis à l'OPCO, l'OPCO étant l'organisme habilité à le collecter selon la notice.
- `ZONE GRISE` **CFA qui remplit ou transmet le Cerfa pour l'employeur** : le CFA n'est pas cité dans le décret. Lecture 1 : il agit pour le compte de l'employeur (ou de l'OPCO) et peut manipuler le NIR **uniquement** dans ce flux, comme sous-traitant, sans le conserver pour ses propres besoins. Lecture 2 : sans mention dans le décret, il ne devrait pas le collecter du tout, l'employeur saisissant lui-même le NIR. Dans les deux cas, le NIR ne doit pas être enregistré dans le dossier scolaire ni dans l'outil de gestion du CFA. **À vérifier** avec l'OPCO et le DPO.
- **AI Act** : certaines pratiques biométriques sont **interdites** depuis le 2 février 2025 (catégorisation biométrique déduisant les opinions politiques, la religion ou l'orientation sexuelle ; reconnaissance des émotions au travail et à l'école). Voir les fiches AI Act.

## Concrètement pour un dev / une automatisation
- **Avant l'appel LLM** : un nœud Code (n8n) ou un module de texte (Make) qui supprime ou masque les champs sensibles (`health`, `handicap`, `religion`, `photo_url`, `nir`, `numero_secu`) et les motifs connus. Un NIR, par exemple, correspond à la regex `\b[12]\s?\d{2}\s?\d{2}\s?(\d{2}|2A|2B)\s?\d{3}\s?\d{3}\s?\d{2}\b`.
- **Prompt système** : interdire les inférences sensibles (« ne déduis jamais la santé, la religion, l'origine ou l'orientation sexuelle »). Ce n'est **pas suffisant seul**, il faut aussi minimiser en amont.
- **Santé** : un cabinet médical qui automatise ses rappels de rendez-vous traite des données de santé (le motif de consultation, voire la spécialité, révèle l'état de santé). Il faut des outils hébergés chez un **hébergeur HDS** si les données sont hébergées pour le compte du cabinet, un DPA, un chiffrement et une AIPD si c'est à grande échelle.
- **NIR** : ne jamais le collecter dans un formulaire générique, un CRM ou un tableur. Hors paie et déclarations sociales (cas prévus par le décret cadre), c'est presque toujours interdit.
- **NIR dans un organisme de formation ou un CFA** :
  - **Formulaire de contact, de pré-inscription ou de candidature : pas de champ NIR.** Aucune finalité autorisée n'existe à ce stade.
  - Le demander **au seul moment** où une finalité autorisée l'exige (transmission prévue au système d'information du CPF, dossier de prise en charge OPCO, Cerfa transmis par l'employeur), et **uniquement** dans l'outil qui fait cette transmission.
  - Stockage restreint : champ chiffré, accès réservé à 1 ou 2 personnes habilitées, exclu des exports, des e-mails, des journaux d'exécution n8n ou Make, des Google Sheets et de tout appel à un LLM ; suppression dès que la finalité est atteinte (voir fiche `conservation`).
  - Format attendu dans le Cerfa d'apprentissage : 13 chiffres sans la clé (la regex ci-dessus vise le format complet à 15 chiffres ; prévoir aussi la variante à 13 chiffres pour la détection).
- **Condamnations** : un workflow de « vérification de casier » ou d'agrégation de décisions de justice nominatives par un acteur privé non autorisé est **non conforme** (art. 10, loi I&L art. 46).
- **Non conforme** : une extension de prospection qui tague les leads selon leur « religion probable » d'après le prénom.

## Signaux d'alerte à repérer dans un audit
- Champs de formulaire ou colonnes : `sante`, `maladie`, `handicap`, `rqth`, `allergies`, `grossesse`, `religion`, `ethnie`, `origine`, `nationalite` (selon le contexte), `syndicat`, `orientation`, `casier`, `condamnation`, `nir`, `secu`, `numero_securite_sociale`.
- Prompt LLM contenant « déduis », « estime », « détecte » appliqué à la santé, l'humeur, la religion, l'origine ou l'orientation.
- Dossier médical, ordonnance ou compte rendu envoyé à une API LLM grand public ou stocké dans Google Sheets, Airtable ou Notion sans certification HDS.
- Nœuds de vision ou de reconnaissance faciale (`aws rekognition`, `face`, `faceapi`, `compareFaces`) ou un modèle d'embedding de visages.
- Pixels publicitaires sur des pages de santé, de mutuelle, de site de rencontre, d'association religieuse ou de parti (C-252/21).
- Brief : « scorer les salariés à risque d'absentéisme », « identifier les personnes fragiles », « vérifier le casier des candidats ».
- Une ligne de registre où la colonne « données sensibles » vaut « non » alors que l'activité est médicale, sociale ou RH.
- Organisme de formation ou CFA : champ « n° de sécurité sociale » dans un formulaire de contact, de pré-inscription ou de candidature ; NIR dans le CRM, le LMS ou un export Excel des stagiaires ; Cerfa d'apprentissage (PDF avec NIR) stocké dans un Drive partagé ou envoyé par e-mail ; démarcheur ou script de vente qui demande le numéro de sécurité sociale pour « vérifier les droits CPF ».

## Questions à poser pour trancher
1. Une donnée traitée, ou **déductible** par le traitement (y compris par le LLM), relève-t-elle de l'art. 9.1 ou de l'art. 10 ?
2. Quelle exception de l'art. 9.2 s'applique, et quelle base de l'art. 6 l'accompagne ?
3. Si c'est le consentement : est-il **explicite** et vraiment libre (pas dans un cadre RH) ?
4. Les données de santé sont-elles hébergées pour le compte d'un tiers ? Si oui, l'hébergeur est-il certifié HDS ?
5. Le NIR est-il utilisé ? L'usage figure-t-il dans le décret cadre ? En formation : qui le collecte (employeur, OPCO, organisme de formation, CFA), pour quelle finalité du décret (C 1°, 12° ou 25°), à quel moment, et où est-il stocké ?
6. Le traitement est-il à grande échelle ou concerne-t-il des personnes vulnérables ? Si oui, une AIPD a-t-elle été faite ?
7. Peut-on retirer ces données avant l'envoi à un outil tiers ?

## Sources
- RGPD, art. 4, 9, 10, cons. 51 à 56 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- Loi I&L (art. 6, 30, 46) : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000886460
- Décret cadre NIR n° 2019-341 du 19 avril 2019 (JO du 21 avril 2019), version consolidée (art. 2, C, 1°, 12°, 25°) : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000038396526 ; version initiale de l'art. 2 : https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000038396571 ; FAQ CNIL : https://www.cnil.fr/fr/numero-dinscription-des-personnes-dans-le-secteur-social-le-decret-cadre-nir-en-questions
- Décret cadre NIR, art. 2 consolidé (en vigueur depuis le 1er janvier 2026) : https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000053219075 ; décret n° 2025-1366 du 26 décembre 2025 (B 13° et 14°) : https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053177576
- CNIL, décret cadre NIR : https://www.cnil.fr/fr/tout-savoir-sur-le-decret-cadre-nir-dans-le-champ-de-la-protection-sociale
- CNIL, données sensibles : https://www.cnil.fr/fr/definition/donnee-sensible ; biométrie : https://www.cnil.fr/fr/biometrie
- CJUE C-184/20, C-252/21, C-21/23, C-446/21 : https://curia.europa.eu
- Digital Omnibus (état au 20/11/2026) : https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package
- Code du travail, L.6332-1 (OPCO) : https://code.travail.gouv.fr/code-du-travail/l6332-1 ; L.6353-10 : https://code.travail.gouv.fr/code-du-travail/l6353-10
- Notice du contrat d'apprentissage 51649#09 (NIR, habilitation des OPCO) : https://www.formulaires.service-public.gouv.fr/cerfas/10103/notice/51649
- Mon Compte Formation, CP organismes de formation V16, art. 3.3.1 : https://of.moncompteformation.gouv.fr/espace-public/sites/of/files/2026-10/Conditions-particulieres-of_V16.pdf
- OPCO EP (NIR obligatoire pour la prise en charge) : https://www.opcoep.fr/actualites/rappel-le-numero-de-securite-sociale-obligatoire-pour-toute-demande-de-prise-en-charge ; OPCO Mobilités (AGORA) : https://www.opcomobilites.fr/la-collecte-du-nir/

---

# Droits des personnes

## L'essentiel
- Huit droits : **accès** (15), **rectification** (16), **effacement** (17), **limitation** (18), **notification aux destinataires** (19), **portabilité** (20), **opposition** (21), et droit de ne pas faire l'objet d'une **décision entièrement automatisée** (22). En France s'y ajoutent les **directives post-mortem** (loi I&L art. 85).
- **Délai : un mois** à compter de la réception, prolongeable de **deux mois** si la demande est complexe ou si elles sont nombreuses. La prolongation doit être annoncée avec ses motifs dans le premier mois (art. 12.3).
- La réponse est **gratuite**, sauf demande manifestement infondée ou excessive (art. 12.5). La première copie est gratuite quel que soit le motif de la demande (CJUE C-307/22).
- Il faut **répondre dans tous les cas**, même pour refuser ou dire qu'on ne détient rien, en indiquant les voies de recours (art. 12.4). L'absence de réponse est le motif de sanction le plus fréquent.
- L'art. 19 impose de répercuter une rectification, un effacement ou une limitation à **chaque destinataire**. Pour une automatisation, cela veut dire une **suppression en cascade dans tous les outils**.
- Les **sous-traitants** (agence, éditeurs SaaS) doivent aider le responsable à répondre (art. 28.3.e).
- L'opposition à la **prospection** est **absolue** et sans motif à fournir (art. 21.2-3).

## Ce que disent les textes
- `TEXTE` **Art. 12.2** : le responsable facilite l'exercice des droits. **Art. 12.6** : en cas de doute raisonnable sur l'identité, il peut demander des informations complémentaires. **Art. 11.2** : s'il ne peut pas identifier la personne, il l'en informe, et la personne peut fournir des informations complémentaires.
- `TEXTE` **Art. 15** : confirmation du traitement, accès aux données et copie, plus : finalités, catégories, destinataires, durée, droits, source, existence d'une décision automatisée avec des informations utiles sur la logique (15.1.h), garanties en cas de transfert. **15.4** : la copie ne doit pas porter atteinte aux droits d'autrui.
- `TEXTE` **Art. 16** : rectification sans délai ; données incomplètes complétées.
- `TEXTE` **Art. 17.1** : effacement lorsque les données ne sont plus nécessaires, que le consentement est retiré, en cas d'opposition fondée, de traitement illicite, d'obligation légale, ou de données collectées auprès d'un enfant (art. 8). **17.2** : si les données ont été rendues publiques, il faut prendre des mesures raisonnables pour informer les autres responsables. **17.3** : exceptions (liberté d'expression, obligation légale, droits en justice, archives et recherche...).
- `TEXTE` **Art. 18** : limitation (gel) pendant une contestation d'exactitude ou une opposition, ou si la personne préfère la limitation à l'effacement.
- `TEXTE` **Art. 19** : le responsable notifie à **chaque destinataire** les rectifications, effacements et limitations, sauf impossibilité ou effort disproportionné. Il fournit à la personne la liste des destinataires si elle le demande.
- `TEXTE` **Art. 20** : portabilité dans un format structuré, couramment utilisé et lisible par machine. Ce droit ne vaut que pour les données **fournies** par la personne, traitées sur la base du **consentement ou du contrat**, par des **procédés automatisés**.
- `TEXTE` **Art. 21.1** : opposition « pour des raisons tenant à sa situation particulière » aux traitements fondés sur 6.1.e ou f, sauf motifs impérieux. **21.2-3** : opposition à la prospection, y compris au profilage lié, sans condition.

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **CJUE C-154/21 (12 janv. 2023)** : la personne a droit à l'**identité précise des destinataires**, et pas seulement à leurs catégories, sauf impossibilité ou demande manifestement infondée ou excessive.
- `DOCTRINE` **CJUE C-487/21 (4 mai 2023)** : la « copie » est une reproduction fidèle et intelligible des données. Elle peut inclure des extraits de documents, voire des documents entiers, si c'est indispensable pour comprendre les données ou exercer ses droits.
- `DOCTRINE` **CJUE C-307/22 (26 oct. 2023)** : la première copie est gratuite, même si la demande poursuit un autre but (par exemple un litige médical).
- `DOCTRINE` **CJUE C-203/22 Dun & Bradstreet (27 fév. 2025)** : en cas de décision automatisée, la personne a droit à une explication de la **procédure et des principes effectivement appliqués**. Le secret des affaires ne justifie pas un refus pur et simple : les éléments protégés sont communiqués à l'autorité ou au juge, qui met en balance (voir fiche `decision-automatisee-profilage`).
- `DOCTRINE` **EDPB LD 01/2022** : on ne peut pas exiger de formulaire spécifique ni de motif. Une demande adressée par un canal inhabituel (réseaux sociaux, adresse d'un salarié) reste valable si ce canal est raisonnablement exploitable. La vérification d'identité doit être proportionnée : pas de copie de pièce d'identité systématique.
- `DOCTRINE` **CNIL, sanction EXTIA (21 juil. 2026, 300 000 €)** : plus des trois quarts des 265 demandes d'effacement reçues en 2024 n'avaient pas été traitées ou l'avaient été de façon insatisfaisante, et 166 demandeurs n'avaient pas été informés des suites données. La CNIL a jugé qu'une suppression automatique **ne dispense pas** d'informer la personne. Cette décision s'inscrit dans l'action coordonnée de l'EDPB de 2025 sur le droit à l'effacement.
- `DOCTRINE` **CNIL, procédure simplifiée 2026** : de nombreuses amendes visent l'absence de réponse aux demandes d'accès et d'effacement, et l'absence de réponse à la CNIL elle-même.

## Interprétation et zones grises
- `INTERPRÉTATION` **Logs d'exécution, historiques de prompts, embeddings** : ce sont des données personnelles s'ils contiennent ou permettent de retrouver la personne. Ils entrent dans le périmètre de l'accès et de l'effacement.
- `ZONE GRISE` **Effacement dans un modèle d'IA entraîné ou affiné** : supprimer du jeu d'entraînement est faisable, « désapprendre » le modèle l'est rarement. La CNIL et l'EDPB demandent des mesures proportionnées : filtres de sortie, réentraînement périodique, documentation. La question n'est pas tranchée.
- `ZONE GRISE` **Sauvegardes** : les autorités admettent généralement de ne pas restaurer puis purger immédiatement chaque sauvegarde, à condition que la donnée ne soit pas réutilisée et que la sauvegarde expire selon un cycle documenté.
- **Réforme en cours, non adoptée au 2026-12-05** : le « Digital Omnibus » (COM(2025) 837) permettrait de refuser ou de facturer les demandes d'accès utilisées de manière **abusive** à d'autres fins que la protection des données. Le mandat du Conseil (21 oct. 2026) exige que le responsable démontre l'intention abusive. Le Parlement n'a pas encore adopté sa position.

## Concrètement pour un dev / une automatisation
- **Cartographie** : listez, pour chaque workflow, tous les outils qui reçoivent la donnée (CRM, e-mailing, tableur, base vectorielle, outil de support, logs n8n ou Make, stockage de fichiers, fournisseur LLM si rétention). C'est la base de l'art. 19.
- **Workflow « DSAR »** (n8n ou Make) : formulaire ou boîte dédiée → ticket horodaté (date limite = réception + 1 mois) → recherche par e-mail ou identifiant dans chaque outil via API → export JSON ou CSV (accès, portabilité) ou suppression → **journal de preuve** (outil, date, résultat) → réponse à la personne.
- **Suppression en cascade** : un sous-workflow `delete_person(email)` appelé par l'effacement, par le retrait du consentement et par l'opposition à la prospection. Il comprend un nœud par outil (`HubSpot: delete contact`, `Brevo: delete contact` ou blocklist, `Airtable: delete record`, `Pinecone/Qdrant: delete by metadata filter`, Google Drive...) et une sortie d'erreur qui alerte en cas d'échec.
- **Opposition à la prospection** : il est légitime de conserver un identifiant minimal (e-mail haché) dans une **liste de suppression**, pour ne plus jamais recontacter la personne.
- **n8n** : purger l'historique d'exécutions (variables `EXECUTIONS_DATA_PRUNE`, `EXECUTIONS_DATA_MAX_AGE`), sinon les payloads restent consultables. **Make** : vérifier la rétention de l'historique des scénarios et l'option de confidentialité des données d'exécution.
- **Identité** : vérifier par l'adresse e-mail connue (lien de confirmation) plutôt que par une pièce d'identité.
- **Non conforme** : supprimer le contact dans le CRM et le laisser dans l'outil d'e-mailing, dans Google Sheets et dans l'index RAG.

## Signaux d'alerte à repérer dans un audit
- Politique de confidentialité sans adresse ou formulaire de contact pour exercer ses droits, ou qui impose l'envoi d'une pièce d'identité ou un courrier postal.
- Lien de désinscription absent, cassé, ou qui demande de se connecter.
- Workflow JSON : aucun workflow de suppression ; données copiées dans plusieurs outils (CRM + Sheets + vector store) sans identifiant commun permettant de les retrouver.
- Nœuds de vector store (`vectorStorePinecone`, `vectorStoreQdrant`, `vectorStoreSupabase`, `vectorStorePGVector`) insérant des documents sans métadonnée `person_id` ou `email` : la suppression ciblée devient impossible.
- Rétention des exécutions illimitée ; `saveDataSuccessExecution: "all"` sur des workflows à données personnelles sans purge.
- Brief : « on ne peut pas supprimer, c'est dans le modèle », « on répond aux demandes quand on a le temps ».
- Base « prospects » sans liste de suppression : réimporter un fichier recontacte les opposants.

## Questions à poser pour trancher
1. Qui reçoit les demandes, par quel canal, et comment le délai d'un mois est-il suivi ?
2. Dans quels outils, logs et sauvegardes la donnée se trouve-t-elle ? Existe-t-il un identifiant commun ?
3. La suppression est-elle automatisée et prouvée (journal) ?
4. Les sous-traitants ont-ils une obligation contractuelle d'assistance (art. 28.3.e) et une API de suppression ?
5. Une obligation légale de conservation (comptabilité, social) justifie-t-elle de conserver certaines données, en archivage intermédiaire ?
6. Une décision automatisée est-elle prise ? Si oui, quelle explication peut-on fournir ?

## Sources
- RGPD, art. 11, 12, 15 à 22 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- CNIL, droits : https://www.cnil.fr/fr/les-droits-pour-maitriser-vos-donnees-personnelles ; répondre à une demande d'accès : https://www.cnil.fr/fr/professionnels-comment-repondre-une-demande-de-droit-dacces ; opposition : https://www.cnil.fr/fr/le-droit-dopposition
- EDPB, LD 01/2022 : https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-012022-data-subject-rights-right-access_en
- CJUE C-154/21, C-487/21, C-307/22, C-203/22 : https://curia.europa.eu
- CNIL, sanction EXTIA : https://www.cnil.fr/fr/sanction-non-respect-droits-personnes-extia
- Digital Omnibus (état au 20/11/2026) : https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package

---

# Enrichissement de contacts B2B (Kaspr, Dropcontact, Lusha, Apollo, Hunter, Breeze Intelligence, scraping)

## L'essentiel

- Enrichir un contact (trouver son e-mail, son téléphone, son poste) est un **traitement de données personnelles**. Même une adresse professionnelle nominative (`prenom.nom@entreprise.fr`) est une donnée personnelle.
- **Deux traitements à distinguer** :
  - celui de l'**éditeur** qui constitue et vend une base de contacts (Kaspr avant 2026, Lusha, Apollo, Hunter) : il en est **responsable de traitement** ;
  - celui du **client** qui intègre les contacts dans son CRM pour prospecter : il est **responsable** de son propre traitement.
  - Un outil qui enrichit « à la volée » sans base (Dropcontact se présente ainsi) peut être **sous-traitant**. C'est une affirmation de l'éditeur, à vérifier dans son DPA.
- **Base légale** : en pratique l'**intérêt légitime** (art. 6.1.f), avec un test en 3 étapes documenté. Le point faible est la **mise en balance** : la personne pouvait-elle raisonnablement s'attendre à ce que ses coordonnées soient collectées et revendues ?
- **Information art. 14** : la personne n'a rien fourni elle-même. Il faut l'informer **au plus tard au premier contact**, et au plus tard **un mois** après l'obtention des données, avec la **source**. L'exception « effort disproportionné » (art. 14.5.b) est très difficile à invoquer pour un usage commercial.
- **Prospection qui suit** : e-mail B2B possible sans consentement si le message concerne la profession (CNIL). E-mail ou SMS B2C : consentement. Téléphone vers un consommateur : **opt-in obligatoire depuis le 11 août 2026** (loi n° 2025-594 du 30 juin 2025), Bloctel ne suffit plus. Voir [prospection-commerciale](prospection-commerciale.md).
- **Sanctions** : KASPR, **240 000 €** (CNIL, SAN-2024-020, 5 décembre 2024). Lusha, **2 M€** et interdiction de traiter les données des personnes situées en Italie (Garante, 14 juillet 2026, contestée en justice et retirée du site du Garante). Les **acheteurs** aussi : 1 500 € contre une entreprise qui avait acheté des contacts Apollo (Garante, 14 mai 2026, selon une source secondaire).
- **Transferts** : Apollo héberge aux **États-Unis** (DPF revendiqué). Lusha traite en **Israël** pour son offre Europe (pays adéquat). HubSpot est **responsable distinct** pour ses produits d'enrichissement.
- **Scraping LinkedIn** (Phantombuster, extensions, scrapers maison) : risque élevé. Une donnée publique n'est pas libre de droits, et les paramètres de visibilité choisis par la personne comptent.

## Ce que disent les textes

- `TEXTE` RGPD art. 4.7 et 4.8 : le **responsable** détermine les finalités et les moyens. Le **sous-traitant** traite pour le compte du responsable. Un prestataire qui réutilise les données pour son propre compte (alimenter sa base, la revendre) agit comme responsable pour ce traitement.
- `TEXTE` RGPD art. 6.1.f : le traitement est licite s'il est nécessaire aux intérêts légitimes du responsable ou d'un tiers, sauf si prévalent les intérêts ou les droits de la personne.
- `TEXTE` RGPD cons. 47 : l'intérêt légitime s'apprécie au regard des **attentes raisonnables** des personnes. La prospection peut constituer un intérêt légitime.
- `TEXTE` RGPD art. 14 ([texte intégral](../rgpd/articles/art-014.md)), si les données ne viennent pas de la personne :
  - 14.1 et 14.2 : identité du responsable, finalités, base légale, **catégories de données**, destinataires, transferts, durée, intérêt légitime poursuivi, droits, réclamation CNIL, **source des données** (et si elle est publique) ;
  - 14.3.a : dans un délai raisonnable, **au plus tard un mois** après l'obtention ;
  - 14.3.b : si les données servent à communiquer avec la personne, **au plus tard lors de la première communication** ;
  - 14.3.c : si elles sont communiquées à un autre destinataire, au plus tard lors de cette première communication ;
  - 14.5.b : exception si l'information est impossible ou exige des **efforts disproportionnés**, « en particulier » pour l'archivage, la recherche ou la statistique. Même dans ce cas, des **mesures appropriées** restent dues, dont la publication de l'information.
- `TEXTE` RGPD art. 21.2 et 21.3 : droit d'opposition **absolu** à la prospection. Art. 21.4 : il est porté à l'attention de la personne au plus tard lors de la première communication, séparément de toute autre information.
- `TEXTE` RGPD art. 15.1.g : en cas de demande d'accès, la personne a droit à **toute information disponible sur la source** des données.
- `TEXTE` RGPD art. 3.2.b : le RGPD s'applique à un responsable **hors UE** qui **suit le comportement** de personnes se trouvant dans l'UE.
- `TEXTE` RGPD art. 45 : un transfert vers un pays reconnu adéquat par la Commission ne nécessite pas d'autorisation spécifique. Israël l'est (décision 2011/61/UE du 31 janvier 2011).
- `TEXTE` CPCE art. L.34-5 et Code de la consommation art. L.223-1 : règles par canal (e-mail, SMS, téléphone). Détail dans [prospection-commerciale](prospection-commerciale.md).

## Doctrine (CNIL, EDPB, CJUE)

**Sanction KASPR (CNIL)**

- `DOCTRINE` **Délibération SAN-2024-020 du 5 décembre 2024**, [Légifrance](https://www.legifrance.gouv.fr/cnil/id/CNILTEXT000050791828), [communiqué CNIL](https://www.cnil.fr/fr/aspiration-de-donnees-sanction-de-240-000-euros-lencontre-de-la-societe-kaspr) :
  - **240 000 €** d'amende, en coopération avec les autres autorités européennes ;
  - extension Chrome qui affichait les coordonnées professionnelles des personnes dont on consultait le profil LinkedIn ; base d'environ **160 millions** de contacts, alimentée par LinkedIn et d'autres sites ;
  - **art. 6** : collecte de coordonnées que les membres avaient limitées à leurs relations de 1er et 2e niveaux. Cela dépasse leurs attentes raisonnables ;
  - **art. 5.1.e** : conservation de **5 ans** renouvelée à chaque mise à jour du profil, jugée disproportionnée ;
  - **art. 12 et 14** : information des personnes seulement à partir de 2022, quatre ans après le lancement, par un e-mail **en anglais** ;
  - **art. 15** : réponses aux demandes d'accès limitées à « sources publiquement accessibles », alors que la société connaissait ses sources ;
  - injonction sous 6 mois, avec astreinte de 10 000 € par jour de retard.
- `DOCTRINE` **Clôture de l'injonction** (SAN-2026-004 du 4 mars 2026, [CNIL](https://www.cnil.fr/fr/cloture-de-linjonction-prononcee-lencontre-de-la-societe-kaspr)) : KASPR a **supprimé sa base**, cessé toute collecte sur LinkedIn, supprimé le renouvellement automatique de la conservation et traduit son information dans toutes les langues officielles de l'UE. L'astreinte n'a pas été liquidée. La CNIL ne décrit pas le nouveau modèle de KASPR (voir le tableau ci-dessous).

**Réutilisation de données publiques (CNIL)**

- `DOCTRINE` [Recommandations CNIL aux réutilisateurs de données publiées sur Internet (2024)](https://www.cnil.fr/sites/cnil/files/2024-06/recommandations_reutilisateurs_donnees_publiees_sur_internet.pdf) : une donnée accessible en ligne reste une donnée personnelle. Il faut une base légale, respecter les CGU des plateformes, minimiser et informer. Les clients d'un courtier qui prospectent par e-mail ou SMS doivent aussi respecter les règles de consentement.

**Autres autorités européennes**

- `DOCTRINE` **Garante (Italie), Lusha Systems** :
  - instruction ouverte le **8 avril 2025** après des plaintes pour appels commerciaux non sollicités passés avec des numéros issus de la plateforme ([communiqué](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10120565)) ;
  - le même communiqué indique que le Garante sanctionne depuis janvier 2025 des **agences immobilières** qui utilisaient des numéros fournis par un service analogue. Les **clients** de ces outils sont donc aussi exposés ;
  - **décision n° 542 du 14 juillet 2026** : 2 M€, interdiction de traiter les données des personnes situées en Italie et effacement ;
  - la page de la décision indique qu'elle a été **retirée temporairement** du site à la suite d'une ordonnance conservatoire du **Tribunal de Rome du 8 septembre 2026**, la procédure d'opposition au fond étant pendante ([page Garante](https://www.garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/10275035), consultée le 05/12/2026) ;
  - **suspension** : une seule source secondaire affirme que la décision est « sospeso » ([Bancomail, 29/09/2026](https://www.bancomail.it/blog/lusha-apollo-e-il-garante-chi-compra-dati-risponde-della-filiera/)). Le Garante confirme seulement l'ordonnance et le retrait. Ce que suspend l'ordonnance (amende, interdiction, effacement ou tout) est **à vérifier**. Formulation prudente : « sanction prononcée, retirée du site du Garante, suspendue à titre conservatoire selon une source secondaire, recours au fond pendant » ;
  - selon la presse, qui reproduit le communiqué du 27 juillet 2026 (non vérifié sur le texte, indisponible), le Garante a retenu l'application du RGPD au titre du **suivi du comportement** (art. 3.2.b), car Lusha met à jour les profils dans le temps. Il a aussi écarté l'**intérêt légitime** comme base légale et jugé l'information des personnes peu claire et peu accessible ([Privacy.it](https://privacy.it/2026/07/21/garante-sanziona-lusha/) ; [ANSA](https://www.ansa.it/sito/notizie/topnews/2026/07/27/il-garante-privacy-sanziona-lusha-per-2-milioni-di-euro_439be31a-5cbf-4cc4-ba71-99410f3ff814.html)).
- `DOCTRINE` **Garante (Italie), acheteur de données Apollo** (source secondaire, **à vérifier** sur le site du Garante, doc. web 10263918) : **décision n° 351 du 14 mai 2026**, 1 500 € d'amende, interdiction et effacement contre une entreprise individuelle qui avait acheté 2 500 contacts Apollo pour 224 $. Le Garante y précise ne pas pouvoir établir si Apollo avait collecté les données licitement ([Bancomail, 29/09/2026](https://www.bancomail.it/blog/lusha-apollo-e-il-garante-chi-compra-dati-risponde-della-filiera/)). Enseignement : **l'acheteur répond de la licéité de la base qu'il utilise**, quelle que soit la conformité affichée par le fournisseur.
- `DOCTRINE` **UODO (Pologne), Bisnode** : décision de mars 2019 ([UODO](https://uodo.gov.pl/en/553/1572)), amende de **943 470 PLN** (environ 220 000 €) pour manquement à l'art. 14 (1 à 3). La société n'avait pas informé des millions de personnes dont les données venaient de registres publics d'entrepreneurs. Elle n'avait pas d'adresse e-mail pour la plupart et invoquait le coût d'un envoi postal. Suites contentieuses, selon la presse juridique polonaise ([prawo.pl, 19/10/2023](https://www.prawo.pl/biznes/final-w-sprawie-pierwszej-kary-nalozonej-przez-uodo-nsa-przyznal-racje-urzedowi,523600.html), source secondaire) :
  - le tribunal administratif de Varsovie (**WSA, II SA/Wa 1030/19**) a **partiellement annulé** la décision. Il l'a confirmée pour les entrepreneurs en activité ou en suspension d'activité, et annulée pour ceux qui avaient exercé dans le passé. Il a **annulé l'amende** par voie de conséquence, car son montant dépend du nombre de personnes : l'UODO doit la recalculer. Date du jugement : **à vérifier** ;
  - la Cour suprême administrative (**NSA, III OSK 2538/21**) a **rejeté le pourvoi de la société**. L'exception d'« effort disproportionné » (art. 14.5.b) s'interprète strictement ; selon l'UODO, elle ne se réduit pas à un coût financier ;
  - **le principe est définitif, l'amende ne l'est pas** : ne pas écrire « amende confirmée ». Aucune nouvelle décision de l'UODO fixant le montant n'a été trouvée au 05/12/2026 ;
  - **date de l'arrêt du NSA divergente** : 20 septembre 2023 selon l'UODO. L'article de prawo.pl, publié le jeudi 19 octobre 2023, dit l'arrêt rendu « mercredi », soit vraisemblablement le 18 octobre 2023 (déduction, pas une citation). **À vérifier** sur orzeczenia.nsa.gov.pl.

**Intérêt légitime**

- `DOCTRINE` EDPB, [lignes directrices 1/2024](https://www.edpb.europa.eu/documents/guideline/guidelines-12024-on-processing-of-personal-data-based-on-article-61f-gdpr_en), et CJUE C-252/21 et C-621/22 : test en 3 étapes (intérêt légitime, nécessité, mise en balance), à **documenter**. Un intérêt commercial peut être légitime. Détail dans [bases-legales](bases-legales.md).

## Interprétation et zones grises

**Qui est responsable de quoi ?** (vérifié sur les pages des éditeurs le 05/12/2026)

| Outil | Rôle déclaré par l'éditeur | Hébergement / transferts | Niveau |
|---|---|---|---|
| **Kaspr** | Responsable de sa base (qualification retenue par la CNIL en 2024). Base supprimée et collecte LinkedIn arrêtée en 2026. Selon sa société mère **Cognism**, Kaspr fait partie de Cognism avec une **base indépendante**, alimentée par des registres légaux, des sites d'entreprises, ses propres méthodes et des fournisseurs tiers sous contrat ; il vend **toujours des e-mails et des numéros de téléphone** ([Cognism](https://www.cognism.com/fr/comparaison-cognism-kaspr)). La question n'est donc plus LinkedIn, mais la licéité des nouvelles sources et l'information art. 14. | Groupe britannique : flux vers le **Royaume-Uni** (pays adéquat) probables, **à vérifier** dans le DPA de Kaspr. Date et forme du rachat : non trouvées | `DOCTRINE` (CNIL) ; modèle actuel : déclaration de la société mère, non vérifiée |
| **Dropcontact** | Se dit **sous-traitant**, sans base de contacts, résultats générés « en temps réel ». Publie un DPA (dropcontact.com/data-protection-agreement, non lu). Évoque une **sauvegarde chiffrée « avant traitement »**, **sans durée publiée** (la même page affiche « No data retention »). Données détruites **au plus tard un mois** après la fin du service. Dit avoir été contrôlé par la CNIL en 2019 (procédure close le 6 novembre 2020, sans mesure). | Serveurs européens selon l'éditeur. Sous-traitants ultérieurs divergents : un seul (AWS UE) selon l'[éditeur](https://www.dropcontact.com/help/data-privacy-and-security-overview), quatre (OVH, Scaleway, IONOS, AWS Irlande) selon un [comparateur](https://euro-saas.com/saas/dropcontact/) : **à vérifier** dans le DPA | `INTERPRÉTATION` (affirmations de l'éditeur, non vérifiées auprès de la CNIL) |
| **Lusha** | DPA : **responsable indépendant** pour les données de sa base fournies au client, sous-traitant pour les données du client. Entité : Lusha Systems, Inc. | « Europe Service » traité en **Israël** ; CCT modules 1 et 2 ; le DPA ne mentionne pas le DPF | `INTERPRÉTATION` |
| **Apollo** | ZenLeads, Inc. (Apollo.io). Sources : réseau de contributeurs de données, scan du web à grande échelle, fournisseurs tiers. Intérêt légitime invoqué. ZenLeads Inc. est inscrite comme **data broker** au [registre de l'Attorney General de Californie](https://oag.ca.gov/data-broker/registration/186881). | Hébergement **États-Unis** ; DPF revendiqué pour **ZenLeads, Inc., ZenLeads Holdings LLC et Varsovia Holdings LLC** ([politique de confidentialité](https://www.apollo.io/privacy-policy)), **à vérifier** sur la liste officielle | `INTERPRÉTATION` |
| **Hunter** | Hunter Web Services, Inc. : **responsable** des profils collectés sur le web ; génère des adresses probables à partir des motifs d'un domaine. Retrait via hunter.io/claim. | Serveurs en **Belgique** ; CCT pour les transferts | `INTERPRÉTATION` |
| **HubSpot Breeze Intelligence** (ex-Clearbit) | DPA HubSpot (« Last Modified: September 16, 2026 ») : pour les **produits d'enrichissement**, et pour le **HubSpot Tracking Code** quand le partage des données d'intention est activé, les parties sont **responsables distincts** (section 10). Pour le reste du service, HubSpot est sous-traitant. Le DPA ne nomme ni « Breeze Intelligence », ni Clearbit ; il renvoie aux « Enrichment Outputs » des Product Specific Terms : rattachement **à vérifier**. Pour ces données, pas de contrat art. 28 sur lequel s'appuyer. | DPF + CCT module 1 | `INTERPRÉTATION` |
| **Phantombuster, scrapers, extensions** | L'outil exécute ; c'est l'utilisateur qui décide de la collecte. | Selon l'outil, à vérifier | `INTERPRÉTATION` : l'utilisateur est en principe **responsable** de la collecte |

- `INTERPRÉTATION` **Le client reste responsable de son traitement**, même avec un éditeur conforme. Il doit : avoir son propre intérêt légitime documenté, informer au premier contact (art. 14.3.b), gérer l'opposition et la durée de conservation dans son CRM. Lorsque l'éditeur est responsable de sa base, il n'y a pas de DPA « classique » pour ces données : c'est une communication entre responsables. Vérifier qu'aucun des deux n'est **responsable conjoint** (art. 26) au sens où ils détermineraient ensemble les finalités.
- `ZONE GRISE` **Dropcontact « sans base »** :
  - lecture 1 : sans base constituée, l'outil applique des algorithmes aux données fournies par le client. Il agit comme sous-traitant, et le client est le seul responsable ;
  - lecture 2 : générer ou vérifier une adresse reste un traitement. Le client doit quand même informer la personne (art. 14), car l'adresse ne vient pas d'elle.

  Dans les deux cas, demander le **DPA**, la durée réelle de la « sauvegarde temporaire » et la liste des sous-traitants.
- `ZONE GRISE` **Adresse devinée par permutation** (Hunter, Dropcontact) : donnée personnelle collectée sans que la personne ait publié son adresse. Admissible en B2B pour certains, si l'information et l'opposition sont immédiates. Fragile pour d'autres, au regard des attentes raisonnables (raisonnement KASPR).
- `INTERPRÉTATION` **Art. 14.5.b (effort disproportionné)** : il ne couvre pas un usage de prospection. L'objet même du traitement est de contacter la personne, donc l'informer au premier contact est toujours possible.
- `INTERPRÉTATION` **Délai** : si les contacts restent en base sans être contactés, le délai d'**un mois** (14.3.a) court quand même. Un fichier enrichi « au cas où » et jamais contacté doit être informé ou supprimé.
- `INTERPRÉTATION` **Données de candidats ou de particuliers** : enrichir des candidats (recrutement), des étudiants, des patients ou des particuliers n'entre pas dans le cadre « B2B en rapport avec la profession ». Les attentes raisonnables sont plus fortes, et le canal B2C exige un consentement pour l'e-mail, le SMS et le téléphone.
- `INTERPRÉTATION` **Téléphone** : depuis le 11 août 2026, un numéro de mobile obtenu par enrichissement ne permet pas d'appeler un **consommateur** sans consentement préalable conforme (Code de la consommation art. L.223-1, décret n° 2026-662). En B2B, l'intérêt légitime reste possible si l'appel concerne la profession. Un entrepreneur individuel appelé sur son mobile personnel pour une offre sans lien avec son activité peut être regardé comme un consommateur.

**Transferts hors UE**

- `INTERPRÉTATION` **Apollo** : données hébergées aux États-Unis. Le transfert est couvert par le DPF **si** l'entité est active sur la [liste officielle](https://www.dataprivacyframework.gov/list), sinon par des CCT. Non vérifié sur la liste officielle le 05/12/2026. Recours Latombe : rejeté par le Tribunal (T-553/23), pourvoi C-703/25 P pendant (voir [transferts-hors-ue](transferts-hors-ue.md)).
- `INTERPRÉTATION` **Lusha** : le DPA indique un traitement en Israël pour l'offre Europe. Israël est adéquat (décision 2011/61/UE), maintenu lors du réexamen de janvier 2024 (COM(2024) 7). Deux réserves :
  - la décision vise les transferts internationaux **automatisés** ou les traitements automatisés ultérieurs en Israël ;
  - la société contractante est américaine (Lusha Systems, Inc.) : vérifier qu'aucune donnée de l'UE n'est accessible depuis les États-Unis (support, sous-traitants).
- `INTERPRÉTATION` **HubSpot** : DPF et CCT dans le DPA. La résidence UE de HubSpot ne couvre pas forcément l'enrichissement (voir la fiche [vendors/hubspot.yaml](../vendors/hubspot.yaml)).

## Concrètement pour un dev / une automatisation

- **Choisir le mode d'enrichissement** :
  - préférer un outil qui traite les données du client sans les reverser dans une base commune, avec un DPA ;
  - désactiver tout partage de vos contacts avec la base de l'éditeur (réseaux de « contributeurs », synchronisation de boîte mail ou d'agenda), si l'option existe. **À vérifier** pour chaque outil.
- **Documenter l'intérêt légitime** (une page) : finalité précise, ciblage par fonction, sources, garanties (information au premier contact, opposition en un clic, durée courte).
- **Filtrer avant d'enrichir** : uniquement des professionnels ciblés par fonction. Pas de candidats, d'élèves, de patients ni de particuliers.
- **Filtrer après enrichissement** :
  - écarter les adresses personnelles (gmail.com, outlook.fr, hotmail.com…) vers un traitement distinct ou les supprimer ;
  - écarter les numéros de mobile pour un appel B2C sans consentement ;
  - comparer à la **liste d'opposition** globale (e-mail haché) avant tout import dans le CRM.
- **Tracer la source** : un champ `source_enrichissement` (outil + date) dans le CRM. Il sert à l'information art. 14 et aux demandes d'accès (art. 15.1.g).
- **Premier message** (e-mail ou début d'appel) : identité, finalité, **source** (« Nous avons obtenu votre adresse professionnelle via [outil] »), intérêt légitime poursuivi, droits, lien d'opposition et lien vers la politique. Texte en **français** pour des personnes en France.
- **Délai** : un job planifié qui supprime ou informe les contacts enrichis non contactés après **30 jours**.
- **Conservation** : prospects inactifs supprimés **3 ans** après le dernier contact émanant d'eux (référence CNIL reprise dans [prospection-commerciale](prospection-commerciale.md)). Pas de prolongation automatique à chaque ré-enrichissement.
- **Historique d'exécution** : les réponses des API d'enrichissement restent dans les logs n8n ou Make. Réduire la rétention (voir [automatisation-bonnes-pratiques](automatisation-bonnes-pratiques.md)).
- **Non conforme** : scraper LinkedIn en masse, puis envoyer une séquence de cold emailing sans mention de la source ni lien d'opposition.

## Signaux d'alerte à repérer dans un audit

- Nœud HTTP Request vers un domaine contenant `dropcontact`, `kaspr`, `lusha`, `apollo.io`, `hunter.io`, `clearbit`, `phantombuster`, `proxycurl`, ou vers `linkedin.com`.
- Nœuds n8n natifs `n8n-nodes-base.dropcontact`, `n8n-nodes-base.hunter`, `n8n-nodes-base.clearbit`, ou modules Make équivalents.
- Enrichissement suivi directement d'un envoi (Gmail, Outlook, lemlist, Brevo…) ou d'un appel, **sans** filtre d'opposition ni filtre B2B / B2C.
- Modèle du premier e-mail sans **source des données** ni lien d'opposition.
- Enrichissement appliqué à des **candidats** (ATS, formulaires de recrutement), des étudiants, des clients particuliers ou des listes d'inscrits.
- Téléphones mobiles enrichis envoyés vers un outil d'appel ou un centre d'appels B2C.
- Scraping LinkedIn (Phantombuster, extension Chrome, scraper maison) pour constituer une base.
- Champ de CRM sans source ni date d'enrichissement ; aucune durée de conservation des prospects.
- Outil hors UE (Apollo) sans mention du transfert dans la politique de confidentialité.
- Clé API d'enrichissement en clair dans un nœud ou un export JSON.

## Questions à poser pour trancher

1. Quel outil, quelle offre, quel contrat : l'éditeur est-il sous-traitant (DPA) ou responsable de sa propre base ?
2. Vos contacts alimentent-ils la base de l'éditeur (réseau de contributeurs, synchronisation de boîte mail) ?
3. Qui sont les personnes enrichies : professionnels ciblés par fonction, ou aussi des candidats, particuliers, mineurs ?
4. D'où viennent les données de l'éditeur ? Respecte-t-il les paramètres de visibilité des plateformes ?
5. L'intérêt légitime est-il documenté (test en 3 étapes) ?
6. Les personnes sont-elles informées au premier contact, et au plus tard dans le mois, avec la source ?
7. Quel canal ensuite : e-mail B2B, SMS, téléphone B2B ou B2C ? Y a-t-il un consentement quand il est requis ?
8. L'opposition est-elle propagée à tous les outils, y compris l'outil d'enrichissement ?
9. Où les données sont-elles hébergées ? Le transfert est-il encadré (adéquation, DPF vérifié, CCT) ?
10. Combien de temps les contacts enrichis sont-ils conservés, dans le CRM et dans les logs d'automatisation ?

## Sources

- RGPD (art. 3, 4, 5, 6, 14, 15, 21, 26, 28, 45, cons. 47) : https://eur-lex.europa.eu/eli/reg/2016/679/oj (art. 14 : [../rgpd/articles/art-014.md](../rgpd/articles/art-014.md))
- CNIL, sanction KASPR : https://www.cnil.fr/fr/aspiration-de-donnees-sanction-de-240-000-euros-lencontre-de-la-societe-kaspr
- Délibération SAN-2024-020 du 5 décembre 2024 : https://www.legifrance.gouv.fr/cnil/id/CNILTEXT000050791828
- CNIL, clôture de l'injonction KASPR (2026) : https://www.cnil.fr/fr/cloture-de-linjonction-prononcee-lencontre-de-la-societe-kaspr
- CNIL, réutilisateurs de données publiées sur Internet (2024) : https://www.cnil.fr/sites/cnil/files/2024-06/recommandations_reutilisateurs_donnees_publiees_sur_internet.pdf
- CNIL, prospection par courrier électronique : https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique
- Garante, instruction Lusha (8 avril 2025) : https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10120565
- Garante, provvedimento n. 542 du 14 juillet 2026 (retiré temporairement) : https://www.garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/10275035
- Communiqué du Garante du 27 juillet 2026 sur Lusha, reproduit par la presse (sources secondaires) : https://privacy.it/2026/07/21/garante-sanziona-lusha/ ; https://www.ansa.it/sito/notizie/topnews/2026/07/27/il-garante-privacy-sanziona-lusha-per-2-milioni-di-euro_439be31a-5cbf-4cc4-ba71-99410f3ff814.html
- Bancomail, suspension de la décision Lusha et décision n° 351 du 14 mai 2026 (source secondaire) : https://www.bancomail.it/blog/lusha-apollo-e-il-garante-chi-compra-dati-risponde-della-filiera/
- UODO, Bisnode : https://uodo.gov.pl/en/553/1572
- prawo.pl, Bisnode : NSA III OSK 2538/21 et WSA II SA/Wa 1030/19 (source secondaire) : https://www.prawo.pl/biznes/final-w-sprawie-pierwszej-kary-nalozonej-przez-uodo-nsa-przyznal-racje-urzedowi,523600.html
- Cognism, comparaison Cognism-Kaspr (déclaration de la société mère) : https://www.cognism.com/fr/comparaison-cognism-kaspr
- EDPB, lignes directrices 1/2024 : https://www.edpb.europa.eu/documents/guideline/guidelines-12024-on-processing-of-personal-data-based-on-article-61f-gdpr_en
- Décision 2011/61/UE (Israël) : https://eur-lex.europa.eu/eli/dec/2011/61(1)/oj
- Commission, réexamen des décisions d'adéquation, COM(2024) 7 : https://commission.europa.eu/system/files/2024-01/JUST_template_comingsoon_Report%20on%20the%20first%20review%20of%20the%20functioning.pdf
- Liste DPF : https://www.dataprivacyframework.gov/list
- Dropcontact : https://www.dropcontact.com/help/gdpr-compliance ; https://www.dropcontact.com/help/do-we-store-your-data ; https://www.dropcontact.com/help/data-privacy-and-security-overview
- Euro-SaaS, Dropcontact (source secondaire) : https://euro-saas.com/saas/dropcontact/
- Lusha, DPA : https://www.lusha.com/legal/dpa/
- Apollo, processing notice : https://www.apollo.io/privacy-policy/processing-notice ; politique de confidentialité (entités DPF) : https://www.apollo.io/privacy-policy
- Attorney General de Californie, registre des data brokers (ZenLeads Inc.) : https://oag.ca.gov/data-broker/registration/186881
- Hunter, politique de confidentialité : https://hunter.io/privacy-policy
- HubSpot, DPA (dernière modification le 16 septembre 2026) : https://legal.hubspot.com/dpa
- n8n, nœuds Dropcontact, Hunter, Clearbit : https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.dropcontact ; https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.hunter ; https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.clearbit
- Fiches liées : [prospection-commerciale](prospection-commerciale.md), [information-transparence](information-transparence.md), [bases-legales](bases-legales.md), [transferts-hors-ue](transferts-hors-ue.md)

---

# Information et transparence

## L'essentiel
- Les personnes doivent être informées **au moment de la collecte** si les données viennent d'elles (art. 13). Si les données sont obtenues ailleurs (scraping, achat de fichiers, enrichissement), l'information doit intervenir **dans un délai raisonnable d'un mois au plus**, ou lors du premier contact (art. 14).
- L'information doit être **concise, transparente, compréhensible, aisément accessible**, en des termes clairs et simples (art. 12.1), et gratuite.
- **Approche par niveaux** : un premier niveau directement sur le formulaire (identité du responsable, finalité, base légale, droits et lien), puis un second niveau dans la politique de confidentialité complète.
- Les mentions des art. 13 et 14 sont **toutes obligatoires** (sauf exceptions de l'art. 14.5). Il manque souvent la durée de conservation, les destinataires, les transferts hors UE et l'intérêt légitime poursuivi.
- Les champs **obligatoires** d'un formulaire doivent être signalés, avec les conséquences d'un défaut de réponse (art. 13.2.e).
- Le recours à des outils d'IA ou à de la **prise de décision automatisée** doit être expliqué (art. 13.2.f), et l'AI Act ajoute ses propres obligations de transparence (art. 50).

## Ce que disent les textes
- `TEXTE` **Art. 12.1** : le responsable fournit les informations d'une façon concise, transparente, compréhensible et aisément accessible, en des termes clairs et simples, en particulier pour les enfants. Elles sont fournies par écrit ou par d'autres moyens, y compris électroniques.
- `TEXTE` **Art. 13.1** (données collectées auprès de la personne) : a) identité et coordonnées du responsable (et de son représentant) ; b) coordonnées du DPO ; c) finalités **et** base juridique ; d) intérêts légitimes poursuivis si art. 6.1.f ; e) destinataires ou catégories de destinataires ; f) transfert hors UE et garanties, avec le moyen d'en obtenir une copie.
- `TEXTE` **Art. 13.2** : a) durée de conservation ou critères ; b) droits (accès, rectification, effacement, limitation, opposition, portabilité) ; c) droit de retirer le consentement ; d) droit d'introduire une réclamation auprès d'une autorité de contrôle ; e) caractère réglementaire ou contractuel de la fourniture et conséquences d'un refus ; f) existence d'une décision automatisée (art. 22), avec des informations utiles sur la logique sous-jacente, l'importance et les conséquences envisagées.
- `TEXTE` **Art. 13.3 / 14.4** : en cas de nouvelle finalité, il faut informer **avant** le traitement ultérieur.
- `TEXTE` **Art. 14.1 et 14.2** : mêmes informations, plus les **catégories de données** concernées et la **source** des données (et si elle est publique).
- `TEXTE` **Art. 14.3** : délai raisonnable, au plus tard un mois ; au plus tard lors de la première communication si les données servent à communiquer ; au plus tard lors de la première communication à un autre destinataire.
- `TEXTE` **Art. 14.5** : exceptions (personne déjà informée, effort disproportionné ou impossibilité, notamment pour l'archivage ou la recherche, obligation légale, secret professionnel). En cas d'effort disproportionné, des **mesures appropriées** restent dues, dont la publication de l'information.
- `TEXTE` **Art. 21.4** : le droit d'opposition est porté explicitement à l'attention de la personne, au plus tard lors de la première communication, et présenté séparément de toute autre information.

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **WP260 rev.01 (G29, repris par l'EDPB)** : approche par niveaux, pas de formules vagues (« nous pouvons utiliser vos données pour améliorer nos services »), information accessible en **un clic** depuis toute page, et les modifications importantes doivent être signalées activement.
- `DOCTRINE` **CNIL** : mentions au plus près du formulaire, signalement des champs obligatoires (astérisque), politique de confidentialité accessible en permanence, modèles de mentions proposés sur son site.
- `DOCTRINE` **CJUE C-394/23 Mousse (9 janv. 2025)** : l'intérêt légitime n'est recevable que s'il a été **indiqué** à la personne lors de la collecte.
- `DOCTRINE` **CJUE C-413/23 P SRB (4 sept. 2025)** : l'obligation d'informer sur les **destinataires** s'apprécie du point de vue du responsable au moment de la collecte, même si les données transmises sont pseudonymisées et non identifiantes pour le destinataire.
- `DOCTRINE` **CNIL, sanctions** : KASPR (déc. 2024) pour une information tardive et incomplète des personnes dont les coordonnées étaient aspirées ; IQVIA Operations France (SAN-2026-008, 26 mai 2026) notamment sur le fondement de l'art. 14.

## Interprétation et zones grises
- `INTERPRÉTATION` **Fournisseurs d'IA, d'automatisation et SaaS** : il n'est pas obligatoire de nommer chaque sous-traitant (les « catégories de destinataires » suffisent, art. 13.1.e). La pratique recommandée est de les nommer, ou au minimum de citer la catégorie « prestataires d'IA générative ». Les transferts hors UE doivent, eux, être mentionnés.
- `INTERPRÉTATION` **Enrichissement de leads** (Dropcontact, Kaspr, Lusha, Apollo...) : les données sont obtenues indirectement, donc l'art. 14 s'applique. L'information doit être faite **au plus tard au premier e-mail de prospection**, avec la source des données et le droit d'opposition.
- `ZONE GRISE` **Effort disproportionné (art. 14.5.b)** pour des bases massives issues du web : l'invoquer est risqué hors recherche ou archivage. Les autorités l'admettent rarement pour un usage commercial.
- **Réforme en cours, non adoptée au 2026-12-05** : le « Digital Omnibus » (COM(2025) 837) prévoit une dispense d'information dans certaines situations de collecte directe à faible risque, lorsque la personne dispose déjà des informations essentielles. Le mandat du Conseil (21 oct. 2026) **restreint** cette dispense. Le Parlement n'a pas encore adopté sa position.

## Concrètement pour un dev / une automatisation
- **Mention de premier niveau sous un formulaire** (à adapter) : « Les informations recueillies sont traitées par [Société] pour répondre à votre demande (mesures précontractuelles). Les champs marqués d'un * sont obligatoires. Elles sont conservées [3 ans] à compter du dernier contact. Vous pouvez exercer vos droits d'accès, de rectification, d'effacement, d'opposition et de limitation à [adresse]. Vous pouvez introduire une réclamation auprès de la CNIL. En savoir plus : [lien vers la politique]. »
- Si le formulaire alimente un **LLM** (qualification, réponse automatique), le dire : « Votre message est analysé par un outil d'intelligence artificielle fourni par [prestataire] afin de [finalité]. »
- Pour un **chatbot**, il faut un message d'accueil indiquant qu'il s'agit d'une IA (AI Act art. 50.1, applicable à partir du 2 août 2026 sous réserve des évolutions de calendrier, voir les fiches AI Act) et un lien vers l'information RGPD.
- **Art. 14 en automatisation** : dans un workflow d'outbound, le premier e-mail doit contenir l'origine des données (« Nous avons obtenu votre adresse via [source] »), un lien d'opposition et un lien vers la politique.
- **Politique de confidentialité** : un tableau par finalité (finalité, base légale, données, durée, destinataires) est la forme la plus lisible et la plus facile à auditer.
- **Non conforme** : une politique de confidentialité copiée d'un modèle sans les outils réellement utilisés (n8n Cloud, OpenAI, Airtable, Brevo...) ni les transferts aux États-Unis.

## Signaux d'alerte à repérer dans un audit
- Formulaire sans aucune mention ni lien vers la politique de confidentialité à proximité.
- Absence de signalement des champs obligatoires ; tous les champs marqués `required`.
- Politique sans : durée de conservation, base légale par finalité, intérêt légitime détaillé, droit de réclamation auprès de la CNIL, transferts hors UE, coordonnées du DPO (si désigné).
- Formules vagues : « nous pouvons partager vos données avec nos partenaires », « à des fins commerciales », « pour améliorer nos services ».
- Politique datée de 2018 ou citant la « loi de 1978 » sans le RGPD ; mention de « Privacy Shield ».
- Politique en anglais seulement pour un service destiné au public français.
- Workflow JSON : nœuds d'enrichissement (`dropcontact`, `kaspr`, `lusha`, `apollo`, `hunter`, `phantombuster`) suivis d'un envoi d'e-mail dont le modèle ne contient ni la source ni le lien d'opposition.
- Chatbot ou agent vocal sans annonce de sa nature artificielle.
- Brief : « pas besoin de les prévenir, les données sont publiques ».

## Questions à poser pour trancher
1. Les données sont-elles collectées directement (art. 13) ou indirectement (art. 14) ?
2. Toutes les mentions obligatoires sont-elles présentes, et sont-elles exactes au regard des outils réellement utilisés ?
3. L'information est-elle donnée au bon moment (collecte, premier contact, un mois au plus) ?
4. Les destinataires, y compris les prestataires d'IA, et les transferts hors UE sont-ils mentionnés ?
5. Existe-t-il une décision automatisée ou un profilage qui appelle une information spécifique ?
6. Le public comprend-il des mineurs ? Si oui, l'information est-elle adaptée à leur âge ?

## Sources
- RGPD, art. 12, 13, 14, 21.4 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- CNIL, information des personnes : https://www.cnil.fr/fr/conformite-rgpd-information-des-personnes-et-transparence
- WP260 rev.01 : https://ec.europa.eu/newsroom/article29/items/622227
- CJUE C-394/23, C-413/23 P : https://curia.europa.eu
- CNIL, sanction KASPR : https://www.cnil.fr/fr/aspiration-de-donnees-sanction-de-240-000-euros-lencontre-de-la-societe-kaspr
- Délibération SAN-2026-008 (IQVIA) : https://www.legifrance.gouv.fr/cnil/id/CNILTEXT000054136834
- Digital Omnibus (état au 20/11/2026) : https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package

---

# Données des mineurs

## L'essentiel
- Les enfants méritent une **protection spécifique** (cons. 38) : information adaptée, mise en balance plus stricte de l'intérêt légitime, effacement facilité, pas de décision automatisée ni de profilage marketing ciblé à leur égard.
- **Art. 8 RGPD** : pour une **offre directe de services de la société de l'information** fondée sur le **consentement**, l'enfant consent seul à partir de 16 ans, sauf si l'État membre abaisse l'âge (entre 13 et 16 ans).
- **France : 15 ans** (loi I&L art. 45). En dessous, le consentement est donné **conjointement** par le mineur et le ou les titulaires de l'autorité parentale.
- Le responsable doit faire des **efforts raisonnables** pour vérifier le consentement parental, compte tenu des technologies disponibles (art. 8.2).
- L'art. 8 ne concerne **que** le consentement. Si le traitement repose sur le contrat ou l'intérêt légitime, l'âge reste un facteur de mise en balance, et le droit des contrats (capacité) s'applique.
- **Loi française « majorité numérique » de 2023** : jamais appliquée faute de décret. **Loi de 2026 interdisant les réseaux sociaux aux moins de 15 ans** : adoptée le 21 juillet 2026, son article phare a été **censuré** par le Conseil constitutionnel le 14 août 2026.
- Pour les plateformes, le **DSA (art. 28)** impose un niveau élevé de protection des mineurs, et le profilage publicitaire des mineurs y est interdit.

## Ce que disent les textes
- `TEXTE` **Art. 8.1** : lorsque l'art. 6.1.a (consentement) s'applique à l'offre directe de services de la société de l'information aux enfants, le traitement est licite si l'enfant a au moins 16 ans. En dessous, il faut le consentement ou l'autorisation du titulaire de la responsabilité parentale. Les États membres peuvent fixer un âge inférieur, d'au moins 13 ans.
- `TEXTE` **Art. 8.2** : efforts raisonnables pour vérifier, compte tenu des moyens technologiques disponibles.
- `TEXTE` **Art. 8.3** : sans préjudice du droit général des contrats (validité, formation, effets d'un contrat avec un enfant).
- `TEXTE` **Loi I&L art. 45** : un mineur peut consentir seul à partir de **15 ans** pour l'offre directe de services de la société de l'information. En dessous, le traitement n'est licite que si le consentement est donné **conjointement** par le mineur et le ou les titulaires de l'autorité parentale. Le responsable rédige l'information en des termes clairs et simples, aisément compréhensibles par le mineur.
- `TEXTE` **Art. 6.1.f** : l'intérêt légitime cède notamment lorsque la personne concernée est un enfant. **Art. 12.1** : information adaptée, en particulier pour les enfants. **Cons. 58** : langage clair que l'enfant peut aisément comprendre.
- `TEXTE` **Art. 17.1.f et cons. 65** : effacement de droit pour les données collectées auprès d'un enfant dans le cadre de l'art. 8, y compris lorsqu'il n'est plus un enfant.
- `TEXTE` **Cons. 71** : une décision fondée exclusivement sur un traitement automatisé ne devrait pas concerner un enfant.
- `TEXTE` **DSA art. 28** : les fournisseurs de plateformes accessibles aux mineurs prennent des mesures appropriées et proportionnées pour garantir un niveau élevé de protection. Ils ne présentent pas de publicité fondée sur le profilage lorsqu'ils savent avec une certitude raisonnable que l'utilisateur est mineur.

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **CNIL, 8 recommandations (juin 2021)** : 15 ans ne constitue pas une « majorité numérique » générale. En dessous, le consentement d'un parent suffit en général, l'autre étant présumé d'accord mais pouvant s'opposer. La capacité de contracter s'apprécie selon la maturité et le type de service. Les mineurs doivent pouvoir exercer eux-mêmes leurs droits. La vérification d'âge doit être proportionnée : les systèmes purement déclaratifs sont à exclure pour les traitements à risque, et la collecte massive de pièces d'identité doit être évitée.
- `DOCTRINE` **EDPB LD 05/2020 (consentement)** : le niveau de vérification de l'âge et de l'autorité parentale dépend du risque. Un courriel de confirmation parentale peut suffire pour un service à faible risque.
- `DOCTRINE` **Commission européenne, lignes directrices sur l'art. 28 DSA (juillet 2025)** : vérification ou estimation de l'âge proportionnée au risque, paramètres privés par défaut, limitation des fonctionnalités addictives.
- `DOCTRINE` **WP248 (AIPD)** : les enfants sont des personnes **vulnérables**, ce qui constitue un critère d'AIPD.

## Interprétation et zones grises
- `INTERPRÉTATION` **Service « non destiné aux mineurs »** mais accessible sans contrôle : si le public réel comprend des mineurs (jeux, réseaux, chatbot grand public, plateforme éducative), il faut en tenir compte (information adaptée, AIPD, vérification d'âge proportionnée).
- `INTERPRÉTATION` **Chatbots et compagnons IA** ouverts au public : le risque pour les mineurs (contenus, dépendance, collecte de confidences sensibles) justifie une AIPD et des garde-fous spécifiques. L'AI Act interdit en outre l'exploitation des vulnérabilités liées à l'âge (art. 5.1.b).
- `ZONE GRISE` **Capacité contractuelle des 15-18 ans** pour un service gratuit en ligne : la CNIL l'admet selon la maturité et l'adéquation du service. Le droit civil (actes de la vie courante) laisse une marge d'appréciation.
- `ZONE GRISE` **Cadre français en mouvement** :
  - Loi n° 2023-566 du 7 juillet 2023 (« majorité numérique », inscription aux réseaux sociaux avant 15 ans) : **jamais entrée en application** (pas de décret, et la Commission a relevé une incompatibilité avec le DSA).
  - Loi adoptée le 21 juillet 2026 interdisant les réseaux sociaux aux moins de 15 ans : **article 1er censuré** par le Conseil constitutionnel le 14 août 2026 (atteinte disproportionnée à la liberté d'expression, garanties insuffisantes sur la vérification d'âge et les données). Un nouveau texte est annoncé. À vérifier sur conseil-constitutionnel.fr et Légifrance.
  - Le seuil RGPD de 15 ans de l'art. 45 de la loi I&L reste **inchangé**.

## Concrètement pour un dev / une automatisation
- **Formulaire d'inscription** : si le service peut attirer des moins de 15 ans et repose sur le consentement, il faut un parcours de consentement parental (e-mail du parent, double validation horodatée) et une information rédigée pour un adolescent.
- **Âge** : ne collecter que ce qui est utile (« avez-vous plus de 15 ans ? » ou l'année de naissance plutôt que la date complète). Pas de copie de pièce d'identité stockée par défaut. Recourir à un tiers de vérification si le risque l'exige (modèle « double anonymat » recommandé par la CNIL pour les contenus réservés aux adultes).
- **Marketing** : exclure les mineurs connus des segments publicitaires et du profilage (filtre sur `is_minor` ou l'âge avant toute synchronisation vers Meta Ads ou Google Ads).
- **LLM** : prompt système adapté, filtrage des sujets à risque, pas de conservation longue des conversations, pas d'utilisation des échanges de mineurs pour l'entraînement.
- **Établissements scolaires et périscolaires** (automatisation d'inscriptions, d'appels, de notes) : il s'agit de données d'enfants, souvent avec des informations de santé (allergies, PAI). Cela impose minimisation, DPA, hébergement adapté et souvent une AIPD.
- **Non conforme** : un concours sur Instagram ou TikTok qui collecte via Make le numéro de téléphone de participants de 12 ans pour de la prospection SMS.

## Signaux d'alerte à repérer dans un audit
- Champ `date_naissance` sans contrôle de l'âge alors que le service repose sur le consentement ; case « J'ai plus de 15 ans » pré-cochée.
- Public cible jeune dans le brief (« lycéens », « collégiens », « étudiants », « gamers », « parents et enfants ») sans mention de la protection des mineurs.
- Pixels publicitaires et profilage sur des pages pour enfants ou adolescents.
- Chatbot ouvert sans restriction d'âge ni modération, avec historique conservé.
- Information rédigée exclusivement en langage juridique sur un service destiné aux jeunes.
- Workflow JSON : synchronisation d'audiences (`facebookLeadAds`, `googleAds`, `customAudience`) sans filtre d'âge.
- Collecte et stockage de pièces d'identité pour vérifier l'âge, sans purge immédiate.

## Questions à poser pour trancher
1. Le service peut-il être utilisé par des moins de 15 ans ? Par des moins de 18 ans ?
2. Sur quelle base repose chaque traitement ? Si c'est le consentement, comment obtient-on et vérifie-t-on le consentement parental ?
3. La vérification d'âge est-elle proportionnée au risque et respectueuse de la vie privée ?
4. L'information est-elle compréhensible par un adolescent ?
5. Le service fait-il du profilage, de la publicité ciblée ou des décisions automatisées concernant des mineurs ?
6. Une AIPD a-t-elle été faite (personnes vulnérables) ?
7. Le service est-il une plateforme au sens du DSA ?

## Sources
- RGPD, art. 6, 8, 12, 17 et cons. 38, 58, 65, 71 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- Loi I&L, art. 45 : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000886460
- CNIL, recommandations mineurs : https://www.cnil.fr/fr/la-cnil-publie-8-recommandations-pour-renforcer-la-protection-des-mineurs-en-ligne ; recommandations 1, 4 et 7 (liens dans le frontmatter)
- DSA, art. 28 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32022R2065
- Loi de 2026 et censure (14 août 2026) : https://www.touteleurope.eu/societe/pourquoi-l-interdiction-des-reseaux-sociaux-aux-moins-de-15-ans-voulue-par-la-france-est-un-casse-tete-europeen/ (à confirmer sur https://www.conseil-constitutionnel.fr)

---

# Minimisation, pseudonymisation et anonymisation

## L'essentiel
- **Minimisation** (art. 5.1.c) : ne traiter que les données **adéquates, pertinentes et limitées** à ce qui est nécessaire pour la finalité. C'est le premier réflexe avant tout appel à un LLM ou à un outil tiers.
- **Pseudonymisation** (art. 4.5) : remplacer les identifiants par des alias, avec une information de réidentification **conservée séparément** et protégée. Les données pseudonymisées **restent des données personnelles** pour qui peut réidentifier.
- **Anonymisation** : rendre la réidentification **impossible par des moyens raisonnables**, de façon irréversible. Les données réellement anonymes **sortent du RGPD** (cons. 26). La barre est haute.
- Hacher un e-mail, masquer un nom ou retirer une colonne n'est **pas** anonymiser.
- **CJUE C-413/23 P SRB (4 septembre 2025)** : le caractère personnel s'apprécie **du point de vue de chaque entité**. Des données pseudonymisées peuvent ne pas être personnelles pour un destinataire qui n'a pas de moyens raisonnables de réidentifier, tout en le restant pour l'émetteur.
- **Protection des données dès la conception et par défaut** (art. 25) : la minimisation se code : champs facultatifs désactivés, collecte limitée, masquage avant envoi.

## Ce que disent les textes
- `TEXTE` **Art. 4.1** : est personnelle toute information se rapportant à une personne identifiée ou **identifiable**, directement ou indirectement (nom, numéro d'identification, données de localisation, identifiant en ligne...).
- `TEXTE` **Art. 4.5** : pseudonymisation = traitement tel que les données ne peuvent plus être attribuées à une personne précise **sans recourir à des informations supplémentaires**, à condition que celles-ci soient conservées séparément et soumises à des mesures techniques et organisationnelles.
- `TEXTE` **Art. 5.1.c** : minimisation des données.
- `TEXTE` **Cons. 26** : les données pseudonymisées qui pourraient être attribuées à une personne par le recours à des informations supplémentaires sont des données personnelles. Pour savoir si une personne est identifiable, il faut considérer **l'ensemble des moyens raisonnablement susceptibles d'être utilisés** (coût, temps, technologie disponible). Le RGPD ne s'applique pas aux informations anonymes.
- `TEXTE` **Cons. 28-29** : la pseudonymisation réduit les risques et aide à respecter les obligations, sans exclure d'autres mesures.
- `TEXTE` **Art. 25.1-2** : mesures appropriées dès la conception (dont la pseudonymisation) et par défaut (quantité de données, étendue du traitement, durée, accessibilité).
- `TEXTE` **Art. 32.1.a** : la pseudonymisation et le chiffrement sont cités parmi les mesures de sécurité.

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **G29, avis 05/2014 (WP216)** : une anonymisation robuste résiste à trois risques : **individualisation** (isoler une personne), **corrélation** (relier des enregistrements) et **inférence** (déduire une information). Le hachage, la tokenisation et le chiffrement sont des techniques de **pseudonymisation**.
- `DOCTRINE` **EDPB LD 01/2025 (pseudonymisation)** : adoptées le 16 janvier 2025 et soumises à consultation (close en mars 2025). Les données pseudonymisées restent personnelles, y compris lorsque les informations supplémentaires sont détenues par un tiers. Elles introduisent la notion de **domaine de pseudonymisation** : le périmètre d'entités à l'égard desquelles la pseudonymisation doit empêcher l'attribution. Au 2026-12-05, nous n'avons pas identifié de version finale publiée.
- `DOCTRINE` **EDPB LD 02/2026 (anonymisation)** : version 1.0 adoptée le 7 juillet 2026, soumise à consultation jusqu'au 30 octobre 2026, **non finalisée** au 2026-12-05. Les commentateurs y relèvent trois critères (pas d'isolement d'un enregistrement, pas de liaison, pas d'inférence) et deux approches (contextuelle ou simplifiée), dans la continuité du WP216 et de l'arrêt SRB.
- `DOCTRINE` **CJUE C-582/14 Breyer (2016)** : une adresse IP dynamique est une donnée personnelle pour un exploitant de site qui dispose de **moyens légaux** d'obtenir l'identité auprès du fournisseur d'accès.
- `DOCTRINE` **CJUE C-604/22 IAB Europe (2024)** : la chaîne « TC String » qui encode les préférences de consentement est une donnée personnelle dès qu'elle peut être associée, par des moyens raisonnables, à un identifiant comme une adresse IP.
- `DOCTRINE` **CJUE C-413/23 P SRB (4 sept. 2025)** : des commentaires pseudonymisés transmis à un cabinet d'audit **peuvent ne pas être** des données personnelles pour ce destinataire s'il ne peut pas raisonnablement réidentifier (mesures effectives, absence d'accès à la clé). Ils restent personnels pour l'émetteur, qui devait donc informer les personnes **au moment de la collecte** de l'existence de ce destinataire. Les opinions personnelles sont des données personnelles de leur auteur. NB : l'arrêt date du **4 septembre 2025** (et non d'octobre).
- `DOCTRINE` **CJUE C-394/23 Mousse (9 janv. 2025)** : exiger la civilité pour acheter un billet de train viole la minimisation. La nécessité s'apprécie strictement.

## Interprétation et zones grises
- `INTERPRÉTATION` **Après SRB** : pseudonymiser avant d'envoyer à un prestataire (LLM, analytics) peut réduire, voire faire disparaître, le caractère personnel **chez lui**. Cela ne dispense pas l'émetteur de ses obligations (base légale, information sur les destinataires, DPA). Prudence : un LLM reçoit souvent du texte libre où subsistent des indices identifiants (fonction, ville, événement rare).
- `ZONE GRISE` **Modèles d'IA entraînés sur des données personnelles** : selon l'EDPB (avis 28/2024), un modèle n'est anonyme que si l'extraction de données personnelles et leur obtention par requêtes sont **négligeables**. Cela s'évalue au cas par cas. Il ne faut pas présumer qu'un modèle est anonyme.
- `ZONE GRISE` **Embeddings** : un vecteur n'est pas lisible, mais il peut permettre de retrouver ou de déduire le texte source (attaques par inversion). La position prudente est de les traiter comme des données personnelles s'ils proviennent de données personnelles.
- **Réforme en cours, non adoptée au 2026-12-05** : le « Digital Omnibus » (COM(2025) 837) propose de réécrire l'art. 4.1 pour consacrer une approche **relative** (une information n'est pas personnelle pour une entité qui n'a pas de moyens raisonnables d'identifier) et de permettre à la Commission de préciser par actes d'exécution quand des données pseudonymisées cessent d'être personnelles. L'avis conjoint EDPB-CEPD 2/2026 critique une restriction significative de la notion. Le **mandat du Conseil (21 oct. 2026) conserve la définition actuelle**, ajoute un article sur la pseudonymisation (25a) et demande un avis de l'EDPB sur la pseudonymisation et l'anonymisation. Le Parlement n'a pas encore voté.

## Concrètement pour un dev / une automatisation
- **Minimiser le prompt** : n'envoyer au LLM que les champs utiles (le message, pas la fiche CRM entière). Dans n8n, un nœud Set ou Edit Fields avec « Keep only set fields ». Dans Make, un mapping explicite plutôt que le bundle complet.
- **Pseudonymiser avant l'appel** : remplacer `Jean Dupont <jean@acme.fr>` par `PERSON_1 <EMAIL_1>`, conserver la table de correspondance **dans l'UE** (base locale ou Data Table chiffrée), réinjecter au retour. Outils : Microsoft Presidio, regex, NER local.
- **Hachage** : SHA-256 d'un e-mail = pseudonymisation (réversible par dictionnaire). Utilisez un HMAC avec une clé secrète si le but est de faire des jointures sans exposer l'e-mail.
- **Formulaires** : supprimer la civilité, la date de naissance complète (l'âge ou l'année suffit souvent), le téléphone s'il n'est pas utilisé, l'adresse postale pour un service dématérialisé. Ne rendre obligatoire que l'indispensable.
- **Logs et analytics** : tronquer les IP, ne pas logger le corps des requêtes, utiliser des identifiants internes plutôt que des e-mails.
- **Données de test** : jeux synthétiques ou anonymisés, jamais une copie de la production dans l'environnement de développement d'un workflow.
- **Non conforme** : envoyer à une API LLM un export CRM complet (avec historique d'achats, téléphone, notes commerciales) pour « rédiger un e-mail de relance ».

## Signaux d'alerte à repérer dans un audit
- Formulaire avec de nombreux champs `required` sans lien avec le service : civilité, date de naissance, situation familiale, revenus, numéro de pièce d'identité.
- Expressions `{{ $json }}` ou `{{ JSON.stringify($json) }}` injectées entières dans un prompt ; bundle complet mappé dans Make.
- Documentation qui qualifie d'« anonymisées » des données seulement hachées, masquées partiellement ou dont seul le nom a été retiré.
- Copie de la base de production dans un environnement de test ou un Google Sheet partagé.
- Bases vectorielles alimentées avec des documents non filtrés (contrats, CV, tickets complets).
- Collecte de l'adresse IP complète, de la géolocalisation précise ou d'empreintes d'appareil sans justification.
- Brief : « on prend tout, on triera après », « on anonymise en enlevant le nom ».

## Questions à poser pour trancher
1. Chaque donnée collectée est-elle nécessaire à la finalité ? Que se passe-t-il si on la retire ?
2. Les données envoyées à un tiers peuvent-elles être réduites ou pseudonymisées en amont ?
3. Qui détient l'information de réidentification, où, et avec quelles protections ?
4. Le « jeu anonymisé » résiste-t-il à l'individualisation, à la corrélation et à l'inférence ?
5. Le destinataire a-t-il des moyens raisonnables de réidentifier (accès à d'autres sources, contrat, technique) ?
6. Les paramètres par défaut de l'outil limitent-ils la collecte (art. 25.2) ?

## Sources
- RGPD, art. 4, 5, 11, 25, 32 et cons. 26, 28, 29 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- G29, avis 05/2014 (WP216) : https://ec.europa.eu/justice/article-29/documentation/opinion-recommendation/files/2014/wp216_fr.pdf
- EDPB, LD 01/2025 : https://www.edpb.europa.eu/our-work-tools/documents/public-consultations/2025/guidelines-012025-pseudonymisation_en
- EDPB, LD 02/2026 : https://www.edpb.europa.eu/system/files_en?file=2026-09%2Fedpb_guidelines_202602_anonymisation_v1_en_0.pdf
- CJUE C-413/23 P, C-582/14, C-604/22, C-394/23 : https://curia.europa.eu
- Digital Omnibus, COM(2025) 837 : https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025PC0837 ; état au 20/11/2026 : https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package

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

---

# Sanctions et contrôles

## L'essentiel
- **Amendes administratives (art. 83)** : jusqu'à **10 M€ ou 2 %** du chiffre d'affaires annuel mondial (obligations du responsable et du sous-traitant : sécurité, registre, AIPD, DPO, sous-traitance...) ; jusqu'à **20 M€ ou 4 %** (principes, bases légales, consentement, données sensibles, droits des personnes, transferts, non-respect d'une injonction). Le montant le plus élevé est retenu.
- **Autres mesures (art. 58.2)** : avertissement, rappel à l'ordre, injonction (avec astreinte), limitation ou interdiction du traitement, suspension des flux hors UE. Elles sont souvent plus contraignantes pour une PME que l'amende.
- **Procédure simplifiée CNIL** (depuis 2022) pour les dossiers simples : amende jusqu'à **20 000 €**, décision non publique, prise par le président de la formation restreinte ou un membre désigné. En 2026, **61 sanctions simplifiées** ont été prononcées entre janvier et octobre (23, puis 38), principalement pour les cookies, la sécurité, la prospection, l'absence de réponse aux droits et le défaut de coopération.
- **Sanctions pénales (art. 84)** : en France, jusqu'à 5 ans d'emprisonnement et 300 000 € d'amende (C. pén., art. 226-16 et s.), par exemple pour une collecte déloyale ou un défaut de sécurité.
- **Responsabilité civile (art. 82)** : toute personne qui subit un dommage matériel ou moral peut obtenir réparation. La responsabilité est solidaire entre responsable et sous-traitant.
- Les **plaintes** sont la première source de contrôles : sur 38 sanctions simplifiées annoncées en novembre 2026, 23 venaient de plaintes.
- **Coopérer avec la CNIL** est une obligation (art. 31) : ne pas répondre à ses demandes est sanctionné en tant que tel.

## Ce que disent les textes
- `TEXTE` **Art. 83.1** : amendes effectives, proportionnées et dissuasives.
- `TEXTE` **Art. 83.2** : critères : nature, gravité et durée ; caractère délibéré ou négligent ; mesures prises pour atténuer le dommage ; degré de responsabilité (mesures art. 25 et 32) ; violations antérieures ; coopération ; catégories de données ; manière dont l'autorité a eu connaissance de la violation (notification spontanée ou non) ; respect de mesures antérieures ; codes de conduite et certifications ; autres circonstances aggravantes ou atténuantes (avantage financier obtenu).
- `TEXTE` **Art. 83.3** : pour des opérations identiques ou liées, le total ne dépasse pas le plafond de la violation la plus grave.
- `TEXTE` **Art. 83.4** : 10 M€ ou 2 % pour les art. 8, 11, 25 à 39, 42 et 43. **Art. 83.5** : 20 M€ ou 4 % pour les art. 5, 6, 7, 9, 12 à 22, 44 à 49 et le non-respect d'une injonction de l'autorité (art. 58). **Art. 83.6** : 20 M€ ou 4 % pour le non-respect d'une injonction.
- `TEXTE` **Art. 84** : les États membres prévoient d'autres sanctions, notamment pénales.
- `TEXTE` **Art. 77 à 80** : droit de réclamation auprès de l'autorité, recours juridictionnels, représentation par une association (en France, action de groupe ouverte en matière de données personnelles).
- `TEXTE` **Art. 82** : droit à réparation. Le sous-traitant n'est tenu que s'il a manqué à ses obligations propres ou agi hors des instructions. Exonération si l'acteur prouve que le fait générateur ne lui est nullement imputable.
- `TEXTE` **Loi I&L art. 20 à 22-1** : procédure CNIL (mise en demeure par la présidente, saisine de la formation restreinte, sanctions, astreintes, publicité). La procédure simplifiée de l'art. 22-1 plafonne l'amende à 20 000 € et l'astreinte à 100 € par jour de retard, sans publicité.

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **Déroulement d'un contrôle CNIL** : contrôle en ligne (site, application, cookies : très fréquent, sans prévenir), sur place, sur pièces (questionnaire) ou sur audition. Il donne lieu à un procès-verbal. Les suites possibles sont la clôture, une mise en demeure (souvent publique pour les grands acteurs), ou une sanction en procédure ordinaire (formation restreinte, rapporteur, audience, décision publiable) ou simplifiée. Recours devant le **Conseil d'État**.
- `DOCTRINE` **EDPB LD 04/2022 (calcul des amendes)** : méthode en 5 étapes (opérations concernées, point de départ selon la gravité, circonstances aggravantes et atténuantes, plafonds, effectivité). Le chiffre d'affaires sert à moduler le montant.
- `DOCTRINE` **CJUE C-807/21 Deutsche Wohnen (5 déc. 2023)** : une amende suppose une violation **délibérée ou par négligence**. Il n'est pas nécessaire d'identifier une personne physique fautive au sein de la personne morale. Pour un groupe, le plafond se calcule sur le chiffre d'affaires de l'« entreprise » au sens du droit de la concurrence.
- `DOCTRINE` **CJUE C-300/21 (4 mai 2023)** : une violation ne suffit pas à ouvrir droit à réparation, il faut un dommage. Mais il n'existe pas de seuil de gravité minimal pour le dommage moral.
- `DOCTRINE` **Sanctions récentes utiles pour des PME et des développeurs** :
  - **KASPR** (déc. 2024, 240 000 €) : extension de navigateur aspirant les coordonnées LinkedIn, y compris celles que les membres avaient restreintes. Manquements sur la base légale, la durée, la transparence et le droit d'accès. L'injonction a été clôturée en mars 2026 après suppression de la base.
  - **Google (325 M€) et Shein (150 M€)** (sept. 2025) : cookies déposés sans consentement valable et, pour Google, publicités insérées dans Gmail sans consentement.
  - **FREE MOBILE et FREE** (janv. 2026, 42 M€ au total) : sécurité insuffisante (art. 32), communication aux abonnés défaillante (art. 34), conservation excessive (art. 5.1.e).
  - **EXTIA** (juil. 2026, 300 000 €) : demandes d'effacement de candidats non traitées et personnes non informées des suites (art. 12, 17).
  - **IQVIA Operations France** (mai 2026, SAN-2026-008) : manquements notamment à l'information (art. 14) et à la protection des données dès la conception (art. 25).
  - **Hôpital privé de la Loire** (juil. 2026, SAN-2026-009) : sécurité et communication de la violation (art. 32 et 34).
  - **SAN-2026-015** (oct. 2026) : sociétés FDPS et FNAC DIRECT, pour des manquements à l'art. 82 de la loi I&L (traceurs).
  - **SAN-2026-016** (nov. 2026, 5 M€) : un assureur, pour des manquements à l'art. 32 (mots de passe stockés en clair selon la presse).
  - **Procédure simplifiée 2026** : bandeaux cookies sans refus ; traceurs après refus ; mot de passe d'un caractère ; comptes partagés ; SHA-1 ; jeux-concours valant consentement aux offres partenaires ; absence de réponse à la CNIL ou aux demandes d'accès et d'effacement.

## Interprétation et zones grises
- `INTERPRÉTATION` **Responsabilité d'une agence ou d'un freelance** : en tant que sous-traitant, l'agence peut être sanctionnée directement pour ses propres manquements (sécurité, absence de registre art. 30.2, sous-traitance ultérieure non autorisée, réutilisation des données). Si elle détermine les finalités, elle devient responsable et s'expose à tout le régime.
- `INTERPRÉTATION` **Petites structures** : les montants restent proportionnés au chiffre d'affaires (en procédure simplifiée, environ 8 000 € en moyenne en 2026 et 20 000 € au plus). En revanche, l'**injonction sous astreinte** et le coût de remise en conformité pèsent lourd.
- `ZONE GRISE` **Cumul des manquements RGPD et loi I&L art. 82 (cookies)** : ce dernier relève de la compétence nationale de la CNIL (hors guichet unique), d'où des sanctions françaises élevées contre des acteurs établis ailleurs dans l'UE. La compétence est confirmée par le Conseil d'État, mais l'articulation pourrait évoluer si la réforme « Digital Omnibus » intègre les traceurs au RGPD (réforme en cours, non adoptée au 2026-12-05 ; voir fiche `consentement`).

## Concrètement pour un dev / une automatisation
- **Préparer un contrôle en ligne** : bandeau cookies conforme, politique de confidentialité à jour, formulaires sans case pré-cochée, lien de désinscription fonctionnel, HTTPS, et pas de webhooks ou de fichiers publics exposant des données.
- **Dossier de conformité** prêt à transmettre : registre (art. 30), DPA signés, AIPD, analyses d'intérêt légitime, AITD, procédure de violation et registre des violations, politique de conservation et preuves de purge, journal des demandes de droits.
- **Répondre à la CNIL** dans les délais fixés, même pour dire qu'on est en train de vérifier. Le silence est sanctionné.
- **Réagir à une plainte** : traiter la demande de la personne immédiatement, documenter, corriger la cause dans le workflow (par exemple propager la suppression dans tous les outils).
- **Non conforme** : ignorer un courrier de la CNIL parce qu'il « concerne le client » alors que l'agence héberge l'instance n8n.

## Signaux d'alerte à repérer dans un audit
- Les motifs qui déclenchent le plus souvent une sanction simplifiée : bandeau sans « Tout refuser », traceurs chargés avant consentement, mots de passe faibles ou hachés en MD5 ou SHA-1, comptes administrateurs partagés, absence de réponse aux demandes d'accès ou d'effacement.
- Absence de registre, de DPA, de politique de conservation ou de procédure de violation.
- Plaintes ou avis clients mentionnant « impossible de se désinscrire », « je reçois encore des e-mails », « ils ne répondent pas à ma demande de suppression ».
- Données manifestement excessives ou conservées depuis des années sans purge.
- Scraping de profils (LinkedIn, annuaires) pour constituer une base commerciale, comme dans le cas KASPR.
- Brief : « le risque est faible, la CNIL ne contrôle que les grands groupes ». C'est inexact : 61 sanctions simplifiées en 2026, visant surtout des petites et moyennes structures.

## Questions à poser pour trancher
1. L'organisme est-il responsable, sous-traitant ou les deux ? Pour quels traitements ?
2. Quels manquements sont visibles de l'extérieur (site, formulaires, cookies, e-mails) et donc détectables par un contrôle en ligne ou une plainte ?
3. La documentation (registre, DPA, AIPD, LIA, AITD) existe-t-elle et est-elle à jour ?
4. Existe-t-il des violations passées non documentées ou non notifiées ?
5. Qui est l'interlocuteur de la CNIL, et quelle est la procédure interne en cas de courrier ou de contrôle ?
6. Les contrats répartissent-ils la responsabilité (art. 82) et prévoient-ils une assurance cyber ou RC professionnelle adaptée ?

## Sources
- RGPD, art. 31, 58, 77 à 84 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- Loi I&L (art. 20 à 22-1) : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000886460
- CNIL, procédure de sanction : https://www.cnil.fr/fr/la-procedure-de-sanction ; sanctions prononcées : https://www.cnil.fr/fr/les-sanctions-prononcees-par-la-cnil
- CNIL, procédures simplifiées 2026 : https://www.cnil.fr/fr/23-nouvelles-sanctions-simplifiees ; https://www.cnil.fr/fr/38-sanctions-simplifiees
- CNIL, sanctions Free, EXTIA, KASPR : https://www.cnil.fr/fr/sanction-free-2026 ; https://www.cnil.fr/fr/sanction-non-respect-droits-personnes-extia ; https://www.cnil.fr/fr/aspiration-de-donnees-sanction-de-240-000-euros-lencontre-de-la-societe-kaspr
- Délibérations SAN-2026-008, -009, -015, -016 : https://www.legifrance.gouv.fr/cnil/id/CNILTEXT000054136834 ; https://www.legifrance.gouv.fr/cnil/id/CNILTEXT000054790100 ; https://www.legifrance.gouv.fr/cnil/id/CNILTEXT000055022778 ; https://www.legifrance.gouv.fr/cnil/id/CNILTEXT000055097962
- EDPB, LD 04/2022 : https://www.edpb.europa.eu/our-work-tools/documents/public-consultations/2022/guidelines-042022-calculation-administrative_en
- CJUE C-807/21, C-300/21 : https://curia.europa.eu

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

---

# Sous-traitance, DPA et responsabilité conjointe

## L'essentiel
- Le **responsable de traitement** décide **pourquoi** (finalités) et, pour l'essentiel, **comment** (moyens essentiels) les données sont traitées. Le **sous-traitant** traite **pour son compte et sur ses instructions** (art. 4.7, 4.8).
- Les rôles s'apprécient **selon les faits**, pas selon ce que dit le contrat. Un sous-traitant qui utilise les données pour ses propres finalités devient responsable de ce traitement (art. 28.10).
- Toute sous-traitance exige un **contrat écrit** (DPA) qui contient les clauses de l'art. 28.3. La Commission a publié des clauses types (décision 2021/915).
- **Agence d'automatisation** : elle est en général **sous-traitante** de son client. Les éditeurs SaaS qu'elle utilise (n8n Cloud, Make, OpenAI, Airtable...) sont soit des **sous-traitants ultérieurs** de l'agence (comptes au nom de l'agence), soit des **sous-traitants directs** du client (comptes au nom du client).
- Un sous-traitant ne recrute un sous-traitant ultérieur qu'avec l'**autorisation écrite** du responsable (spécifique ou générale, avec information préalable et droit d'objection), et doit lui imposer les **mêmes obligations** (art. 28.2 et 28.4).
- Si deux acteurs déterminent **ensemble** les finalités et les moyens, ils sont **responsables conjoints** (art. 26) et doivent conclure un accord qui répartit leurs obligations.

## Ce que disent les textes
- `TEXTE` **Art. 28.1** : le responsable ne fait appel qu'à des sous-traitants présentant des **garanties suffisantes**.
- `TEXTE` **Art. 28.2** : pas de sous-traitant ultérieur sans autorisation écrite préalable, spécifique ou générale. Dans le second cas, le responsable est informé de tout changement et peut s'y opposer.
- `TEXTE` **Art. 28.3** : le contrat définit l'objet, la durée, la nature et la finalité du traitement, le type de données, les catégories de personnes, ainsi que les obligations et droits du responsable. Il prévoit que le sous-traitant : a) ne traite que sur **instruction documentée**, y compris pour les transferts hors UE ; b) veille à la **confidentialité** des personnes autorisées ; c) prend les mesures de **sécurité** de l'art. 32 ; d) respecte les conditions de **sous-traitance ultérieure** ; e) **aide** le responsable à répondre aux demandes de droits ; f) l'aide pour les art. 32 à 36 (sécurité, violations, AIPD, consultation préalable) ; g) **supprime ou restitue** les données en fin de prestation ; h) met à disposition les informations nécessaires et permet des **audits**. Le sous-traitant informe immédiatement le responsable si une instruction lui paraît illicite.
- `TEXTE` **Art. 28.4** : les mêmes obligations sont imposées au sous-traitant ultérieur. Le sous-traitant initial reste **pleinement responsable** devant le responsable.
- `TEXTE` **Art. 28.9** : contrat écrit, y compris sous forme électronique.
- `TEXTE` **Art. 28.10** : un sous-traitant qui détermine les finalités et les moyens est considéré comme responsable de ce traitement.
- `TEXTE` **Art. 30.2** : le sous-traitant tient son propre registre. **Art. 33.2** : il notifie toute violation au responsable dans les meilleurs délais.
- `TEXTE` **Art. 26** : les responsables conjoints définissent leurs obligations par un accord, dont les grandes lignes sont mises à la disposition des personnes. Celles-ci peuvent exercer leurs droits auprès de chacun d'eux.
- `TEXTE` **Art. 82.2 et 82.4** : le sous-traitant répond du dommage s'il n'a pas respecté ses obligations propres ou s'il a agi hors des instructions. La responsabilité est solidaire entre les acteurs impliqués.

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **EDPB LD 07/2020** : le sous-traitant peut choisir des **moyens non essentiels** (outils, matériel) sans devenir responsable. Les moyens essentiels (quelles données, combien de temps, qui y accède) relèvent du responsable.
- `DOCTRINE` **CJUE C-210/16 Wirtschaftsakademie (2018) et C-40/17 Fashion ID (2019)** : l'administrateur d'une page Facebook ou le site qui intègre un bouton « J'aime » est responsable conjoint avec Facebook, pour la collecte et la transmission. La responsabilité conjointe n'implique pas une responsabilité égale.
- `DOCTRINE` **CJUE C-683/21 (5 déc. 2023)** : une entité qui fait développer une application pour ses besoins peut être responsable même sans avoir traité elle-même les données. La responsabilité conjointe ne suppose pas d'accord formel.
- `DOCTRINE` **EDPB avis 22/2024 (oct. 2024)** : le responsable doit pouvoir connaître l'**identité de tous les sous-traitants de la chaîne**, et l'étendue de ses vérifications dépend du risque. Le DPA doit traiter le cas des demandes d'accès d'autorités de pays tiers.
- `DOCTRINE` **CNIL** : le contrat ne doit pas se contenter de recopier le RGPD. Il doit décrire concrètement le traitement. Le guide du sous-traitant de 2017 propose des exemples de clauses.

## Interprétation et zones grises
- `INTERPRÉTATION` **Agence qui conçoit et opère des workflows pour un client** : elle est sous-traitante (elle traite sur instruction, pour la finalité du client). Si elle **réutilise** les données (benchmark, entraînement, prospection), elle devient responsable de ce traitement.
- `INTERPRÉTATION` **Qui contracte avec l'éditeur SaaS ?** Si le client ouvre lui-même son compte Make, OpenAI ou HubSpot, l'éditeur est **son** sous-traitant et le DPA se signe entre eux. L'agence n'est alors qu'un sous-traitant avec accès. Si l'agence héberge l'instance n8n ou utilise ses propres clés API, l'éditeur est **sous-traitant ultérieur** de l'agence, qui doit obtenir l'autorisation du client et répercuter les obligations.
- `INTERPRÉTATION` **Freelance qui développe sans accès aux données de production** : il n'est pas sous-traitant pour le traitement. Dès qu'il a accès aux exécutions, aux logs ou à la base, il l'est.
- `ZONE GRISE` **Fournisseurs de LLM qui utilisent les données clients pour améliorer leurs modèles** : pour cette réutilisation, ils agissent comme responsables. Une lecture estime que le client doit alors disposer d'une base légale pour cette transmission et en informer les personnes. Une autre estime que la clause d'amélioration rend la qualification de sous-traitant fragile pour l'ensemble. En pratique, il faut privilégier les offres API ou entreprise **sans entraînement** et le vérifier dans le DPA (voir les fiches `vendors`).
- `ZONE GRISE` **Plateformes no-code et analytics** : certaines conditions qualifient l'éditeur de responsable conjoint pour des usages propres (statistiques, sécurité, amélioration). Il faut lire le DPA, pas seulement la page marketing.

## Concrètement pour un dev / une automatisation
- **Checklist DPA (art. 28.3)** :
  - [ ] Objet, durée, nature, finalité, types de données, catégories de personnes décrits concrètement
  - [ ] Traitement uniquement sur instruction documentée (y compris pour les transferts)
  - [ ] Confidentialité du personnel
  - [ ] Mesures de sécurité en annexe (chiffrement, accès, journalisation, sauvegardes)
  - [ ] Sous-traitants ultérieurs : liste, mode d'autorisation, préavis, droit d'objection
  - [ ] Assistance pour les droits des personnes (délai, format)
  - [ ] Notification des violations au responsable (délai chiffré, par exemple 24 à 48 h, contenu)
  - [ ] Assistance AIPD et consultation préalable
  - [ ] Suppression ou restitution en fin de contrat, avec attestation
  - [ ] Audits et documentation
  - [ ] Transferts hors UE : localisation, garanties (DPF, CCT module 2 ou 3)
  - [ ] Interdiction de réutiliser les données (dont l'entraînement d'IA)
- **Pour une agence** : un DPA cadre avec chaque client + une annexe par projet (workflows, outils, données) + une liste tenue à jour des sous-traitants ultérieurs (n8n, hébergeur, fournisseur LLM, SMTP...).
- **Instance n8n auto-hébergée par l'agence** : l'hébergeur (OVHcloud, Hetzner, Scaleway...) est sous-traitant ultérieur. Indiquez la région et le DPA de l'hébergeur.
- **Non conforme** : utiliser la clé API OpenAI personnelle d'un développeur pour le workflow d'un client, sans DPA ni information du client.

## Signaux d'alerte à repérer dans un audit
- Pas de DPA, ou une simple référence au « RGPD » dans les CGV de l'agence.
- DPA de l'éditeur non accepté : case non cochée dans la console, ou offre gratuite ou grand public sans DPA.
- Credentials du workflow au nom d'une autre entité que le client (clé API de l'agence, compte Gmail personnel).
- Conditions de l'éditeur contenant « améliorer nos services ou modèles », « entraînement », « données agrégées » sans opt-out.
- Liste des sous-traitants ultérieurs introuvable ; pas de mécanisme d'information sur les changements.
- Workflow JSON : nœuds vers des services non listés dans le DPA (`httpRequest` vers un domaine inconnu, nœuds communautaires `n8n-nodes-*` d'éditeurs non identifiés).
- Brief : « le client nous envoie son export CRM, on s'en servira aussi pour nos démos ».
- Absence de clause de fin de contrat : l'instance n8n et ses exécutions restent chez l'agence après la mission.

## Questions à poser pour trancher
1. Qui décide de la finalité et des moyens essentiels (quelles données, quelle durée, qui y accède) ?
2. Le prestataire réutilise-t-il les données pour son propre compte (entraînement, statistiques, prospection) ?
3. Au nom de qui sont ouverts les comptes et les clés API des outils ?
4. Un DPA conforme à l'art. 28.3 est-il signé à chaque maillon de la chaîne ?
5. Les sous-traitants ultérieurs sont-ils connus, autorisés, et liés par les mêmes obligations ?
6. Y a-t-il des transferts hors UE à un maillon quelconque de la chaîne ?
7. Les acteurs poursuivent-ils une finalité commune ? Si oui, s'agit-il de responsables conjoints, avec un accord art. 26 ?

## Sources
- RGPD, art. 4, 26, 28, 29, 82 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- Clauses types art. 28 (décision 2021/915) : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32021D0915
- EDPB, LD 07/2020 : https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-072020-concepts-controller-and-processor-gdpr_en
- EDPB, avis 22/2024 : https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-222024-certain-obligations-following_en
- CNIL, identifier son rôle : https://www.cnil.fr/fr/rgpd-comment-bien-identifier-son-role ; sous-traitant : https://www.cnil.fr/fr/qualification-juridique-sous-traitance ; guide du sous-traitant : https://www.cnil.fr/sites/cnil/files/atoms/files/rgpd-guide_sous-traitant-cnil.pdf
- CJUE C-210/16, C-40/17, C-683/21 : https://curia.europa.eu

---

# Transferts de données hors UE

## L'essentiel
- Un **transfert** a lieu dès que des données personnelles sont rendues accessibles, y compris par un **accès à distance**, à une entité située hors de l'Espace économique européen (EEE). Il n'est permis que s'il est encadré par le chapitre V.
- Les outils d'encadrement, par ordre de préférence : **décision d'adéquation** (art. 45) ; **garanties appropriées** (art. 46 : clauses contractuelles types (CCT), BCR, codes, certifications) ; **dérogations** exceptionnelles (art. 49).
- **États-Unis** : le **Data Privacy Framework (DPF)**, décision d'adéquation du 10 juillet 2023, couvre **uniquement les organisations certifiées** sur dataprivacyframework.gov. Au 2026-12-05, il est **en vigueur**. Le Tribunal de l'UE l'a validé (T-553/23, 3 sept. 2025), mais un **pourvoi est pendant** devant la Cour de justice (C-703/25 P) : ni conclusions de l'avocat général ni arrêt au 2026-12-05.
- Avec des CCT (décision 2021/914), il faut une **analyse d'impact des transferts (AITD)** et, le cas échéant, des **mesures supplémentaires** (Schrems II).
- Même hébergé dans l'UE, un éditeur américain peut transférer (support, sous-traitants, accès administrateur) : lisez la **liste des sous-traitants ultérieurs**.
- Les transferts doivent figurer dans l'information (art. 13.1.f), le registre (art. 30.1.e) et le DPA (art. 28.3.a).

## Ce que disent les textes
- `TEXTE` **Art. 44** : tout transfert vers un pays tiers ne peut avoir lieu que si les conditions du chapitre V sont respectées, y compris pour les transferts ultérieurs.
- `TEXTE` **Art. 45** : transfert libre vers un pays, territoire ou secteur reconnu adéquat par la Commission.
- `TEXTE` **Art. 46** : à défaut, garanties appropriées, à condition que les personnes disposent de droits opposables et de voies de recours effectives (CCT, BCR art. 47, codes de conduite, certifications).
- `TEXTE` **Art. 48** : une décision d'une juridiction ou d'une autorité d'un pays tiers n'est reconnue que sur la base d'un accord international.
- `TEXTE` **Art. 49** : dérogations pour des situations particulières (consentement explicite après information des risques, contrat avec la personne, intérêt public, droits en justice...). Elles sont d'interprétation stricte et ne conviennent pas aux transferts répétitifs et structurels.

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **CJUE C-311/18 Schrems II (16 juil. 2020)** : invalidation du Privacy Shield. Les CCT restent valables, mais l'exportateur doit vérifier, au besoin avec des mesures supplémentaires, que la législation du pays tiers permet de respecter les clauses.
- `DOCTRINE` **EDPB Recommandations 01/2020** : méthode en 6 étapes (cartographier, identifier l'outil, évaluer le droit du pays tiers, mesures supplémentaires, formalités, réévaluation). Le chiffrement dont l'importateur n'a pas la clé est l'exemple type de mesure efficace. Le traitement en clair aux États-Unis par un fournisseur soumis à la FISA 702 est le cas difficile.
- `DOCTRINE` **EDPB LD 05/2021** : il y a transfert quand un exportateur soumis au RGPD rend des données accessibles à un importateur dans un pays tiers, **accès à distance compris**. La collecte directe par une entité hors UE auprès de la personne n'est pas un transfert, mais cette entité peut être soumise au RGPD (art. 3.2).
- `DOCTRINE` **CNIL, guide AITD (version finale, janvier 2025, annoncée le 9 juillet 2025)** : méthode en 6 étapes et modèle de tableur. Son usage n'est pas obligatoire.
- `DOCTRINE` **DPF – état au 2026-12-05** :
  - Décision (UE) 2023/1795 du 10 juillet 2023, en vigueur. Le premier réexamen périodique par la Commission a eu lieu en octobre 2024, et le suivant est prévu en 2027.
  - **Tribunal de l'UE, T-553/23 Latombe (3 sept. 2025)** : recours en annulation **rejeté**. Le Tribunal a jugé qu'à la date d'adoption, les États-Unis assuraient un niveau de protection adéquat (Data Protection Review Court, garanties du décret présidentiel 14086).
  - **Pourvoi C-703/25 P**, formé le 31 octobre 2025, publié au JO le 22 décembre 2025 (quatre moyens : deux sur la Data Protection Review Court, nomination et révocation de ses juges, et qualité de « tribunal établi par la loi » au sens de l'art. 47 de la Charte ; un sur la collecte en vrac sans autorisation préalable d'une autorité indépendante, au regard de Schrems II et des arrêts La Quadrature du Net ; un sur le pouvoir du Président américain de mettre à jour secrètement les objectifs de collecte en vrac du décret 14086). Le requérant demande l'annulation de l'arrêt et de la décision d'adéquation, ou subsidiairement le renvoi au Tribunal. **État au 2026-12-05 (fiche InfoCuria)** : affaire **« pendante »** ; seuls documents publiés : la requête (JO, 22/12/2025) et l'**ordonnance du président de la Cour du 4 juin 2026** (EU:C:2026:465), qui **admet Microsoft Corporation à intervenir au soutien de la Commission**. Cette ordonnance mentionne le juge rapporteur (M. Condinanzi) et l'avocat général désigné (**M. Szpunar**) ; l'Allemagne, l'Irlande et les États-Unis soutiennent la Commission depuis la première instance. **Aucune conclusion d'avocat général, aucun arrêt ni aucune ordonnance mettant fin à l'instance** n'est publié. Date d'audience : non trouvée (la fiche InfoCuria ne la mentionne pas ; à vérifier dans le calendrier judiciaire de curia.europa.eu). Les conclusions de l'avocat général, quand elles seront rendues, donneront la première indication sur l'issue probable.
  - Les certifications des importateurs se vérifient sur https://www.dataprivacyframework.gov/list (statut « Active », périmètre « Non-HR » et/ou « HR »).
- `DOCTRINE` **Autres adéquations récentes** : Royaume-Uni renouvelé le 19 décembre 2025 (jusqu'au 27 décembre 2031) ; Office européen des brevets (2025) ; **Brésil**, décision d'exécution (UE) 2026/179 du 26 janvier 2026. La liste de référence est celle de la Commission (dont Andorre, Argentine, Canada pour le secteur commercial, Corée du Sud, Féroé, Guernesey, Île de Man, Israël, Japon, Jersey, Nouvelle-Zélande, Suisse, Uruguay).

## Interprétation et zones grises
- `ZONE GRISE` **Solidité du DPF** : selon les partisans du maintien, le Tribunal a validé le cadre et le pourvoi ne porte que sur des points de droit. Selon d'autres, l'indépendance du PCLOB et le statut de la FTC fragilisent les garanties sur lesquelles repose l'adéquation. Le contexte américain s'est durci sans qu'aucun texte change (décret 14086 : aucune modification trouvée). État au 2026-12-05, d'après des sources secondaires :
  - **FTC** : l'arrêt *Trump v. Slaughter* de la Cour suprême américaine (**29 juin 2026**) renverse *Humphrey's Executor* et permet au Président de révoquer librement les commissaires de la FTC ([Faegre Drinker](https://www.faegredrinker.com/en/insights/publications/2026/9/trump-v-slaughter-implications-of-the-us-supreme-court-ruling-for-eu-us-data-transfers-and-the-data-privacy-framework)) ;
  - **EDPB** : par une lettre du **31 juillet 2026**, il a demandé à la Commission d'évaluer de près (« closely assess ») les effets de cet arrêt sur le DPF ([IAPP](https://iapp.org/news/a/edpb-requests-review-of-eu-us-data-privacy-framework-following-trump-v-slaughter)). Aucune réponse publiée de la Commission n'a été trouvée ; la lettre elle-même n'a pas été lue ;
  - **noyb** : l'association a réclamé une « sortie ordonnée » du DPF le 30 juin 2026 et annoncé une action. Au **29 octobre 2026**, elle n'avait rien déposé, faute de moyens selon elle ([Ingeniøren](https://ing.dk/artikel/schrems-iii-stalled-why-data-agreement-has-not-yet-been-challenged)). Une action déposée depuis reste possible : à vérifier ;
  - **PCLOB** : sans quorum depuis la révocation de membres le 27 janvier 2025. L'appel *LeBlanc v. PCLOB* a été plaidé devant la Cour d'appel du circuit de D.C. le **17 novembre 2026** ; aucune décision connue au 2026-12-05 ([Captain Compliance](https://captaincompliance.com/education/eu-us-data-privacy-framework-litigation-status-2026/)).

  **Pratique prudente** : signer aussi les CCT avec les fournisseurs américains (beaucoup les incluent déjà dans leur DPA) pour disposer d'un plan B si le DPF tombe.
- `INTERPRÉTATION` **Hébergement « UE » d'un éditeur américain** : la localisation UE réduit le risque, mais la société mère reste soumise au droit américain (CLOUD Act, FISA). Il faut vérifier le DPF de l'entité américaine et les CCT intra-groupe.
- `INTERPRÉTATION` **Accès à distance** : un prestataire au Maroc, en Inde ou à Madagascar qui maintient vos workflows en production, ou un développeur freelance hors UE qui ouvre l'éditeur n8n avec des exécutions réelles, réalise un transfert. Il faut des CCT (module 2 ou 3) et une AITD.
- `ZONE GRISE` **CCT pour un importateur déjà soumis au RGPD (art. 3.2)** : la Commission a annoncé des clauses spécifiques, mais elles n'étaient **pas adoptées** à notre connaissance au 2026-12-05. On utilise donc les CCT 2021, faute de mieux.

## Concrètement pour un dev / une automatisation
- **Cartographie par nœud** : pour chaque nœud ou module (OpenAI, Anthropic, Mistral, Make, n8n Cloud, Airtable, Notion, Slack, HubSpot, Calendly, Twilio...), relever : entité contractante, région d'hébergement, DPF (oui ou non), CCT dans le DPA, sous-traitants ultérieurs hors UE. Voir les fiches `vendors`.
- **Choix par défaut** : régions UE quand elles existent (Make EU, résidence UE pour certaines offres LLM, n8n auto-hébergé dans l'UE), fournisseurs européens si le risque est élevé (santé, RH, mineurs).
- **Minimiser ce qui sort** : pseudonymiser avant l'appel API (remplacer nom et e-mail par des jetons, réidentifier au retour dans l'UE). C'est une mesure supplémentaire au sens de l'EDPB si la table de correspondance reste dans l'UE.
- **Documentation** : une AITD par flux structurant (pas par appel), mise à jour en cas d'évènement (conclusions de l'avocat général ou arrêt de la CJUE dans l'affaire C-703/25 P, changement de sous-traitant).
- **Non conforme** : envoyer des dossiers patients à un service américain non certifié DPF, sans CCT et sans AITD.

## Signaux d'alerte à repérer dans un audit
- Politique de confidentialité qui cite encore le **« Privacy Shield »** (invalidé en 2020) ou qui ne mentionne aucun transfert alors que des outils américains sont utilisés.
- Formule « vos données sont hébergées en France » alors que le workflow appelle `api.openai.com`, `api.anthropic.com`, `hooks.zapier.com`, `api.airtable.com`, `slack.com`...
- Workflow JSON : `httpRequest` vers des domaines hors UE non documentés ; credentials Make ou n8n Cloud en région US (`us1.make.com`, `us2.make.com`).
- Fournisseur absent de la liste DPF ou certification « Inactive » ; DPA sans CCT pour un importateur non certifié.
- Recours à l'art. 49 (« consentement ») pour un flux permanent.
- Brief : prestataire offshore avec accès à la production ; « on utilise la version gratuite » d'un outil américain pour des données clients.

## Questions à poser pour trancher
1. Quelles données sortent de l'EEE, vers quel pays, chez quelle entité, y compris par accès à distance ou via un sous-traitant ultérieur ?
2. Le pays bénéficie-t-il d'une adéquation ? Pour les États-Unis, l'entité est-elle certifiée DPF (statut actif, bon périmètre) ?
3. Sinon, des CCT 2021 (bon module) sont-elles signées, et une AITD a-t-elle été réalisée ?
4. Des mesures supplémentaires sont-elles nécessaires (chiffrement, pseudonymisation, région UE) ?
5. Le plan B en cas d'invalidation du DPF est-il prêt (CCT déjà signées) ?
6. Les transferts sont-ils mentionnés dans l'information, le registre et le DPA ?

## Sources
- RGPD, chapitre V (art. 44 à 49) : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- Commission, décisions d'adéquation : https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en
- DPF, décision 2023/1795 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32023D1795 ; liste : https://www.dataprivacyframework.gov/list
- CCT, décision 2021/914 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32021D0914
- Tribunal T-553/23 et pourvoi C-703/25 P : https://curia.europa.eu/juris/liste.jsf?num=T-553/23 et https://curia.europa.eu/juris/liste.jsf?num=C-703/25 (redirige vers InfoCuria ; ordonnance d'intervention du 4 juin 2026, EU:C:2026:465)
- Contexte américain du DPF (sources secondaires) : *Trump v. Slaughter*, Faegre Drinker : https://www.faegredrinker.com/en/insights/publications/2026/9/trump-v-slaughter-implications-of-the-us-supreme-court-ruling-for-eu-us-data-transfers-and-the-data-privacy-framework ; lettre de l'EDPB du 31 juillet 2026, IAPP : https://iapp.org/news/a/edpb-requests-review-of-eu-us-data-privacy-framework-following-trump-v-slaughter ; noyb, Ingeniøren : https://ing.dk/artikel/schrems-iii-stalled-why-data-agreement-has-not-yet-been-challenged ; *LeBlanc v. PCLOB*, Captain Compliance : https://captaincompliance.com/education/eu-us-data-privacy-framework-litigation-status-2026/
- CJUE C-311/18 : https://curia.europa.eu/juris/liste.jsf?num=C-311/18
- EDPB, Recommandations 01/2020 : https://www.edpb.europa.eu/our-work-tools/our-documents/recommendations/recommendations-012020-measures-supplement-transfer_en ; LD 05/2021 : https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052021-interplay-between-application-article-3-and_en
- CNIL, transferts : https://www.cnil.fr/fr/transferer-des-donnees-hors-de-lue ; guide AITD : https://www.cnil.fr/fr/analyse-dimpact-des-transferts-des-donnees-la-cnil-publie-la-version-finale-de-son-guide-aitd
- CNIL, adéquation du Brésil : https://www.cnil.fr/fr/le-bresil-beneficie-dune-decision-dadequation-de-la-commission-europeenne