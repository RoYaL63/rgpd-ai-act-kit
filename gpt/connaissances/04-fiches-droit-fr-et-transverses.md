# Droit français et fiches transverses

# Cookies et autres traceurs (dont pixels e-mail)

## L'essentiel

- L'**art. 82 de la loi Informatique et Libertés** (transposition de l'art. 5.3 de la directive ePrivacy) vise **toute lecture ou écriture** dans le terminal : cookies, localStorage, SDK mobiles, fingerprinting, **pixels dans les e-mails**, liens traçants. Pas seulement les « cookies ».
- Règle : **information + consentement préalable**. Deux seules exemptions : un traceur dont la finalité exclusive est de permettre la communication, ou un traceur strictement nécessaire à un service **expressément demandé** par l'utilisateur.
- CNIL :
  - **refuser doit être aussi simple qu'accepter** (bouton « Tout refuser » au même niveau, ou lien « Continuer sans accepter » visible, validé par le Conseil d'État le 19 juin 2026) ;
  - pas de dépôt avant le choix ;
  - conserver le choix environ **6 mois** (bonne pratique) ;
  - mesure d'audience exemptée sous conditions, dont une durée de vie des traceurs de **13 mois** et une conservation des données de **25 mois**.
- **Pixels dans les e-mails** : recommandation CNIL adoptée le **12 mars 2026** (publiée le 14 avril 2026). Mesurer l'ouverture pour optimiser ou personnaliser les campagnes = **consentement**. Exemptions : sécurité et authentification, mesure individuelle de **délivrabilité** strictement limitée (et seulement pour les courriels demandés ou transactionnels).
- Google Analytics 4, Meta Pixel, LinkedIn Insight, TikTok Pixel, Hotjar et la plupart des widgets de chat tiers **ne sont pas exemptés** dans leur configuration standard. Ils doivent être bloqués jusqu'au consentement.
- Sanctions record : Google **325 M€** et SHEIN **150 M€** (septembre 2025), FNAC **7 M€** pour une application mobile (octobre 2026). Des sanctions en **procédure simplifiée** visent aussi des PME.
- **Digital Omnibus** (proposition de la Commission du 19 novembre 2025) : aucune modification n'est adoptée au 5 décembre 2026. Le Conseil a arrêté sa position le 21 octobre 2026 : garder les règles dans ePrivacy, avec plus d'exemptions. Le Parlement n'a pas encore de position. **Le droit actuel s'applique.**

## Ce que disent les textes

- `TEXTE` Loi Informatique et Libertés art. 82 ([Légifrance](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000037813978)). L'utilisateur doit être informé de manière claire et complète de la finalité de toute action tendant à accéder à des informations stockées dans son terminal ou à y inscrire des informations, et des moyens de s'y opposer. Ces accès ou inscriptions « ne peuvent avoir lieu qu'à condition que l'abonné ou la personne utilisatrice ait exprimé, après avoir reçu cette information, son consentement ». Il n'y a pas d'exigence de consentement si l'opération :
  1. a pour **finalité exclusive** de permettre ou faciliter la communication par voie électronique ;
  2. est **strictement nécessaire** à la fourniture d'un service de communication en ligne **à la demande expresse** de l'utilisateur.

  Texte intégral : [../droit-fr/loi-informatique-et-libertes.md](../droit-fr/loi-informatique-et-libertes.md).
- `TEXTE` Le consentement a le sens du RGPD (art. 4.11 et 7) : libre, spécifique, éclairé, univoque, par un **acte positif clair**, prouvable et retirable aussi facilement qu'il a été donné.
- `TEXTE` L'art. 82 s'applique **même si les informations lues ne sont pas des données personnelles** (le texte vise « des informations »). Le RGPD s'applique en plus aux traitements ultérieurs des données collectées.

## Doctrine (CNIL, EDPB, CJUE)

**Lignes directrices et recommandation CNIL**

- `DOCTRINE` Délib. **2020-091** (lignes directrices) et **2020-092** (recommandation) du 17 septembre 2020. Mise en conformité exigée depuis fin mars 2021. La recommandation a été **modifiée par la délib. 2025-131 du 18 décembre 2025** (consentement **multi-terminaux**, version consolidée publiée en janvier 2026). Points clés :
  - poursuivre la navigation ne vaut **pas** consentement ;
  - pas de case pré-cochée ;
  - consentement **par finalité** (un consentement global n'est possible au premier niveau que si le second niveau permet de choisir finalité par finalité) ;
  - **refuser aussi simple qu'accepter** : un bouton « Tout refuser » au même niveau et dans le même format que « Tout accepter », ou un lien « Continuer sans accepter » clairement visible ;
  - **liste des responsables** (tiers) accessible ;
  - **retrait** facile à tout moment (lien ou icône permanents) ;
  - choix enregistré pour une durée raisonnable : **6 mois** est une bonne pratique, appréciée au cas par cas ;
  - preuve du consentement.
- `DOCTRINE` **Conseil d'État, 19 juin 2026, n° 501417** : rejet du recours d'une association contre la « figure 5 » de la recommandation (lien « Continuer sans accepter » en haut à droite). Le Conseil d'État juge que ce modèle, où le refus est accessible sur le même écran avec une facilité et une taille comparables, n'est contraire ni à la doctrine CNIL ni à celle de l'EDPB.

**Mesure d'audience exemptée** ([page CNIL](https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience), juillet 2025)

- `DOCTRINE` Conditions cumulatives :
  - finalité **strictement limitée** à la mesure d'audience, pour le compte **exclusif** de l'éditeur ;
  - statistiques anonymes uniquement ;
  - pas de recoupement avec d'autres traitements ni de transmission à des tiers ;
  - pas de suivi de navigation entre sites ;
  - information des utilisateurs ;
  - durée de vie des traceurs d'environ **13 mois**, sans prorogation automatique ;
  - conservation des données collectées de **25 mois** maximum ;
  - vigilance sur les transferts hors UE.

  Une offre dont le fournisseur réutilise les données pour son propre compte **sort de l'exemption**. La CNIL fournit un outil d'auto-évaluation pour les fournisseurs.

**Pixels de suivi dans les e-mails** (délib. **2026-042 du 12 mars 2026**, publiée le 14 avril 2026 ; [page](https://www.cnil.fr/fr/recommandation-pixel-suivi-courriels), [FAQ du 22 juillet 2026](https://www.cnil.fr/fr/faq-recommandation-pixels-courriers-electroniques))

- `DOCTRINE` Finalités **soumises au consentement** :
  - l'analyse du taux d'ouverture pour mesurer et optimiser les campagnes (personnalisation, fréquence, choix du canal) ;
  - le profilage pour cibler dans d'autres contextes ;
  - la détection de fraude par analyse des ouvertures ;
  - la mesure de délivrabilité au-delà du strict nécessaire.
- `DOCTRINE` Finalités **exemptées** :
  - la sécurité et l'authentification (ex. vérifier que l'e-mail contenant un code est ouvert sur un terminal connu) ;
  - la **mesure individuelle d'ouverture à des fins de délivrabilité**, limitée à l'adaptation de la fréquence ou à l'arrêt des envois aux « inactifs ». En principe, seule la **date (au jour) de la dernière ouverture** est conservée, en écrasant la précédente.

  Ces exemptions ne valent que pour les courriels **demandés** ou **transactionnels** (bienvenue, confirmation de commande, réinitialisation de mot de passe, rappel de RDV…) ou ceux auxquels le destinataire a consenti.
- `DOCTRINE` Autres recommandations sur les pixels :
  - le **régime du pixel est indépendant de celui du message**. Un e-mail B2B, un e-mail de prospection « produits analogues » ou un courriel transactionnel peut ne pas exiger de consentement à l'envoi, mais exiger un consentement **pour le pixel** de mesure de campagne ;
  - un **consentement unique** est admis pour « prospection électronique + pixels de personnalisation connexes » ;
  - **retrait** par un lien dans le pied de **chaque** e-mail, sans ressaisie de l'adresse ;
  - choix respecté environ 6 mois ;
  - les adresses collectées avant la recommandation devaient faire l'objet d'une information et d'une possibilité d'opposition dans les **3 mois** (soit vers le 14 juillet 2026) ;
  - un appel à retour d'expérience a été lancé en novembre 2026.

**EDPB et CJUE**

- `DOCTRINE` **EDPB, Guidelines 2/2023** (version finale 2024) sur le champ technique de l'art. 5.3 : sont couverts les pixels de suivi, le **tracking par URL**, l'identifiant d'IP dans certains cas, le stockage local, les SDK et les cas où un script **provoque l'envoi** d'informations du terminal vers un tiers. Le fait qu'aucun cookie ne soit déposé ne fait pas sortir du champ.
- `DOCTRINE` CJUE **Planet49** (C-673/17, 2019) : case pré-cochée = pas de consentement, et l'art. 5.3 s'applique indépendamment du caractère personnel des données. CJUE **Fashion ID** (C-40/17, 2019) : l'éditeur qui intègre un plugin tiers (bouton « J'aime ») est **responsable conjoint** de la collecte et de la transmission.

**Sanctions CNIL notables**

- `DOCTRINE` **Google 325 M€** (1er septembre 2025) : cookies déposés à la création de comptes Google sans consentement valide, et publicités insérées dans Gmail.
- `DOCTRINE` **SHEIN 150 M€** (1er septembre 2025) : dépôt avant le choix, refus non respecté, information insuffisante.
- `DOCTRINE` **Sanction de 3,5 M€** (délib. SAN-2025-017 du 30 décembre 2025, société non nommée) : transmission des e-mails et téléphones des membres d'un programme de fidélité à un réseau social pour du ciblage publicitaire sans consentement valide. **Onze traceurs** étaient déposés avant le choix et lus après refus.
- `DOCTRINE` **FNAC 7 M€** (délib. SAN-2026-015 du 22 octobre 2026) : dans l'application mobile, des requêtes API envoyaient vers un domaine tiers un identifiant et des produits consultés malgré le refus de l'utilisateur. Injonction sous astreinte.
- `DOCTRINE` **Procédure simplifiée** : 38 sanctions entre juin et octobre 2026 (cookies, sécurité, prospection), y compris contre de petites structures ([CNIL](https://www.cnil.fr/fr/38-sanctions-simplifiees)).

**Digital Omnibus**

- `DOCTRINE` La proposition de la Commission du 19 novembre 2025 (2025/0360(COD)) envisageait de déplacer une partie des règles cookies dans le RGPD (art. 88a/88b) et d'élargir les exemptions. Position du **Conseil du 21 octobre 2026** : maintenir les règles dans la directive ePrivacy, avec des finalités supplémentaires exemptées de consentement (moins de bannières). Au **5 décembre 2026**, le Parlement n'a pas adopté sa position (texte en commissions ITRE/LIBE). Aucun trilogue n'est conclu. **Rien ne change en droit positif** tant que le texte n'est pas adopté **et** transposé (une directive modifiée devra être transposée en droit français).

## Interprétation et zones grises

- `INTERPRÉTATION` **Google Analytics 4** standard : non exempté. Google peut réutiliser les données pour ses propres finalités selon le paramétrage, avec des identifiants persistants et des signaux publicitaires. Il faut un consentement préalable. Le transfert vers Google LLC peut reposer sur le Data Privacy Framework si Google est certifié (à vérifier sur la liste DPF), ce qui ne règle pas la question du consentement.
- `ZONE GRISE` **Google Consent Mode v2, mode « avancé »** : avant le consentement, la balise envoie des « pings » sans cookie (horodatage, user-agent, URL, etc.) à Google.
  - Lecture 1 (prudente, cohérente avec les lignes directrices EDPB 2/2023) : l'exécution d'un script qui fait émettre au terminal des informations vers un tiers relève de l'art. 5.3. Le mode avancé exige donc le consentement.
  - Lecture 2 : sans lecture ni écriture de traceur, seul le RGPD s'applique (intérêt légitime possible).

  La CNIL ne s'est pas prononcée spécifiquement. Recommandation : **mode « basique »**, où les balises ne se chargent qu'après consentement.
- `INTERPRÉTATION` **Meta Pixel, LinkedIn Insight Tag, TikTok Pixel, Conversions API** : publicité ciblée = consentement. La Conversions API côté serveur, alimentée par des données collectées sur le site, ne contourne pas l'exigence. Si l'identifiant provient d'un traceur lu sans consentement, ou si des e-mails hachés sont envoyés pour du ciblage, il faut une base légale RGPD valide (voir la sanction de 3,5 M€).
- `INTERPRÉTATION` **Chatbots et widgets tiers** (Intercom, Crisp, HubSpot Chat, Zendesk, chatbot LLM embarqué) : la plupart déposent des cookies ou du localStorage **dès le chargement de la page**, souvent avec des finalités d'analyse ou de marketing pour l'éditeur du widget.
  - Exemptable : un stockage **strictement nécessaire** à la conversation **une fois que l'utilisateur ouvre le chat** (service expressément demandé).
  - Non exemptable : le dépôt au chargement, le suivi des pages vues et l'identification des visiteurs.

  Solution : chargement « à la demande » (façade statique, script chargé au clic) ou blocage via la CMP.
- `ZONE GRISE` **Cookie walls / « payer ou accepter »** : la CNIL admet le principe au cas par cas, à condition qu'une alternative réelle et équitable existe (critères publiés en 2022). L'EDPB (avis 08/2024) est plus restrictif pour les très grandes plateformes. À éviter sans analyse.
- `INTERPRÉTATION` **Pixels dans les e-mails envoyés par une automatisation** (n8n/Make + Brevo, Mailchimp, lemlist…) : la plupart des ESP activent le suivi d'ouverture **par défaut**. Pour un e-mail de prospection B2B ou une newsletter sans consentement au suivi, il faut désactiver l'open tracking, ou le limiter à la délivrabilité, à condition de pouvoir démontrer qu'il ne sert qu'à cela.

## Concrètement pour un dev / une automatisation

- **Site ou landing page** :
  - CMP avec « Tout accepter », « Tout refuser » (ou « Continuer sans accepter ») et « Personnaliser » ;
  - **aucun script tiers non exempté avant le consentement**, ce qui suppose de modifier le code : `type="text/plain" data-category="analytics"`, ou des déclencheurs GTM conditionnés au consentement ;
  - pour la mesure d'audience exemptée : un outil configuré selon le cadre CNIL (ex. Matomo auto-hébergé configuré en exemption, ou une solution ayant passé l'auto-évaluation CNIL).
- **Formulaires embarqués** (Typeform, Tally, Calendly, HubSpot Forms, vidéos YouTube) : ils chargent souvent leurs propres traceurs. Utiliser les modes « no-cookie » (`youtube-nocookie.com`), une façade cliquable, ou les soumettre à la CMP.
- **Chatbot LLM sur site** : charger le widget au clic, informer, ne pas tracer les visiteurs avant l'interaction. Voir aussi [llm-et-donnees-personnelles](llm-et-donnees-personnelles.md) pour les conversations.
- **E-mails automatisés** :
  - désactiver le suivi d'ouverture et de clics dans les nœuds Gmail, SendGrid, Brevo, Mailchimp ou lemlist, sauf consentement ou exemption démontrable ;
  - pour les e-mails transactionnels, la délivrabilité seule est possible (date de dernière ouverture) ;
  - lien de retrait du consentement aux pixels dans chaque e-mail marketing.
- **Applications mobiles** : SDK analytics et publicité initialisés **après** le consentement, et le refus doit couper les appels API vers les tiers (cas FNAC).
- **Preuve** : journaliser le choix (horodatage, version de la bannière, finalités) sans stocker plus que nécessaire.

## Signaux d'alerte à repérer dans un audit

- Scripts chargés **avant** toute interaction : `googletagmanager.com/gtag/js`, `google-analytics.com`, `connect.facebook.net/.../fbevents.js`, `snap.licdn.com/li.lms-analytics/insight.min.js`, `analytics.tiktok.com`, `static.hotjar.com`, `clarity.ms`, `widget.intercom.io`, `client.crisp.chat`, `js.hs-scripts.com`, `static.zdassets.com`.
- Cookies `_ga`, `_gid`, `_fbp`, `_fbc`, `li_sugr`, `_hjSession*`, `hubspotutk`, `intercom-id-*`, `crisp-client*` présents au premier chargement.
- Bannière sans bouton de refus au premier niveau. Refus caché derrière « Paramétrer ». Bouton « Accepter » coloré et refus en lien gris minuscule.
- Formulations « En poursuivant votre navigation, vous acceptez… », « Ce site utilise des cookies pour améliorer votre expérience » sans choix.
- Cases pré-cochées dans le panneau de personnalisation, « intérêt légitime » activé par défaut pour des finalités publicitaires.
- Pas de lien permanent pour retirer son consentement. Bannière qui réapparaît à chaque visite après un refus.
- `gtag('consent','default', …)` absent, ou balises en mode avancé envoyant des pings avant le choix.
- Templates e-mail contenant des images 1×1, des URL `open.php`, `/o/`, `/track/open`, `?utm_…&uid=`. Options « track opens / track clicks » activées dans les nœuds n8n/Make (ex. `trackOpens: true`).
- Iframes YouTube, Vimeo, Google Maps ou Calendly sans façade ni contrôle par la CMP.
- Application mobile qui appelle des domaines tiers d'analytics ou de recommandation après un refus.

## Questions à poser pour trancher

1. Quels traceurs ou appels tiers sont déclenchés, et **à quel moment** (avant ou après le choix) ? Vérifier avec les DevTools et un profil vierge.
2. Pour chaque traceur, quelle finalité ? Est-elle strictement nécessaire à un service **expressément demandé** ?
3. L'outil de mesure d'audience remplit-il **toutes** les conditions d'exemption (fournisseur sans réutilisation, 13 mois / 25 mois, pas de recoupement) ?
4. Le refus est-il aussi simple que l'acceptation, et le choix est-il respecté techniquement (aucun appel après refus) ?
5. Les e-mails envoyés contiennent-ils des pixels ou des liens traçants ? Pour quelle finalité ? Le destinataire a-t-il consenti au suivi ?
6. Qui est responsable : l'éditeur, le tiers, ou des responsables conjoints (Fashion ID) ?
7. Des données issues des traceurs sont-elles transférées hors UE ? Quelle garantie (DPF, CCT) ?
8. Une évolution du Digital Omnibus a-t-elle été adoptée **et** transposée depuis la date de cette fiche ?

## Sources

- Loi Informatique et Libertés, art. 82 : https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000037813978
- Directive 2002/58/CE, art. 5.3 : https://eur-lex.europa.eu/eli/dir/2002/58/oj
- CNIL, lignes directrices 2020-091 : https://www.cnil.fr/sites/cnil/files/atoms/files/lignes_directrices_de_la_cnil_sur_les_cookies_et_autres_traceurs.pdf
- CNIL, recommandation consolidée (2020-092 modifiée par 2025-131) : https://cnil.fr/sites/default/files/2026-01/recommandation_cookies_consolidee.pdf
- CNIL, multi-terminaux : https://www.cnil.fr/fr/cookies-et-autres-traceurs-recommandations-finales-sur-le-consentement-multi-terminaux
- CNIL, mesure d'audience : https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience
- CNIL, pixels de suivi (délib. 2026-042) : https://www.cnil.fr/fr/recommandation-pixel-suivi-courriels ; texte : https://www.cnil.fr/sites/default/files/2026-04/recommandation-pixels_de_suivi.pdf ; FAQ : https://www.cnil.fr/fr/faq-recommandation-pixels-courriers-electroniques
- Conseil d'État, 19 juin 2026, n° 501417 : https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2026-06-19/501417
- CNIL, sanction SHEIN : https://www.cnil.fr/fr/cookies-deposes-sans-consentement-la-cnil-sanctionne-shein-dune-amende-de-150-millions-deuros
- CNIL, liste des sanctions (dont Google 325 M€) : https://www.cnil.fr/fr/les-sanctions-prononcees-par-la-cnil
- CNIL, sanction 3,5 M€ : https://www.cnil.fr/fr/transmission-de-donnees-un-reseau-social-des-fins-publicitaires-sanction
- CNIL, sanction FNAC : https://www.cnil.fr/fr/sanction-cookies-app-fnac
- CNIL, 38 sanctions simplifiées : https://www.cnil.fr/fr/38-sanctions-simplifiees
- EDPB, Guidelines 2/2023 : https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-22023-technical-scope-art-53-eprivacy-directive_en
- CJUE C-673/17 Planet49 : https://curia.europa.eu/juris/liste.jsf?num=C-673/17 ; C-40/17 Fashion ID : https://curia.europa.eu/juris/liste.jsf?num=C-40/17
- Conseil de l'UE, position Digital Omnibus (21 octobre 2026) : https://www.consilium.europa.eu/en/press/press-releases/2026/10/21/digital-rulebook-council-agrees-position-to-simplify-data-protection-privacy-and-cyber-reporting-rules/
- Parlement européen, Legislative Train : https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package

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

---

# Prospection commerciale (e-mail, SMS, téléphone, enrichissement, cold emailing)

## L'essentiel

- **E-mail / SMS / automate d'appel vers des particuliers (B2C)** : **consentement préalable** (CPCE art. L.34-5), sauf l'exception « **clients + produits ou services analogues** » avec opposition offerte à la collecte et dans chaque message.
- **E-mail vers des professionnels (B2B)** : selon la CNIL, pas de consentement exigé si le message est **en rapport avec la profession** de la personne (adresse professionnelle nominative). Il faut **informer** et permettre de **s'opposer** simplement, dans chaque message.
- **Téléphone vers les consommateurs : depuis le 11 août 2026, opt-in obligatoire** (Code de la consommation art. L.223-1, loi n° 2025-594 du 30 juin 2025). Bloctel (opposition) est remplacé :
  - consentement par un acte positif clair, valable **1 an maximum** ;
  - preuve conservée 3 ans ;
  - exceptions : contrat en cours et presse ;
  - interdiction totale pour la rénovation énergétique et l'adaptation du logement.
- **Toujours** dans un message de prospection : identité réelle de l'émetteur, objet en rapport avec l'offre, et **moyen gratuit et simple de se désinscrire**.
- **Enrichissement et scraping** (LinkedIn, extensions type Kaspr, Lusha, Dropcontact, Apollo) : le RGPD s'applique pleinement. KASPR a été sanctionné de **240 000 €** pour avoir collecté des coordonnées que les utilisateurs avaient masquées. **Information art. 14** à faire **au plus tard au premier contact**. Détail (rôles des outils, sanctions, transferts) : [enrichissement-de-contacts](enrichissement-de-contacts.md).
- **Achat ou location de fichiers** : le consentement doit avoir été recueilli **pour la transmission à des partenaires**, avec une liste exhaustive. Un engagement contractuel du courtier « RGPD compliant » ne suffit pas : il faut contrôler les formulaires et pouvoir **prouver** le consentement.
- **Outils de cold emailing** (lemlist, La Growth Machine, Instantly…) : la prospection B2B peut être licite, mais les **pixels d'ouverture et liens traçants** exigent en principe un consentement (recommandation CNIL de 2026), indépendamment de la licéité de l'envoi.

## Ce que disent les textes

**E-mail, SMS, automates d'appel**

- `TEXTE` CPCE art. L.34-5 al. 1 ([Légifrance](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042155961)) : est interdite la prospection directe par automate d'appel, télécopieur ou **courriers électroniques** (ce qui couvre SMS et MMS) utilisant les coordonnées d'une **personne physique** qui n'a pas exprimé préalablement son consentement.
- `TEXTE` L.34-5 al. 4, l'**exception « clients »** : la prospection par courrier électronique est autorisée si quatre conditions sont réunies :
  - les coordonnées ont été recueillies auprès de la personne à l'occasion d'une **vente ou d'une prestation de services** ;
  - la prospection concerne des **produits ou services analogues** fournis par la **même** personne ;
  - le destinataire peut s'opposer, de manière expresse, simple et gratuite, **au moment de la collecte** ;
  - il peut aussi s'opposer **dans chaque message**.
- `TEXTE` L.34-5 al. 5 : dans tous les cas, il est interdit d'émettre sans indiquer de coordonnées valables pour demander l'arrêt des envois, de **dissimuler l'identité** de l'émetteur, ou de mentionner un **objet sans rapport** avec la prestation proposée.
- `TEXTE` L.34-5 al. 8 : amende administrative (DGCCRF) jusqu'à **75 000 €** pour une personne physique et **375 000 €** pour une personne morale. La CNIL est compétente en parallèle (al. 6).
- `TEXTE` Le **Conseil constitutionnel (décision n° 2026-1210 QPC du 25 juin 2026)** a déclaré contraires à la Constitution les alinéas 6, 8 et avant-dernier de L.34-5 (articulation et cumul des sanctions CNIL / DGCCRF). L'abrogation est **reportée au 31 octobre 2027**. D'ici là, une même personne ne peut pas être poursuivie par les deux autorités pour les mêmes faits. **Les règles de fond (consentement, exception clients, mentions) ne sont pas touchées.**

**Téléphone (consommateurs)**

- `TEXTE` Code de la consommation art. L.223-1 (en vigueur au **11 août 2026**) :
  - il est interdit de démarcher par téléphone, directement ou par un tiers, un consommateur qui n'a pas exprimé préalablement son **consentement** ;
  - définition du consentement : « libre, spécifique, éclairée, univoque et révocable », par un **acte positif clair** ;
  - la **preuve** incombe au professionnel ;
  - exception : la sollicitation dans le cadre d'un **contrat en cours**, en rapport avec son objet, y compris des produits afférents ou complémentaires ;
  - **interdiction totale**, sauf contrat en cours, pour la rénovation énergétique, les énergies renouvelables et l'adaptation du logement au vieillissement ou au handicap ;
  - le professionnel qui **tire profit** d'appels illicites est **présumé responsable** ;
  - le contrat conclu à la suite d'un démarchage illicite est **nul**.
- `TEXTE` L.223-2 : obligation d'informer le consommateur, lors du recueil de son numéro, qu'aucun démarchage n'est possible sans consentement préalable. L.223-5 : exception pour les journaux et magazines. L.242-16 : amende jusqu'à 75 000 € / 375 000 €.
- `TEXTE` Décret n° 2026-662 du 23 juillet 2026, art. R.223-1 à R.223-4 :
  - **contenu obligatoire de la demande** : identité du professionnel ou du tiers, nature des biens ou services, **période ≤ 1 an**, possibilité de retrait à tout moment, accès à la preuve ;
  - **pas de reconduction tacite** ;
  - n'est pas un acte positif clair une mention prérédigée ni la poursuite de la navigation ;
  - preuve horodatée **conservée 3 ans**, remise gratuitement sur demande ;
  - **retrait** au moins aussi simple que le recueil, y compris **oralement** ;
  - rappel sur demande expresse possible sous 5 jours ouvrables (rénovation, adaptation du logement).

  Horaires (CNIL, art. D.223-9) : du lundi au vendredi, de 10 h à 13 h et de 14 h à 20 h, sauf accord spécifique.

**RGPD**

- `TEXTE` RGPD cons. 47 : la prospection peut relever de l'**intérêt légitime** (art. 6.1.f) lorsqu'aucun texte spécial n'impose le consentement (ex. courrier postal, B2B).
- `TEXTE` RGPD art. 21.2-21.3 : **droit d'opposition absolu** à la prospection. Une fois exercé, la personne ne doit plus être prospectée.
- `TEXTE` RGPD art. 14 : si les données n'ont pas été collectées auprès de la personne (enrichissement, achat, scraping), elle doit être informée, avec la **source** des données, **au plus tard lors de la première communication**, et au plus tard dans un délai d'un mois.

## Doctrine (CNIL, EDPB, CJUE)

- `DOCTRINE` **B2B par e-mail** (CNIL) :
  - pas de consentement préalable si le message est **en rapport avec la profession** de la personne (ex. un logiciel comptable proposé à un DAF) ;
  - la personne doit être informée à la collecte et pouvoir s'opposer dans chaque message ;
  - les adresses **génériques** (contact@, info@) ne sont pas des données de personnes physiques et sortent de L.34-5 ;
  - les **entrepreneurs individuels** et auto-entrepreneurs sont des personnes physiques, la règle B2B s'applique si le message est lié à leur activité.
- `DOCTRINE` **Téléphone** ([page CNIL](https://www.cnil.fr/fr/prospection-commerciale-par-telephone-hors-automate-dappel-quelles-sont-les-regles)) :
  - B2C : opt-in depuis le 11 août 2026, consentement par une **case non pré-cochée**, l'acceptation des CGU ne suffit pas ;
  - B2B : intérêt légitime possible si l'appel est en rapport avec la profession, avec information et opposition, y compris pour des numéros achetés ;
  - la prospection caritative ou politique n'entre pas dans le champ de L.223-1, mais l'information et l'opposition restent dues.
- `DOCTRINE` **Transmission à des partenaires et achat de fichiers** ([fiche CNIL](https://www.cnil.fr/fr/la-prospection-b-to-c-quelles-regles-pour-transmettre-des-donnees-des-partenaires)) :
  - pour l'e-mail, le SMS et le téléphone, un **consentement à la transmission** doit être recueilli à la collecte, avec une **liste exhaustive et à jour des partenaires** ;
  - le consentement donné pour un partenaire ne vaut que pour lui, sans transmission en cascade ;
  - selon les Tables Informatique et Libertés 2026, l'acheteur doit pouvoir **prouver** le consentement (art. 7.1) et **auditer** les courtiers, un engagement contractuel générique étant insuffisant.
- `DOCTRINE` **Scraping et enrichissement** : la CNIL a sanctionné **KASPR** (240 000 €, 5 décembre 2024). L'extension Chrome collectait les coordonnées de membres LinkedIn, y compris ceux qui avaient **restreint la visibilité** de leurs coordonnées. Manquements retenus :
  - base légale (au-delà des attentes raisonnables) ;
  - durée de conservation ;
  - information tardive (art. 14) ;
  - droit d'accès.

  L'injonction a été close en 2026 : la société a **supprimé sa base** et cessé toute collecte sur LinkedIn. Les [recommandations CNIL de 2024](https://www.cnil.fr/sites/cnil/files/2024-06/recommandations_reutilisateurs_donnees_publiees_sur_internet.pdf) rappellent qu'une donnée **publique n'est pas libre de droits** : il faut une base légale, respecter les CGU des plateformes, minimiser et informer. Les clients d'un courtier qui veulent prospecter par e-mail ou SMS doivent aussi disposer d'un **consentement**.
- `DOCTRINE` **Sanctions récentes** : en procédure simplifiée (juin à octobre 2026), **6 organismes** ont été sanctionnés pour prospection. Cas typiques : jeux-concours où l'acceptation des offres semblait obligatoire, transmission à des partenaires sans consentement valide.
- `DOCTRINE` **Pixels** : la recommandation CNIL du 12 mars 2026 précise que le consentement aux pixels est **indépendant** de celui requis pour l'envoi. Une prospection B2B licite peut donc exiger un consentement pour le **suivi d'ouverture** (voir [cookies-traceurs](cookies-traceurs.md)).
- `DOCTRINE` CJUE, **Inteligo Media** (C-654/23, 13 novembre 2025) : une adresse obtenue lors de la création d'un **compte gratuit** (modèle freemium) peut être regardée comme recueillie « dans le cadre d'une vente ». Lorsque les conditions de l'exception « clients » (art. 13.2 ePrivacy) sont réunies, il n'est pas nécessaire de chercher en plus une base légale de l'art. 6.1 RGPD. `INTERPRÉTATION` La portée est incertaine pour un service réellement gratuit, sans offre payante. Les conditions de l'exception (produits analogues, opposition dès la collecte et dans chaque message) restent intégralement requises.

## Interprétation et zones grises

- `INTERPRÉTATION` **Cold emailing B2B automatisé** (n8n/Make + Apollo/Dropcontact + lemlist) : il peut être licite si cinq conditions sont réunies :
  1. adresse nominative professionnelle ;
  2. message en lien direct avec la fonction (ciblage par poste, pas « toute la base ») ;
  3. intérêt légitime documenté (mise en balance) ;
  4. information art. 14 **dès le premier e-mail** : qui, pourquoi, source, droits, lien d'opposition ;
  5. **liste d'opposition** (suppression list) synchronisée entre tous les outils et campagnes.
- `ZONE GRISE` **Adresse « prénom.nom@entreprise » devinée par un outil de permutation ou d'enrichissement** :
  - lecture 1 : c'est une donnée personnelle, collectée sans que la personne puisse s'y attendre. Base fragile, surtout si la personne n'a jamais rendu son adresse publique ;
  - lecture 2 : en B2B, c'est un intérêt légitime admissible si l'information art. 14 est faite au premier contact et que l'opposition est immédiate.

  La sanction KASPR montre que les attentes raisonnables (paramètres de visibilité, CGU de la plateforme) pèsent lourd.
- `INTERPRÉTATION` **Scraping LinkedIn** (Phantombuster, extensions, scrapers maison) : il viole les CGU de LinkedIn. La CNIL tient compte des paramètres de visibilité et des attentes raisonnables. Risque élevé, à déconseiller pour constituer une base. Un usage **ponctuel, manuel et ciblé** (consulter un profil puis écrire à la personne) est différent d'une collecte massive automatisée.
- `ZONE GRISE` **SMS B2B** : la CNIL applique la même logique qu'à l'e-mail B2B (lien avec la profession), mais le numéro de mobile est souvent personnel. En cas de doute, il faut un consentement.
- `INTERPRÉTATION` **Téléphone B2B après le 11 août 2026** : L.223-1 protège le « consommateur ». Les professionnels restent sous le régime RGPD (intérêt légitime + opposition). Attention aux **entrepreneurs individuels** appelés sur leur mobile personnel pour une offre sans lien avec leur activité : ils peuvent être regardés comme des consommateurs.
- `INTERPRÉTATION` **Fichiers achetés avant le 11 août 2026** (numéros « nettoyés Bloctel ») : ils ne permettent **plus** de démarcher des consommateurs sans un consentement conforme au décret 2026-662.
- `INTERPRÉTATION` **Génération de messages par LLM** à partir de données enrichies (posts LinkedIn, actualités) : c'est un profilage qui alourdit la mise en balance de l'intérêt légitime et l'obligation de transparence. Il faut minimiser ce qui est envoyé au LLM. Voir [llm-et-donnees-personnelles](llm-et-donnees-personnelles.md).

## Concrètement pour un dev / une automatisation

- **Formulaire B2C** : une case **non pré-cochée par canal** (« Je souhaite recevoir les offres de X par e-mail », « … par SMS », « … être appelé par téléphone pendant 12 mois »). Case partenaires séparée, avec la liste des partenaires. Le consentement ne doit pas conditionner la participation à un jeu-concours.
- **Stocker la preuve** : horodatage, source (URL et version du formulaire), texte exact présenté, canal, IP ou identifiant si nécessaire. Pour le téléphone : la date de fin de validité (≤ 12 mois) et un **job planifié** qui empêche les appels après expiration.
- **Exception « clients »** : n'envoyer qu'aux personnes ayant **acheté** (pas aux simples prospects), sur des produits analogues, avec une case d'opposition au checkout. Désinscription dans chaque message.
- **Workflow d'enrichissement + séquence** (n8n : Google Sheet → Dropcontact/Apollo → LLM → lemlist) :
  - filtrer les adresses génériques et personnelles (gmail, outlook…) vers un traitement distinct ;
  - vérifier la **liste d'opposition globale** avant chaque envoi (nœud de déduplication + data table « opt-out ») ;
  - premier message avec les mentions art. 14 : identité, finalité, **source des données**, droits et lien d'opposition en un clic ;
  - **désactiver le suivi d'ouverture et de clics**, sauf consentement ;
  - durée de conservation des prospects inactifs : la CNIL retient **3 ans** à compter du dernier contact émanant du prospect ;
  - ne pas laisser les données dans l'historique d'exécution au-delà du nécessaire (voir [automatisation-bonnes-pratiques](automatisation-bonnes-pratiques.md)).
- **Désinscription** : un webhook « unsubscribe » propage l'opposition à **tous** les outils (CRM, ESP, outil de séquence, tableur) en moins de quelques jours. On garde une trace minimale (e-mail haché) pour ne plus prospecter.
- **Téléphone B2C** : dans le CRM, un champ `phone_consent_until` obligatoire. Pas d'export vers un centre d'appels sans ce champ. Le prestataire d'appels (« tiers agissant pour son compte ») doit pouvoir produire la preuve.

## Signaux d'alerte à repérer dans un audit

- Case « J'accepte de recevoir des offres » **pré-cochée**, ou fusionnée avec l'acceptation des CGU.
- Formules « En vous inscrivant, vous acceptez de recevoir nos communications et celles de nos partenaires » sans case dédiée ni liste de partenaires.
- Jeu-concours dont la participation est conditionnée à l'acceptation des offres commerciales.
- Absence de lien de désinscription, ou désinscription qui exige une connexion ou la ressaisie de l'adresse.
- Expéditeur masqué, objet trompeur (« Re: notre échange » pour un premier contact).
- Workflow qui appelle des API d'enrichissement (`api.dropcontact.io`, `api.apollo.io`, `api.lusha.com`, `api.kaspr.io`, Phantombuster, scraping de `linkedin.com`), puis envoie directement des e-mails sans filtre d'opposition.
- Envois B2C (adresses gmail, hotmail…) depuis une séquence de cold emailing « B2B ».
- Paramètres `trackOpens` / `trackClicks` activés dans lemlist, Brevo, Mailchimp ou SendGrid pour des prospects sans consentement.
- Import CSV « fichier acheté » sans colonne de preuve du consentement ni nom du collecteur.
- Démarchage téléphonique B2C après le 11 août 2026 sur la base de Bloctel, ou d'un consentement de plus de 12 mois, ou sans preuve.
- Appels hors créneaux (week-end, avant 10 h, après 20 h).
- Pas de durée de conservation des prospects (bases de plus de 3 ans sans contact).

## Questions à poser pour trancher

1. Le destinataire est-il un **particulier** ou un **professionnel** contacté en rapport avec sa fonction ?
2. Quel **canal** : e-mail, SMS, téléphone humain, automate, courrier postal ?
3. Comment les coordonnées ont-elles été obtenues : auprès de la personne, lors d'un achat, d'un partenaire, d'un courtier, par scraping ou enrichissement ?
4. Existe-t-il une **preuve** du consentement (texte, date, source, canal, partenaires) ? Est-elle encore valide (12 mois pour le téléphone) ?
5. Si l'exception « clients » est invoquée : y a-t-il eu une vente ou une prestation ? Les produits sont-ils analogues ? L'opposition a-t-elle été offerte à la collecte ?
6. L'information art. 14 (source des données) est-elle donnée au premier contact ?
7. L'opposition est-elle propagée à tous les outils et respectée dans toutes les campagnes ?
8. Les e-mails contiennent-ils des pixels ou des liens traçants ? Sur quelle base ?
9. Les données sont-elles envoyées à un LLM pour personnaliser les messages ? Que contient le prompt ?

## Sources

- CPCE art. L.34-5 : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042155961 (texte intégral : [../droit-fr/cpce-l34-5.md](../droit-fr/cpce-l34-5.md))
- Code de la consommation, art. L.223-1 à L.223-7 : https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006069565/LEGISCTA000032221441/
- Code de la consommation, art. L.242-16 : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042155954
- Décret n° 2026-662 du 23 juillet 2026 : https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054483939
- CNIL, prospection par téléphone : https://www.cnil.fr/fr/prospection-commerciale-par-telephone-hors-automate-dappel-quelles-sont-les-regles
- CNIL, prospection par courrier électronique : https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique
- CNIL, transmission à des partenaires : https://www.cnil.fr/fr/la-prospection-b-to-c-quelles-regles-pour-transmettre-des-donnees-des-partenaires
- CNIL, réutilisateurs de données publiées sur Internet (2024) : https://www.cnil.fr/sites/cnil/files/2024-06/recommandations_reutilisateurs_donnees_publiees_sur_internet.pdf
- CNIL, sanction KASPR : https://www.cnil.fr/fr/aspiration-de-donnees-sanction-de-240-000-euros-lencontre-de-la-societe-kaspr ; clôture : https://www.cnil.fr/en/closure-order-issued-against-kaspr
- CNIL, sanctions simplifiées 2026 : https://www.cnil.fr/fr/38-sanctions-simplifiees
- CNIL, pixels de suivi : https://www.cnil.fr/fr/recommandation-pixel-suivi-courriels
- CNIL, Tables Informatique et Libertés 2026 : https://www.cnil.fr/sites/default/files/2026-03/tables_il.pdf
- RGPD art. 6, 14, 21, cons. 47 : https://eur-lex.europa.eu/eli/reg/2016/679/oj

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

---

# LLM et données personnelles (API, prompts, RAG, agents, logs)

## L'essentiel

- Envoyer un prompt contenant un nom, un e-mail, un CV, un ticket client ou une transcription à une API LLM, c'est **communiquer des données personnelles à un sous-traitant** (art. 28). Il faut un **DPA**, l'encadrement des **transferts** hors UE, une **base légale** pour la finalité, et l'information des personnes.
- Vérifier pour chaque fournisseur, dans [knowledge/vendors/](../vendors/), quatre points :
  - **pas d'entraînement** sur les données (par défaut sur les offres API et entreprise des grands fournisseurs, à vérifier) ;
  - **durée de rétention** (souvent 30 jours de logs anti-abus, sauf **ZDR** sur demande) ;
  - **région de traitement** (UE possible chez plusieurs fournisseurs, sous conditions) ;
  - liste des sous-traitants ultérieurs.
- Les données ne sont pas seulement chez le fournisseur du LLM. Elles sont aussi dans les **logs d'exécution n8n/Make** (n8n garde par défaut **toutes** les exécutions réussies pendant **14 jours**), dans la **mémoire** des agents, dans les **vector stores** (RAG), les caches et les alertes d'erreur.
- **Minimiser et pseudonymiser avant l'appel** : n'envoyer que les champs utiles, remplacer les identifiants par des jetons, et réidentifier après la réponse, côté serveur.
- **Exactitude (art. 5.1.d)** : un LLM qui « invente » des faits sur une personne (score, antécédent, citation) produit une donnée inexacte. Il faut une relecture humaine et ne jamais écrire une sortie de LLM dans un dossier sans validation.
- **Droits des personnes** : accès, rectification et effacement doivent pouvoir s'exercer sur les prompts stockés, les sorties, la mémoire et les embeddings. Il faut donc **pouvoir retrouver et supprimer par personne**.
- Données **sensibles** (santé, opinions…) ou **mineurs** : AIPD quasi systématique, fournisseur UE avec rétention nulle, voire modèle local. Santé = [HDS](donnees-sante-hds.md).
- Si le LLM **décide** (tri de candidatures, scoring, refus) : art. 22 RGPD, et possiblement **haut risque** au sens de l'AI Act (annexe III). S'il **converse** avec des personnes : transparence au titre de l'**art. 50 de l'AI Act**.

## En un coup d'œil : signaux d'alerte

Détail dans la section « Signaux d'alerte à repérer dans un audit » plus bas.

- Prompt qui mappe `{{ JSON.stringify($json) }}` ou des champs `email`, `phone`, `cv`, `transcript` → données non minimisées (« Préparer le prompt »).
- Workflow LLM sans `saveDataSuccessExecution: "none"` → prompts et réponses conservés 14 jours par défaut dans n8n (« Configurer n8n »).
- Mémoire d'agent avec un `sessionKey` égal à un e-mail ou un téléphone, sans TTL → conservation illimitée et identifiante (« Mémoire d'agent »).
- Vector store alimenté par des CV, tickets ou e-mails, sans métadonnée de personne → effacement impossible (« RAG »).
- Compte grand public (ChatGPT Plus, clé API personnelle) pour des données clients → pas de DPA (« Choisir le fournisseur »).
- Prompt qui demande d'« évaluer », « scorer » ou « rejeter » des candidats ou des clients → art. 22 RGPD et haut risque AI Act (« Sorties »).
- Chatbot public sans mention « assistant IA » → AI Act art. 50 (« Transparence » et [ai-act-transparence](ai-act-transparence.md)).

## Ce que disent les textes

- `TEXTE` RGPD art. 28 : le responsable ne recourt qu'à des sous-traitants présentant des **garanties suffisantes**. Un contrat fixe l'objet, la durée, la nature et la finalité du traitement, les instructions documentées, la confidentialité, la sécurité, les sous-traitants ultérieurs, l'assistance pour les droits, et la **suppression ou restitution** en fin de contrat.
- `TEXTE` RGPD art. 5.1.c (minimisation), 5.1.d (exactitude : « exactes et, si nécessaire, tenues à jour »), 5.1.e (limitation de la conservation), 25 (protection des données dès la conception et **par défaut**), 32 (sécurité, dont **pseudonymisation** et chiffrement).
- `TEXTE` RGPD art. 4.5 : la **pseudonymisation** est un traitement tel que les données ne peuvent plus être attribuées à une personne sans informations supplémentaires conservées séparément. Des données pseudonymisées restent des données personnelles pour le responsable qui détient la clé (cons. 26).
- `TEXTE` RGPD art. 44-46 : un transfert hors EEE exige une décision d'adéquation (dont le **Data Privacy Framework** pour les entreprises américaines certifiées) ou des garanties appropriées (clauses contractuelles types + analyse d'impact du transfert).
- `TEXTE` RGPD art. 22 : droit de ne pas faire l'objet d'une décision **fondée exclusivement** sur un traitement automatisé produisant des effets juridiques ou significatifs, sauf exceptions, avec des garanties (intervention humaine, contestation).
- `TEXTE` RGPD art. 35 : une AIPD est requise pour un traitement susceptible d'engendrer un risque élevé. La liste CNIL vise notamment l'usage innovant, les données sensibles à grande échelle et le profilage.
- `TEXTE` AI Act art. 50.1 : les fournisseurs veillent à ce que les systèmes d'IA destinés à **interagir directement** avec des personnes les informent qu'elles interagissent avec une IA (sauf évidence). L'art. 50.2 impose le **marquage** des contenus de synthèse. Ces obligations sont applicables depuis le 2 août 2026 (art. 113) ; pour les systèmes génératifs mis sur le marché avant cette date, le marquage de l'art. 50.2 est exigé depuis le 2 décembre 2026 (art. 111.4, issu du règlement (UE) 2026/1744). Voir les fiches AI Act.

## Doctrine (CNIL, EDPB, CJUE)

- `DOCTRINE` **EDPB, avis 28/2024 (17 décembre 2024)** :
  - un modèle d'IA entraîné sur des données personnelles n'est **anonyme** que si la probabilité d'extraire des données d'entraînement, ou d'en obtenir par des requêtes, est **négligeable**. Le seuil est élevé et s'apprécie au cas par cas ;
  - l'**intérêt légitime** peut fonder le développement ou le déploiement, après le test en trois étapes (intérêt réel, nécessité, mise en balance avec les attentes raisonnables) ;
  - un modèle développé **illicitement** peut entacher la licéité de son **déploiement**, sauf anonymisation effective. Le déployeur doit faire des **vérifications raisonnables** sur l'origine du modèle.
- `DOCTRINE` **EDPB, Guidelines 02/2026 (anonymisation) et 03/2026 (web scraping pour l'IA générative)**, adoptées en juillet 2026 et soumises à consultation jusqu'au 30 octobre 2026 :
  - critères d'anonymat : **pas d'individualisation, pas de corrélation, pas d'inférence** ;
  - les modèles sont analysés au regard des attaques par extraction ou inférence d'appartenance.

  Versions finales attendues.
- `DOCTRINE` **CJUE, CEPD c/ CRU (SRB), C-413/23 P, 4 septembre 2025** : des données pseudonymisées transmises à un tiers peuvent **ne pas être personnelles pour ce destinataire**, s'il n'a pas de moyens raisonnables de réidentifier. Elles restent personnelles pour l'émetteur, qui doit informer les personnes **au moment de la collecte**. `INTERPRÉTATION` C'est un argument pour pseudonymiser avant l'appel LLM, mais pas un passe-droit : le responsable reste soumis au RGPD.
- `DOCTRINE` **CNIL, fiches pratiques IA** (2024-2025) : base légale (intérêt légitime possible avec garanties), minimisation, information, **droits des personnes** (identifier les données dans le modèle ou dans les sorties, filtres de sortie, ré-entraînement), sécurité, annotation, statut du modèle.
- `DOCTRINE` **CNIL, Q&R sur l'usage d'une IA générative** :
  - privilégier un déploiement **local / on-premise** ou maîtrisé dès qu'on fournit des données personnelles ou sensibles, par exemple pour alimenter un **RAG** ;
  - avec une API, le fournisseur garde une large maîtrise ;
  - le déployeur qui connecte le système à sa propre base de connaissances reste **responsable** des traitements de cette base.
- `DOCTRINE` **CNIL / CIANum, note sur l'IA agentique (2026)** : les agents restent pleinement soumis au RGPD. La note recommande une **mémoire cloisonnée** par agent ou utilisateur, l'**expiration automatique** de la mémoire et une **traçabilité** des actions et décisions.

## Interprétation et zones grises

- `INTERPRÉTATION` **Qualification du fournisseur de LLM** : via l'API, avec engagement de non-réutilisation, c'est un **sous-traitant** pour l'inférence. Il devient **responsable de traitement** pour ses propres finalités : entraînement s'il est activé, abus et sécurité, obligations légales. Les offres grand public (ChatGPT, Claude.ai ou Gemini en compte personnel) n'offrent en général pas ce cadre : elles sont **à proscrire** pour des données de tiers.
- `ZONE GRISE` **Rétention anti-abus de 30 jours** (OpenAI par défaut, Anthropic selon ses conditions commerciales, etc.) :
  - lecture 1 : c'est acceptable si c'est encadré par le DPA et si la durée est connue et justifiée ;
  - lecture 2 : pour des données sensibles, c'est un stockage chez un tiers qui impose ZDR, région UE et, pour la santé, l'HDS.

  La ZDR est généralement **sur demande et approbation**, et certains endpoints ou fonctionnalités en sont exclus (fichiers, Assistants/Responses avec état, certains modèles).
- `ZONE GRISE` **Résidence UE** :
  - OpenAI : projets avec résidence européenne (`eu.api.openai.com`), région fixée à la création du projet, seulement pour certains modèles ou endpoints ;
  - Azure OpenAI et Bedrock : déploiements « Data Zone EU » ou région UE ;
  - Mistral (La Plateforme) : siège et hébergement UE ;
  - Make : la **zone EU1/EU2 ne garantit pas** un traitement UE pour ses fonctions IA. D'après sa documentation (août 2026), les modèles OpenAI du « Make AI Provider », Maia et la recherche web sont traités **aux États-Unis**. Avec vos propres clés, la garantie UE de Make ne s'applique plus.

  Le stockage dans l'UE n'exclut pas l'accès par une maison mère soumise au droit d'un pays tiers.
- `INTERPRÉTATION` **Embeddings et vector stores** : un embedding calculé à partir d'un texte contenant des données personnelles reste en principe une **donnée personnelle**. Le chunk source est souvent stocké à côté (métadonnée `text`), et des attaques par inversion ou inférence sont documentées. Cohérent avec les critères EDPB 02/2026. Conséquences :
  - base légale ;
  - durée de conservation ;
  - sécurité ;
  - **suppression ciblée** (garder `person_id` ou `doc_id` dans les métadonnées pour pouvoir supprimer) ;
  - pas de documents RH ou santé dans un index partagé sans contrôle d'accès par document.
- `INTERPRÉTATION` **Mémoire des agents** (n8n « Simple Memory », Postgres/Redis Chat Memory, Zep, threads persistants) : c'est un **stockage de conversations**. Il faut une durée de conservation (TTL), un cloisonnement par utilisateur (`sessionId` non devinable), l'information de l'utilisateur et un mécanisme de purge.
- `INTERPRÉTATION` **Logs d'exécution** : chaque exécution n8n ou Make enregistrée contient le **prompt complet et la réponse**. C'est souvent le plus gros « entrepôt » de données personnelles d'une automatisation IA, et il est oublié du registre. Voir [automatisation-bonnes-pratiques](automatisation-bonnes-pratiques.md).
- `ZONE GRISE` **Droit d'effacement ou de rectification « dans le modèle »** : pour un modèle tiers non entraîné sur vos données, la demande porte sur **vos** traitements (prompts, sorties stockées, mémoire, index). Pour un modèle **fine-tuné** sur des données personnelles :
  - lecture 1 : il faut pouvoir réentraîner ou « désapprendre » ;
  - lecture 2 (CNIL) : on peut s'appuyer, selon la proportionnalité, sur des **filtres de sortie**, en documentant la limite technique.

  Préférer le RAG (suppression facile) au fine-tuning sur des données personnelles.
- `INTERPRÉTATION` **Hallucinations sur des personnes** (ex. un agent qui résume un candidat, un client ou un patient) : c'est un risque d'inexactitude (art. 5.1.d) et de décision fondée sur des données fausses. Mesures :
  - sources citées (RAG) et consigne « réponds uniquement à partir du contexte » ;
  - relecture humaine ;
  - pas de génération de faits biographiques sans source ;
  - possibilité de rectification.

  Des plaintes ont visé des fournisseurs pour des informations fausses générées sur des personnes (ex. plainte de l'association noyb contre OpenAI).
- `INTERPRÉTATION` **Outils (function calling, MCP) donnés à un agent** : chaque outil élargit l'accès aux données (CRM, e-mail, Drive). On applique le moindre privilège, avec des credentials dédiés en lecture seule quand c'est possible, une journalisation des appels, et une validation humaine avant toute action irréversible (envoi, suppression).

## Concrètement pour un dev / une automatisation

**Choisir le fournisseur** (détails dans [knowledge/vendors/](../vendors/))

- Il faut un DPA signé ou intégré, pas d'entraînement, une durée de rétention connue, une région UE si possible, et un transfert encadré (DPF ou CCT).
- Options courantes : Mistral (La Plateforme, UE), Azure OpenAI en déploiement Data Zone EU, AWS Bedrock en région UE, projet OpenAI à résidence européenne, Anthropic via un fournisseur cloud en région UE. Pour les données les plus sensibles : un modèle open-weight hébergé dans votre infrastructure (Ollama, vLLM) ou sur un cloud HDS pour la santé.
- Ne pas utiliser de comptes grand public ni de clés API personnelles pour des données clients.

**Préparer le prompt (minimisation et pseudonymisation)**

- N'envoyer que les champs nécessaires. Ex. pour classer un ticket : le texte du ticket **sans** signature, e-mail, téléphone ni numéro de client.
- Pseudonymiser avant l'appel (expressions régulières pour e-mails, téléphones, IBAN, NIR ; NER pour les noms : Presidio, spaCy, ou un modèle local), avec une table de correspondance gardée côté serveur et une **réidentification après** la réponse.
- Ne jamais mettre de données personnelles dans le **system prompt** partagé ou dans des exemples few-shot réels.

**Configurer n8n**

- `EXECUTIONS_DATA_SAVE_ON_SUCCESS=none`, ou réglage du workflow « Save successful production executions » = *Do not save*.
- Activer **« Redact production execution data »** sur les workflows LLM.
- Garder `EXECUTIONS_DATA_PRUNE=true` avec `EXECUTIONS_DATA_MAX_AGE` court (ex. `72` heures au lieu de 336).
- Les sous-workflows ont leurs propres réglages.

**Configurer Make**

- Activer **« Keep data confidential »** sur les scénarios qui traitent des prompts.
- Ne pas stocker les conversations dans des Data stores sans TTL.
- Vérifier la zone de l'organisation et la région réelle du fournisseur IA.

**RAG**

- Index séparés par niveau de sensibilité ou par client, filtrage par droits d'accès au moment de la recherche.
- Métadonnées `source_id`, `person_id` et `expires_at` pour pouvoir supprimer.
- Purge planifiée.
- Ne pas indexer des boîtes mail entières « au cas où ».

**Mémoire d'agent**

- TTL (ex. 30 jours), `sessionId` aléatoire, cloisonnement par utilisateur.
- Commande ou endpoint de purge.
- Mention dans l'information des utilisateurs.

**Sorties**

- Valider avant écriture dans un système de référence (CRM, SIRH, dossier) et marquer « généré par IA ».
- Pas de décision automatique défavorable sans intervention humaine (art. 22).

**Transparence**

- Mention « vous échangez avec un assistant IA » (AI Act art. 50) et politique de confidentialité indiquant le fournisseur, la finalité, la rétention et les transferts.

**AIPD** si : données sensibles, profilage ou évaluation de personnes, grande échelle, personnes vulnérables, ou décision automatisée.

## Signaux d'alerte à repérer dans un audit

- Nœuds `@n8n/n8n-nodes-langchain.lmChatOpenAi`, `lmChatAnthropic`, `openAi`, `agent`, ou modules Make `openai-gpt-3`, `anthropic-claude`, dont l'entrée contient `{{$json.email}}`, `name`, `phone`, `cv`, `transcript`, `body` complet d'e-mail.
- Nœud HTTP Request vers `api.openai.com`, `api.anthropic.com`, `generativelanguage.googleapis.com` ou `api.mistral.ai` avec un corps qui mappe tout l'item (`{{ JSON.stringify($json) }}`).
- Workflow sans réglage `saveDataSuccessExecution: "none"`, ou instance avec `EXECUTIONS_DATA_PRUNE=false` ou `EXECUTIONS_DATA_MAX_AGE` très élevé.
- Scénario Make traitant des prompts sans « Keep data confidential ».
- Mémoire `memoryPostgresChat`, `memoryRedisChat` ou `memoryBufferWindow` avec un `sessionKey` prévisible (e-mail, numéro de téléphone) et sans TTL.
- Vector store (`vectorStorePinecone`, `vectorStoreQdrant`, `vectorStoreSupabase`, `vectorStorePGVector`…) alimenté par des CV, tickets, e-mails ou dossiers, sans métadonnée permettant la suppression.
- Clé API personnelle, compte « ChatGPT Plus » ou extension de navigateur utilisée pour des données clients.
- Sortie LLM écrite directement dans un CRM ou SIRH, ou envoyée au client, sans validation humaine.
- Prompt qui demande d'« évaluer », « scorer », « classer » ou « rejeter » des candidats, clients ou élèves (art. 22 et AI Act annexe III).
- Chatbot public sans mention IA.
- Fine-tuning sur des tickets, e-mails ou dossiers réels.
- Erreurs LLM routées vers Slack avec le prompt complet.

## Questions à poser pour trancher

1. Quelles données personnelles entrent dans le prompt, le contexte RAG ou la mémoire ? Y a-t-il des données sensibles, des données de mineurs ou un NIR ?
2. Quel fournisseur, quelle offre (API, entreprise, grand public), quel DPA ? Entraînement désactivé ? Rétention ? ZDR ? Région ?
3. Les données sont-elles transférées hors EEE ? Sur quelle base (DPF, CCT) ?
4. Où les prompts et réponses sont-ils stockés (logs n8n/Make, base, mémoire, vector store, observabilité type Langfuse), et combien de temps ?
5. Peut-on pseudonymiser ou réduire le contexte sans perdre la fonction ?
6. La sortie sert-elle à **décider** quelque chose sur une personne ? Y a-t-il une intervention humaine réelle ?
7. Les personnes sont-elles informées (politique de confidentialité, mention IA) ?
8. Comment traite-t-on une demande d'accès ou d'effacement sur l'ensemble de la chaîne ?
9. Le cas d'usage relève-t-il d'un domaine à haut risque de l'AI Act (emploi, éducation, crédit, santé…) ?

## Sources

- RGPD : https://eur-lex.europa.eu/eli/reg/2016/679/oj
- AI Act (règlement (UE) 2024/1689) : https://eur-lex.europa.eu/eli/reg/2024/1689/oj
- EDPB, avis 28/2024 : https://edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf
- EDPB, Guidelines 02/2026 Anonymisation : https://www.edpb.europa.eu/public-consultations/guidelines-022026-on-anonymisation_en
- EDPB, Guidelines 03/2026 web scraping : https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_2020603_webscraping_v1_en_0.pdf
- CJUE C-413/23 P (SRB) : https://curia.europa.eu/juris/liste.jsf?num=C-413/23
- CNIL, fiches pratiques IA : https://www.cnil.fr/fr/les-fiches-pratiques-ia
- CNIL, Q&R IA générative : https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative
- CNIL, droits des personnes et IA : https://www.cnil.fr/fr/ia-respecter-lexercice-des-droits-des-personnes
- CNIL / CIANum, IA agentique (2026) : https://www.cnil.fr/sites/default/files/2026-07/ia-cianum-cnil.pdf
- OpenAI, Your data : https://developers.openai.com/api/docs/guides/your-data
- Anthropic, API and data retention : https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
- Make, AI providers and data zones : https://help.make.com/ai-providers-and-data-zones-in-make
- n8n, variables d'environnement des exécutions : https://docs.n8n.io/hosting/configuration/environment-variables/executions/
- n8n, workflow settings : https://docs.n8n.io/workflows/settings/

---

# Textes français

# CPCE art. L.34-5 – prospection directe par voie électronique

Textes reproduits depuis Légifrance (version en vigueur au 5 décembre 2026). Les textes législatifs sont librement réutilisables. Seule la version publiée sur Légifrance fait foi.

## Code des postes et des communications électroniques, article L.34-5

[Légifrance – LEGIARTI000042155961](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042155961) · En vigueur depuis le 26 juillet 2020 (modifié par la loi n° 2020-901 du 24 juillet 2020, art. 8) · Transpose l'art. 13 de la directive 2002/58/CE

> Est interdite la prospection directe au moyen de système automatisé de communications électroniques au sens du 6° de l'article L. 32, d'un télécopieur ou de courriers électroniques utilisant les coordonnées d'une personne physique, abonné ou utilisateur, qui n'a pas exprimé préalablement son consentement à recevoir des prospections directes par ce moyen.
>
> Pour l'application du présent article, on entend par consentement toute manifestation de volonté libre, spécifique et informée par laquelle une personne accepte que des données à caractère personnel la concernant soient utilisées à fin de prospection directe.
>
> Constitue une prospection directe l'envoi de tout message destiné à promouvoir, directement ou indirectement, des biens, des services ou l'image d'une personne vendant des biens ou fournissant des services. Pour l'application du présent article, les appels et messages ayant pour objet d'inciter l'utilisateur ou l'abonné à appeler un numéro surtaxé ou à envoyer un message textuel surtaxé relèvent également de la prospection directe.
>
> Toutefois, la prospection directe par courrier électronique est autorisée si les coordonnées du destinataire ont été recueillies auprès de lui, dans le respect des dispositions de la loi n° 78-17 du 6 janvier 1978 relative à l'informatique, aux fichiers et aux libertés, à l'occasion d'une vente ou d'une prestation de services, si la prospection directe concerne des produits ou services analogues fournis par la même personne physique ou morale, et si le destinataire se voit offrir, de manière expresse et dénuée d'ambiguïté, la possibilité de s'opposer, sans frais, hormis ceux liés à la transmission du refus, et de manière simple, à l'utilisation de ses coordonnées au moment où elles sont recueillies et chaque fois qu'un courrier électronique de prospection lui est adressé au cas où il n'aurait pas refusé d'emblée une telle exploitation.
>
> Dans tous les cas, il est interdit d'émettre, à des fins de prospection directe, des messages au moyen de système automatisé de communications électroniques au sens du 6° de l'article L. 32, télécopieurs et courriers électroniques, sans indiquer de coordonnées valables auxquelles le destinataire puisse utilement transmettre une demande tendant à obtenir que ces communications cessent sans frais autres que ceux liés à la transmission de celle-ci. Il est également interdit de dissimuler l'identité de la personne pour le compte de laquelle la communication est émise et de mentionner un objet sans rapport avec la prestation ou le service proposé.
>
> La Commission nationale de l'informatique et des libertés veille, pour ce qui concerne la prospection directe utilisant les coordonnées d'un abonné ou d'une personne physique, au respect des dispositions du présent article en utilisant les compétences qui lui sont reconnues par la loi n° 78-17 du 6 janvier 1978 précitée. A cette fin, elle peut notamment recevoir, par tous moyens, les plaintes relatives aux manquements aux dispositions du présent article.
>
> Les manquements aux dispositions du présent article sont recherchés et constatés par les agents mentionnés aux articles L. 511-3 et L. 511-21 du code de la consommation, dans les conditions prévues à l'article L. 511-5 du même code.
>
> Sous réserve qu'il n'ait pas été fait application de l'article L. 36-11 et en vue d'assurer la protection du consommateur, les manquements au présent article sont sanctionnés par une amende administrative, prononcée par l'autorité administrative chargée de la concurrence et de la consommation dans les conditions prévues au chapitre II du titre II du livre V du code de la consommation, dont le montant ne peut excéder 75 000 € pour une personne physique et 375 000 € pour une personne morale.
>
> Lorsque l'autorité mentionnée au huitième alinéa du présent article a prononcé une amende administrative en application du même présent article, l'autorité mentionnée à l'article L. 36-11 veille, si elle prononce à son tour une sanction, à ce que le montant global des sanctions prononcées contre la même personne à raison des mêmes faits n'excède pas le maximum légal le plus élevé.
>
> Un décret en Conseil d'Etat précise en tant que de besoin les conditions d'application du présent article, notamment eu égard aux différentes technologies utilisées.

**Note Légifrance (QPC)** : par une décision n° 2026-1210 QPC du 25 juin 2026, le Conseil constitutionnel a déclaré contraires à la Constitution les **sixième, huitième et avant-dernier alinéas** de l'article L. 34-5, dans leur rédaction issue de la loi n° 2020-901 du 24 juillet 2020. Ces alinéas portent sur la compétence de la CNIL, l'amende administrative DGCCRF et le plafonnement du cumul. **L'abrogation est reportée au 31 octobre 2027.** Jusqu'à une nouvelle loi ou jusqu'à cette date, des poursuites ne peuvent être engagées ou continuées sur le fondement de L. 34-5 par l'une des autorités compétentes lorsque des premières poursuites ont déjà été engagées pour les mêmes faits et contre la même personne devant une autre de ces autorités, ou lorsque la personne a déjà été définitivement sanctionnée. *Les règles de fond (alinéas 1 à 5) ne sont pas affectées.*

### Lecture rapide pour un dev

| Alinéa | Contenu | Conséquence pratique |
|---|---|---|
| 1 | Consentement préalable pour la prospection par e-mail, SMS, automate ou fax vers une **personne physique** | Case non pré-cochée par canal, preuve |
| 2 | Définition du consentement | Libre, spécifique, informé (lire avec RGPD art. 4.11 et 7) |
| 3 | Définition de la prospection directe | Inclut la promotion de « l'image » d'une entreprise (ex. newsletter de marque) |
| 4 | Exception « clients / produits analogues » | Uniquement après une vente ou une prestation, même entreprise, opposition à la collecte **et** dans chaque message |
| 5 | Mentions obligatoires dans tous les cas | Désinscription valable et gratuite, identité de l'émetteur, objet non trompeur |
| 6 à 10 | Contrôle et sanctions (CNIL, DGCCRF) | Alinéas 6, 8 et avant-dernier jugés inconstitutionnels, abrogation reportée au 31 octobre 2027 |

*La règle « B2B » (pas de consentement si le message est en rapport avec la profession) n'est **pas** écrite dans le texte : c'est la doctrine de la CNIL. Voir [../themes/prospection-commerciale.md](../themes/prospection-commerciale.md).*

---

## Textes liés : démarchage téléphonique (Code de la consommation)

### Article L.223-1

[Légifrance – section L.223-1 à L.223-7](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006069565/LEGISCTA000032221441/) · En vigueur depuis le **11 août 2026** (modifié par la loi n° 2025-594 du 30 juin 2025, art. 13)

> Il est interdit de démarcher par téléphone, directement ou par l'intermédiaire d'un tiers agissant pour son compte, un consommateur qui n'a pas exprimé préalablement son consentement à faire l'objet de prospections commerciales par ce moyen.
>
> Pour l'application du présent article, on entend par consentement toute manifestation de volonté libre, spécifique, éclairée, univoque et révocable par laquelle une personne accepte, par un acte positif clair, que des données à caractère personnel la concernant soient utilisées à des fins de prospection commerciale par voie téléphonique.
>
> Il appartient au professionnel d'apporter la preuve que le consentement du consommateur a été recueilli dans les conditions prévues au deuxième alinéa.
>
> L'interdiction prévue au premier alinéa n'est pas applicable lorsque la sollicitation intervient dans le cadre de l'exécution d'un contrat en cours et a un rapport avec l'objet de ce contrat, y compris lorsqu'il s'agit de proposer au consommateur des produits ou des services afférents ou complémentaires à l'objet du contrat en cours ou de nature à améliorer ses performances ou sa qualité.
>
> Toute prospection commerciale de consommateurs par des professionnels, par voie téléphonique, ayant pour objet l'offre de prestations de service, la vente d'équipements ou la réalisation de travaux pour des logements en vue de leur adaptation au vieillissement ou au handicap ou de la réalisation d'économies d'énergie ou de la production d'énergies renouvelables est interdite, à l'exception des sollicitations intervenant dans le cadre de l'exécution d'un contrat en cours au sens du quatrième alinéa du présent article.
>
> Un décret, pris après avis du Conseil national de la consommation, détermine les jours et horaires ainsi que la fréquence auxquels la prospection commerciale par voie téléphonique peut avoir lieu lorsqu'elle est autorisée en application du présent article. Toutefois, le professionnel peut solliciter le consommateur en dehors des jours et horaires prévus par le décret si le consommateur consent explicitement à être appelé à une date et à un horaire précisément spécifiés et que le professionnel peut en attester.
>
> Les professionnels respectent un code de bonnes pratiques qui détermine les règles déontologiques applicables au démarchage téléphonique. Ce code de bonnes pratiques, rendu public, est élaboré par les professionnels opérant dans le secteur de la prospection commerciale par voie téléphonique. Il est, en tant que de besoin, précisé par décret.
>
> Tout professionnel ayant tiré profit de sollicitations commerciales de consommateurs réalisées par voie téléphonique en violation des dispositions du présent article est présumé responsable du non-respect de ces dispositions, sauf s'il démontre qu'il n'est pas à l'origine de leur violation.
>
> Tout contrat conclu avec un consommateur à la suite d'un démarchage téléphonique réalisé en violation des dispositions du présent article est nul.
>
> Les modalités d'application du présent article sont précisées par décret en Conseil d'Etat.

### Article L.223-2

En vigueur depuis le 11 août 2026

> Lorsqu'un professionnel recueille les données téléphoniques d'un consommateur, il informe celui-ci que toute sollicitation téléphonique effectuée à des fins commerciales, sauf si elle intervient dans le cadre de l'exécution d'un contrat en cours au sens du quatrième alinéa de l'article L. 223-1, suppose son consentement préalable. Lorsque ce recueil de données téléphoniques se fait à l'occasion de la conclusion d'un contrat, le contrat mentionne, de manière claire et compréhensible, qu'il est interdit de démarcher par téléphone un consommateur sans son consentement préalable.

### Article L.223-5

En vigueur depuis le 11 août 2026

> L'interdiction prévue à l'article L. 223-1 ne s'applique pas à la prospection en vue de la fourniture de journaux, de périodiques ou de magazines.
>
> Un décret, pris après avis du Conseil national de la consommation, détermine les jours et horaires ainsi que la fréquence auxquels cette prospection est autorisée.

*Les art. L.223-3 (interdiction de vendre des fichiers de personnes inscrites sur Bloctel) et L.223-4 (organisme gestionnaire de la liste d'opposition) sont **abrogés depuis le 11 août 2026**.*

### Article L.223-7

En vigueur depuis le 1er juillet 2016

> Les conditions de la prospection directe au moyen d'un automate d'appel, d'un télécopieur ou d'un courrier électronique sont prévues à l'article L. 34-5 du code des postes et des communications électroniques.

### Article L.242-16 (sanction)

[Légifrance – LEGIARTI000042155954](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042155954) · En vigueur depuis le 26 juillet 2020

> Tout manquement aux dispositions des articles L. 223-1 à L. 223-5 est passible d'une amende administrative dont le montant ne peut excéder 75 000 € pour une personne physique et 375 000 € pour une personne morale.
> Cette amende est prononcée dans les conditions prévues au chapitre II du titre II du livre V.
>
> Par dérogation au premier alinéa de l'article L. 522-6, la décision prononcée en application du présent article par l'autorité administrative chargée de la concurrence et de la consommation est publiée aux frais de la personne sanctionnée.
>
> L'autorité administrative chargée de la concurrence et de la consommation peut décider de reporter la publication d'une décision, de publier cette dernière sous une forme anonymisée ou de ne pas la publier dans l'une ou l'autre des circonstances suivantes :
>
> 1° Lorsque la publication de la décision est susceptible de causer à la personne en cause un préjudice grave et disproportionné ;
>
> 2° Lorsque la publication serait de nature à perturber gravement le déroulement d'une enquête ou d'un contrôle en cours.

### Articles R.223-1 à R.223-4 (décret n° 2026-662 du 23 juillet 2026)

[Légifrance – JORFTEXT000054483939](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054483939) · JORF n° 0172 du 25 juillet 2026 · En vigueur le 11 août 2026

> « Art. R. 223-1. - I. - Pour l'application des trois premiers alinéas de l'article L. 223-1, préalablement à toute sollicitation d'un consommateur par voie téléphonique à des fins de prospection commerciale, le professionnel ou le tiers agissant pour son compte recueille son consentement par l'intermédiaire d'une demande claire et compréhensible. Cette demande comprend les éléments suivants :
> « 1° L'identité du professionnel et, le cas échéant, celle du tiers agissant pour son compte ainsi que la nature des biens ou services pour lesquels le consentement du consommateur est sollicité ;
> « 2° La proposition faite au consommateur en vue de consentir ou non à être appelé à des fins commerciales par téléphone par la personne et pour l'objet du démarchage mentionnés au 1° ;
> « 3° La période pendant laquelle le consommateur consent à être démarché, qui ne peut excéder un an à compter de la date de recueil du consentement ;
> « 4° L'indication que le consommateur a la possibilité de retirer son consentement à tout moment, y compris pendant la période mentionnée au 3°, et les modalités par lesquelles ce retrait peut, conformément à l'article R. 223-3, être exercé ;
> « 5° L'indication que le consommateur pourra accéder, à sa demande, au support durable comportant, en application de l'article R. 223-2, la preuve de son consentement.
> « Ces informations peuvent être délivrées conjointement à celles requises en application du règlement (UE) 2016/679 du Parlement européen et du Conseil du 27 avril 2016 relatif à la protection des personnes physiques à l'égard du traitement des données à caractère personnel et à la libre circulation de ces données, et abrogeant la directive 95/46/CE.
> « Le consentement recueilli ne peut faire l'objet d'un renouvellement tacite ni être considéré comme tacitement reconduit à l'expiration du délai mentionné au 3°.
> « II. - Le consommateur ne peut être regardé comme ayant consenti au démarchage téléphonique lorsqu'au moins l'une des conditions suivantes est remplie :
> « 1° Toutes les informations mentionnées au I du présent article ne lui ont pas été données ou ne figurent pas sur la preuve de consentement mentionnée à l'article R. 223-2 ;
> « 2° L'appel intervient en dehors de la période mentionnée au 3° du I du présent article ou, le cas échéant, de la date ou des jours et horaires autorisés en application des dispositions du sixième alinéa de l'article L. 223-1 ;
> « 3° Le consentement ne résulte pas d'un acte positif clair. Ne constituent notamment pas un acte positif clair une mention prérédigée sur un document par laquelle le consommateur reconnaît, sans qu'aucun accord exprès de sa part ne soit nécessaire, consentir à être appelé, ou le simple fait qu'il poursuive sa navigation sur un site internet.
>
> « Art. R. 223-2. - Le professionnel se dote d'un dispositif permettant la conservation et l'archivage sous format numérique des informations prévues au I de l'article R. 223-1, de la date et de l'heure à laquelle le consommateur a donné son consentement ainsi que, le cas échéant, de la date et de l'horaire auxquels il accepte d'être appelé lorsque ceux-ci se trouvent en dehors des jours et plages horaires mentionnés au sixième alinéa de l'article L. 223-1.
> « Ces éléments sont conservés pendant une période de trois ans à compter de la date de recueil du consentement. Ils peuvent être conservés au-delà de cette période pour une durée n'excédant pas celle de l'exercice ou de la défense des droits en justice du professionnel.
> « Pendant la période de trois ans mentionnée à l'alinéa précédent, le professionnel ou, le cas échéant, le tiers agissant pour son compte, fournit gratuitement sur un support durable, dans un délai raisonnable et de manière individualisée, au consommateur qui en fait la demande, la preuve de son consentement, comprenant les informations mentionnées au premier alinéa du présent article.
> « Ce support durable peut consister dans l'accès à une interface en ligne dédiée. Dans ce cas, cet accès est garanti par une authentification sécurisée qui ne peut consister en la création d'un compte client ou en la réalisation de toute autre démarche imposant un traitement de données à caractère personnel autre que celui engendré par le recueil du consentement.
>
> « Art. R. 223-3. - Le professionnel permet au consommateur de retirer à tout moment son consentement au démarchage téléphonique selon des modalités qui ne peuvent pas être plus complexes que celles de son recueil. Ce retrait peut être exprimé oralement.
>
> « Art. R. 223-4. - Pour l'application du cinquième alinéa de l'article L. 223-1, n'est pas considéré comme une prospection commerciale par voie téléphonique relative aux produits et services mentionnés à cet alinéa, l'appel d'un consommateur par un professionnel en vue de répondre à une demande d'information émanant de ce consommateur, sous réserve du respect des conditions suivantes :
> « 1° Le professionnel peut justifier de la réalité de la demande d'information du consommateur ;
> « 2° L'appel est passé dans les cinq jours ouvrables suivant la demande du consommateur ;
> « 3° L'objet de l'appel ne concerne que les biens ou services pour lesquels le consommateur a demandé à être appelé.
> « Le professionnel conserve et archive sous format numérique ces justifications pendant une période de trois ans à compter de la date de la demande d'information du consommateur. Il peut les conserver au-delà de cette période pour une durée n'excédant pas celle liée à l'exercice ou à la défense de ses droits en justice. »

*Jours et horaires (art. D.223-9, selon la CNIL) : du lundi au vendredi, de 10 h à 13 h et de 14 h à 20 h, hors jours fériés, sauf accord exprès du consommateur pour un autre créneau précis.*


---

# Code de la santé publique – hébergement de données de santé (HDS)

Textes reproduits depuis Légifrance (version en vigueur au 5 décembre 2026). Les textes législatifs et réglementaires sont librement réutilisables. Seule la version publiée sur Légifrance fait foi.

## Repères

| Article | Objet | Version en vigueur |
|---|---|---|
| L.1111-8 | Principe : hébergement pour le compte d'un tiers, certificat, contrat, EEE, accès étrangers | Depuis le 1er juillet 2025 (loi n° 2024-449 du 21 mai 2024, « SREN », art. 32) |
| L.1115-1 | Sanction pénale | Depuis le 1er avril 2018 |
| R.1111-8-8 | Définition de l'activité, exclusion des traitements de courte durée, obligation de vérification du client | Depuis le 1er avril 2018 |
| R.1111-9 | Les 6 activités d'hébergement sur support numérique | Depuis le 27 mars 2026 (décret n° 2026-209 du 24 mars 2026) |
| R.1111-9-1 | **Stockage dans l'EEE** ; transferts et **accès à distance** hors EEE | Depuis le **26 septembre 2026** (décret n° 2026-209) |
| R.1111-10 | Certification : organismes accrédités, référentiel approuvé par arrêté | Depuis le 1er avril 2018 |
| R.1111-11 | **Clauses obligatoires** du contrat d'hébergement, cartographie publique des transferts | Depuis le **26 septembre 2026** (décret n° 2026-209) |

**Référentiel de certification** (vérifié le 5 décembre 2026) :

- **v2.0**, approuvée par l'arrêté du 26 avril 2024 (modifiant l'arrêté du 11 juin 2018), publié au JO n° 0113 du 16 mai 2024. Transition fixée à compter de cette publication : 6 mois pour les organismes de certification (16 novembre 2024) et **24 mois pour les hébergeurs déjà certifiés (16 mai 2026)**. Depuis le 16 mai 2026, seuls les certificats v2.0 sont valides ([FAQ ANS, mise à jour le 22 septembre 2026](https://esante.gouv.fr/faq/comment-sorganise-la-transition-avec-la-nouvelle-version-du-referentiel)).
- **v2.1** : version « post concertation » mise en ligne par l'ANS ; ses nouveautés contractuelles recoupent les clauses du nouvel art. R.1111-11 (décret n° 2026-209, ci-dessous). Selon l'ANS ([actualité du 15 juillet 2026](https://esante.gouv.fr/actualites/referentiel-hds-v21-les-evolutions-anticiper-des-maintenant)), la publication était **prévue en octobre 2026**, avec une **entrée en application trois mois après publication** (« soit en décembre 2026 »). Ensuite, tous les audits (initial, surveillance, renouvellement) se feront selon la v2.1, **sans audit supplémentaire** : la conformité est contrôlée lors du prochain audit de surveillance ou de renouvellement. Changements annoncés : contrats (y compris déjà signés) indiquant l'absence de soumission à une loi extra-européenne imposant un transfert, ou décrivant le transfert vers un pays adéquat (motif, types de données, pays) ; l'accès distant est un transfert ; les tiers archiveurs agréés pour l'archivage numérique de données de santé doivent aussi être certifiés HDS.
- **Statut juridique au 5 décembre 2026** : **aucun arrêté d'approbation de la v2.1 n'est publié au JO** (recherche Légifrance par titre « hébergement de données de santé », triée par date : derniers textes = décret n° 2026-209 et délibération CNIL n° 2025-098, JO du 26 mars 2026). Le calendrier ANS (publication octobre, application décembre 2026) a donc glissé : la v2.0 reste le référentiel opposable, et l'échéance v2.1 sera **publication de l'arrêté + 3 mois**. Pour vérifier : rechercher sur Légifrance un arrêté modifiant l'arrêté du 11 juin 2018, et consulter la page HDS de l'ANS. Le détail des exigences modifiées (EXI 23-1, 23-2, 23-3, 28, 29, 31, activité 6) est dans la fiche `donnees-sante-hds`.

---

## Article L.1111-8

[Légifrance – LEGIARTI000006685779](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006685779) · En vigueur depuis le 1er juillet 2025 (modifié par la loi n° 2024-449 du 21 mai 2024, art. 32)

> I.-Toute personne qui héberge des données de santé à caractère personnel recueillies à l'occasion d'activités de prévention, de diagnostic, de soins ou de suivi social et médico-social, pour le compte de personnes physiques ou morales à l'origine de la production ou du recueil de ces données ou pour le compte du patient lui-même, réalise cet hébergement dans les conditions prévues au présent article.
>
> L'hébergement, quel qu'en soit le support, papier ou numérique, est réalisé après que la personne prise en charge en a été dûment informée et sauf opposition pour un motif légitime.
>
> La prestation d'hébergement de données de santé à caractère personnel fait l'objet d'un contrat.
>
> II.-L'hébergeur de données mentionnées au premier alinéa du I sur support numérique est titulaire d'un certificat de conformité.
>
> Ce certificat est délivré par des organismes de certification accrédités par l'instance française d'accréditation ou l'instance nationale d'accréditation d'un autre Etat membre de l'Union européenne mentionnée à l'article 137 de la loi n° 2008-776 du 4 août 2008 de modernisation de l'économie.
>
> Les conditions de délivrance de ce certificat sont fixées par décret en Conseil d'Etat pris après avis de la Commission nationale de l'informatique et des libertés et des conseils nationaux de l'ordre des professions de santé.
>
> Si l'hébergeur de données mentionnées au premier alinéa du I conserve des données dans le cadre d'un service d'archivage électronique, il est soumis à l'obligation mentionnée au premier alinéa du présent II.
>
> III.-L'hébergeur de données mentionnées au premier alinéa du I est agréé par le ministre chargé de la culture pour la conservation de ces données sur support papier ou sur support numérique dans le cadre d'un service d'archivage électronique.
>
> Les conditions d'agrément sont fixées par décret en Conseil d'Etat pris après avis de la Commission nationale de l'informatique et des libertés et des conseils nationaux de l'ordre des professions de santé.
>
> L'agrément peut être retiré, dans les conditions prévues par les articles L. 121-1, L. 121-2 et L. 122-1 du code des relations entre le public et l'administration, en cas de violation des prescriptions législatives ou réglementaires relatives à cette activité ou des prescriptions fixées par l'agrément.
>
> IV.-La nature des prestations d'hébergement mentionnées aux II et III du présent article, les rôles et les responsabilités de l'hébergeur et des personnes physiques ou morales pour le compte desquelles les données de santé à caractère personnel sont conservées, les obligations de l'hébergeur en matière de stockage de ces données sur le territoire d'un Etat membre de l'Union européenne ou partie à l'accord sur l'Espace économique européen ainsi que les stipulations devant figurer dans le contrat mentionné au I, y compris concernant les mesures prises face aux risques de transfert de ces données ou d'accès non autorisé à celles-ci par des Etats tiers à l'Union européenne ou à l'Espace économique européen, sont précisés par un décret en Conseil d'Etat, pris après avis de la Commission nationale de l'informatique et des libertés et des conseils nationaux des ordres des professions de santé.
>
> V.-L'accès aux données ayant fait l'objet d'un hébergement s'effectue selon les modalités fixées dans le contrat dans le respect des articles L. 1110-4 et L. 1111-7.
>
> Les hébergeurs ne peuvent utiliser les données qui leur sont confiées à d'autres fins que l'exécution de la prestation d'hébergement. Lorsqu'il est mis fin à l'hébergement, l'hébergeur restitue les données aux personnes qui les lui ont confiées, sans en garder de copie. Les hébergeurs de données de santé à caractère personnel et les personnes placées sous leur autorité qui ont accès aux données déposées sont astreints au secret professionnel dans les conditions et sous les peines prévues à l'article 226-13 du code pénal.
>
> VI.-Les hébergeurs de données de santé à caractère personnel ou qui proposent cette prestation d'hébergement sont soumis, dans les conditions prévues aux articles L. 1421-2 et L. 1421-3, au contrôle de l'inspection générale des affaires sociales et des agents mentionnés aux articles L. 1421-1 et L. 1435-7, à l'exception des hébergeurs certifiés dans les conditions définies au II. Les agents chargés du contrôle peuvent être assistés par des experts désignés par le ministre chargé de la santé.
>
> VII.-Tout acte de cession à titre onéreux de données de santé identifiantes directement ou indirectement, y compris avec l'accord de la personne concernée, est interdit sous peine des sanctions prévues à l'article 226-21 du code pénal.

## Article L.1115-1 (sanction pénale)

[Légifrance – LEGIARTI000033862544](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033862544) · En vigueur depuis le 1er avril 2018

> La prestation d'hébergement de données de santé à caractère personnel recueillies auprès de personnes physiques ou morales à l'origine de la production ou du recueil de ces données ou directement auprès des personnes qu'elles concernent sans être titulaire de l'agrément ou du certificat de conformité prévu par l'article L. 1111-8 ou de traitement de ces données sans respecter les conditions de l'agrément obtenu est puni de trois ans d'emprisonnement et de 45 000 euros d'amende.

## Article R.1111-8-8 (définition de l'activité)

[Légifrance – LEGIARTI000036656709](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000036656709) · En vigueur depuis le 1er avril 2018 (décret n° 2018-137 du 26 février 2018)

> I. - L'activité d'hébergement de données de santé à caractère personnel mentionnée au I de l'article L. 1111-8 consiste à héberger les données de santé à caractère personnel recueillies à l'occasion d'activités de prévention, de diagnostic, de soins ou de suivi social et médico-social :
>
> 1° Pour le compte de personnes physiques ou morales, responsables de traitement au sens de la loi n° 78-17 du 6 janvier 1978, à l'origine de la production ou du recueil de ces données ;
>
> 2° Pour le compte du patient lui-même.
>
> Toutefois, ne constitue pas une activité d'hébergement au sens de l'article L. 1111-8, le fait de se voir confier des données pour une courte période par les personnes physiques ou morales, à l'origine de la production ou du recueil de ces données, pour effectuer un traitement de saisie, de mise en forme, de matérialisation ou de dématérialisation de ces données.
>
> II. - Les responsables de traitement mentionnés au 1° du I, qui confient l'hébergement de données de santé à caractère personnel à un tiers, s'assurent que celui-ci est titulaire du certificat de conformité mentionné au II de l'article L. 1111-8.

## Article R.1111-9 (les six activités)

[Légifrance – LEGIARTI000053720790](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053720790) · En vigueur depuis le 27 mars 2026 (décret n° 2026-209 du 24 mars 2026, art. 1)

> Est considérée comme une activité d'hébergement de données de santé à caractère personnel sur support numérique au sens du II de l'article L. 1111-8, le fait d'assurer pour le compte du responsable de traitement mentionné au 1° du I de l'article R. 1111-8-8 ou du patient mentionné au 2° du I de ce même article, tout ou partie des activités suivantes :
>
> 1° La mise à disposition et le maintien en condition opérationnelle des sites physiques permettant d'héberger l'infrastructure matérielle du système d'information utilisé pour le traitement des données de santé ;
>
> 2° La mise à disposition et le maintien en condition opérationnelle de l'infrastructure matérielle du système d'information utilisé pour le traitement de données de santé ;
>
> 3° La mise à disposition et le maintien en condition opérationnelle de l'infrastructure virtuelle du système d'information utilisé pour le traitement des données de santé ;
>
> 4° La mise à disposition et le maintien en condition opérationnelle de la plateforme d'hébergement d'applications du système d'information ;
>
> 5° L'administration et l'exploitation du système d'information contenant les données de santé ;
>
> 6° La sauvegarde des données de santé, notamment leur conservation dans le cadre d'un archivage électronique.

## Article R.1111-9-1 (stockage EEE, transferts et accès à distance)

[Légifrance – LEGIARTI000053720788](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053720788) · En vigueur depuis le **26 septembre 2026** (créé par le décret n° 2026-209 du 24 mars 2026, art. 1)

> Lorsque l'activité d'hébergement de données de santé à caractère personnel sur support numérique définie aux articles R. 1111-8-8 et R. 1111-9 donne lieu à un stockage de ces données, il est mis en œuvre exclusivement sur le territoire d'un Etat membre de l'Union européenne ou partie à l'accord sur l'Espace économique européen.
>
> Dans l'hypothèse où la prestation proposée par l'hébergeur ou l'un de ses sous-traitants implique un transfert, y compris un accès à distance, de données mentionnées au premier alinéa vers un pays qui n'est pas membre de l'Union européenne ou partie à l'accord sur l'Espace économique européen, il peut avoir lieu lorsque la Commission a constaté par voie de décision que le pays tiers, un territoire ou un ou plusieurs secteurs déterminés dans ce pays tiers assure un niveau de protection adéquat dans les conditions prévues par l'article 45 du règlement (UE) n° 2016/679 du Parlement européen et du Conseil du 27 avril 2016 relatif à la protection des personnes physiques à l'égard du traitement des données à caractère personnel et à la libre circulation de ces données. En l'absence de décision prise en vertu de l'article 45, le responsable du traitement ou le sous-traitant peut toutefois transférer des données à caractère personnel vers un pays tiers ou à une organisation internationale s'il a prévu les garanties appropriées mentionnées par l'article 46 de ce même règlement et à la condition que les personnes concernées disposent de droits opposables et de voies de droit effectives. Dans cette dernière hypothèse, le contrat d'hébergement prévu au I de l'article L. 1111-8 mentionne l'absence de décision d'adéquation et décrit avec précision les garanties appropriées mises en place pour encadrer ce transfert ainsi que, le cas échéant, toute autre mesure permettant d'assurer un niveau de protection des données équivalent à celui garanti par le droit de l'Union Européenne.

## Article R.1111-10 (certification)

[Légifrance – LEGIARTI000036830430](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000036830430) · En vigueur depuis le 1er avril 2018

> I.-Le certificat de conformité mentionné au II de l'article L. 1111-8 est délivré par un organisme de certification sur le fondement d'un référentiel de certification élaboré par le groupement d'intérêt public mentionné à l'article L. 1111-24 et approuvé par arrêté du ministre chargé de la santé, pris après avis de la Commission nationale de l'informatique et des libertés.
> II.-L'organisme de certification mentionné au II de l'article L. 1111-8 est accrédité par le Comité français d'accréditation ou par tout autre organisme d'accréditation signataire d'un accord de reconnaissance mutuelle multilatéral pris dans le cadre de la coordination européenne des organismes d'accréditation conformément à un référentiel d'accréditation élaboré par le groupement d'intérêt public mentionné à l'article L. 1111-24 en lien avec les organismes d'accréditation concernés et approuvé par arrêté du ministre chargé de la santé.
> III.-Le groupement d'intérêt public mentionné à l'article L. 1111-24 assure le suivi et la mise à jour de ces référentiels.

## Article R.1111-11 (contrat d'hébergement)

[Légifrance – LEGIARTI000053720795](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053720795) · En vigueur depuis le **26 septembre 2026** (modifié par le décret n° 2026-209 du 24 mars 2026, art. 1)

> I. - Le contrat d'hébergement mentionné au dernier alinéa du I de l'article L. 1111-8 est conclu entre l'hébergeur et son client. Il contient au moins les clauses suivantes :
>
> 1° L'indication du périmètre du certificat de conformité obtenu par l'hébergeur, ainsi que ses dates de délivrance et de renouvellement ;
>
> 2° La description des prestations réalisées, comprenant le contenu des services et résultats attendus notamment aux fins de garantir la disponibilité, l'intégrité, la confidentialité et l'auditabilité des données hébergées ;
>
> 3° L'indication des lieux d'hébergement ;
>
> 4° Les mesures mises en œuvre pour garantir le respect des droits des personnes concernées par les données de santé dont notamment :
>
> -les modalités d'exercice des droits d'accès, de rectification, d'effacement et de portabilité des données, ainsi que de limitation du traitement et d'opposition au traitement, lorsque ceux-ci sont applicables, dans les conditions prévues aux articles 15 à 21 du règlement (UE) n° 2016/679 du Parlement européen et du Conseil du 27 avril 2016 relatif à la protection des personnes physiques à l'égard du traitement des données à caractère personnel et à la libre circulation de ces données ;
>
> -les modalités de signalement au responsable de traitement de la violation des données à caractère personnel ;
>
> -les modalités de conduite des audits par le délégué à la protection des données ;
>
> 5° La mention du référent contractuel du client de l'hébergeur à contacter pour le traitement des incidents ayant un impact sur les données de santé hébergées ;
>
> 6° La mention des indicateurs de qualité et de performance permettant la vérification du niveau de service annoncé, le niveau garanti, la périodicité de leur mesure, ainsi que l'existence ou l'absence de pénalités applicables au non-respect de ceux-ci ;
>
> 7° Une information sur les conditions de recours à d'éventuels prestataires techniques externes et les engagements de l'hébergeur pour que ce recours assure un niveau de protection équivalent de garantie au regard des obligations pesant sur l'hébergeur ;
>
> 8° Les modalités retenues pour encadrer les accès aux données de santé à caractère personnel hébergées ainsi que, le cas échéant, les informations relatives à un éventuel transfert vers un pays tiers à l'Union européenne ou à l'Espace économique européen mentionnées au second alinéa de l'article R. 1111-9-1, y compris un accès à distance depuis un tel pays ;
>
> 9° Les obligations de l'hébergeur à l'égard de la personne physique ou morale pour le compte de laquelle il héberge les données de santé à caractère personnel en cas de modifications ou d'évolutions techniques introduites par lui ou imposées par le cadre légal applicable ;
>
> 10° Une information sur les garanties et les procédures mises en place par l'hébergeur permettant de couvrir toute défaillance éventuelle de sa part ;
>
> 11° La mention de l'interdiction pour l'hébergeur d'utiliser les données de santé hébergées à d'autres fins que l'exécution de l'activité d'hébergement de données de santé ;
>
> 12° Une présentation des prestations à la fin de l'hébergement, notamment en cas de perte ou de retrait de certification et les modalités de mise en œuvre de la réversibilité de la prestation d'hébergement de données de santé ;
>
> 13° L'engagement de l'hébergeur de restituer, à la fin de la prestation, la totalité des données de santé au responsable de traitement ;
>
> 14° L'engagement de l'hébergeur de détruire, à la fin de la prestation, les données de santé après l'accord formel du responsable de traitement et sans en garder de copie ;
>
> 15° Si l'hébergeur ou l'un de ses sous-traitants est soumis à la législation d'un pays tiers qui n'est pas membre de l'Union européenne ou partie à l'espace économique européen, les mentions suivantes :
>
> - la liste des réglementations extra-européennes en vertu desquelles l'hébergeur ou l'un de ses sous-traitants intervenant dans la prestation d'hébergement est tenu de permettre un transfert de données ou un accès non autorisé aux données de santé à caractère personnel, au sens de l'article 48 du même règlement ; si l'hébergeur n'est soumis à aucune législation d'un pays tiers lui imposant un transfert de données de santé à caractère personnel, il l'indique dans le contrat ;
>
> - la décision d'adéquation prise en vertu de l'article 45 du règlement n° 2016/679 du 27 avril 2016 ;
>
> - en l'absence de décision d'adéquation, d'une part, les mesures mises en œuvre par l'hébergeur pour atténuer les risques de transfert de données ou d'accès non autorisé aux données de santé à caractère personnel induits par ces réglementations extra-européennes et, d'autre part, la description des risques résiduels de transfert de données à caractère personnel ou d'accès non autorisé à ces données malgré ces mesures.
>
> II. - Lorsque le responsable de traitement de données de santé ou le patient mentionnés au I de l'article R. 1111-8-8 fait appel à un prestataire qui recourt lui-même pour l'hébergement des données à un hébergeur certifié, le contrat qui lie le responsable de traitement ou le patient avec son prestataire reprend les clauses mentionnées au I telles qu'elles figurent dans le contrat liant le prestataire et l'hébergeur certifié.
>
> III. - L'hébergeur rend publique et met à jour la cartographie des transferts des données de santé à caractère personnel vers le territoire d'un Etat qui n'est pas membre de l'Union européenne ou partie à l'accord sur l'Espace économique européen, des accès distants éventuels à ces données et des risques d'accès non autorisés par le règlement (UE) du 27 avril 2016 mentionné au I, selon des modalités précisées dans le référentiel de certification mentionné au I de l'article R. 1111-10.

*Les anciens articles R.1111-12 à R.1111-15-1 (régime d'agrément ministériel) sont abrogés depuis le 1er avril 2018.*

---

Voir l'analyse : [../themes/donnees-sante-hds.md](../themes/donnees-sante-hds.md).


---

# Loi Informatique et Libertés – articles clés

Textes reproduits depuis Légifrance (version en vigueur au 5 décembre 2026). Les textes législatifs sont librement réutilisables. Seule la version publiée sur Légifrance fait foi. Les notes « En vigueur depuis » indiquent la dernière modification de chaque article.

## Repères de numérotation (vérifiés sur Légifrance au 5 décembre 2026)

La loi a été entièrement renumérotée par l'ordonnance n° 2018-1125 du 12 décembre 2018, en vigueur le 1er juin 2019. Les anciennes références (ex. « art. 8 » pour les données sensibles, « art. 32-II » pour les cookies, « art. 7-1 » pour l'âge de 15 ans) sont **obsolètes**.

| Sujet | Article actuel | Emplacement |
|---|---|---|
| Principes, champ | art. 1 à 7 | Titre I, chapitre I |
| Bases légales (licéité) | art. 5 | Titre I, chapitre I |
| Données sensibles (interdiction) | **art. 6** | Titre I, chapitre I |
| CNIL (missions, sanctions) | art. 8 à 29 (sanctions : art. 20 à 23) | Titre I, chapitre II |
| NIR | **art. 30** | Titre I, chapitre III |
| Formalités préalables (traitements publics) | art. 31 à 36 | Titre I, chapitre IV |
| Exceptions nationales à l'art. 6 | **art. 44** | Titre II, chapitre I |
| Âge du consentement numérique (15 ans) | **art. 45** | Titre II, chapitre I |
| Données d'infractions | art. 46 | Titre II, chapitre I |
| Droits des personnes | art. 48 à 56 | Titre II, chapitre II |
| **Traitements dans le domaine de la santé** | **art. 64 à 77** (dispositions générales : 65 à 71 ; recherche, études, évaluations : 72 à 77) | Titre II, chapitre III, section 3 |
| **Cookies et traceurs** | **art. 82** | Titre II, chapitre IV (communications électroniques) |
| Personnes décédées | art. 84 à 86 | Titre II, chapitre V |
| Directive « police-justice » 2016/680 | art. 87 à 114 | Titre III (**pas** la santé) |

Modifications récentes notables :

- art. 65 : modifié par la loi n° 2026-534 du 25 juin 2026, en vigueur au 27 juin 2026 ;
- art. 66, 73, 76 et 8 : modifiés par la loi n° 2026-403 du 26 mai 2026 de simplification de la vie économique, en vigueur au 28 mai 2026 ;
- art. 22 : modifié à la suite de la décision n° 2025-1154 QPC, en vigueur au 1er octobre 2026 ;
- art. 18 : modifié par la loi n° 2025-594 du 30 juin 2025.

---

## Article 1

[Légifrance – LEGIARTI000037822962](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000037822962) · En vigueur depuis le 1er juin 2019

> L'informatique doit être au service de chaque citoyen. Son développement doit s'opérer dans le cadre de la coopération internationale. Elle ne doit porter atteinte ni à l'identité humaine, ni aux droits de l'homme, ni à la vie privée, ni aux libertés individuelles ou publiques.
>
> Les droits des personnes de décider et de contrôler les usages qui sont faits des données à caractère personnel les concernant et les obligations incombant aux personnes qui traitent ces données s'exercent dans le cadre du règlement (UE) 2016/679 du Parlement européen et du Conseil du 27 avril 2016, de la directive (UE) 2016/680 du Parlement européen et du Conseil du 27 avril 2016 et de la présente loi.

## Article 5 (licéité)

[Légifrance – LEGIARTI000037822950](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000037822950) · En vigueur depuis le 1er juin 2019

> Un traitement de données à caractère personnel n'est licite que si, et dans la mesure où, il remplit au moins une des conditions suivantes :
>
> 1° Le traitement, lorsqu'il relève du titre II, a reçu le consentement de la personne concernée, dans les conditions mentionnées au 11 de l'article 4 et à l'article 7 du règlement (UE) 2016/679 du 27 avril 2016 précédemment mentionné ;
>
> 2° Le traitement est nécessaire à l'exécution d'un contrat auquel la personne concernée est partie ou à l'exécution de mesures précontractuelles prises à la demande de celle-ci ;
>
> 3° Le traitement est nécessaire au respect d'une obligation légale à laquelle le responsable du traitement est soumis ;
>
> 4° Le traitement est nécessaire à la sauvegarde des intérêts vitaux de la personne concernée ou d'une autre personne physique ;
>
> 5° Le traitement est nécessaire à l'exécution d'une mission d'intérêt public ou relevant de l'exercice de l'autorité publique dont est investi le responsable du traitement ;
>
> 6° Sauf pour les traitements effectués par les autorités publiques dans l'exécution de leurs missions, le traitement est nécessaire aux fins des intérêts légitimes poursuivis par le responsable du traitement ou par un tiers, à moins que ne prévalent les intérêts ou les libertés et droits fondamentaux de la personne concernée qui exigent une protection des données à caractère personnel, notamment lorsque la personne concernée est un enfant.

## Article 6 (données sensibles)

[Légifrance – LEGIARTI000037822942](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000037822942) · En vigueur depuis le 1er juin 2019

> I.-Il est interdit de traiter des données à caractère personnel qui révèlent la prétendue origine raciale ou l'origine ethnique, les opinions politiques, les convictions religieuses ou philosophiques ou l'appartenance syndicale d'une personne physique ou de traiter des données génétiques, des données biométriques aux fins d'identifier une personne physique de manière unique, des données concernant la santé ou des données concernant la vie sexuelle ou l'orientation sexuelle d'une personne physique.
>
> II.-Les exceptions à l'interdiction mentionnée au I sont fixées dans les conditions prévues par le 2 de l'article 9 du règlement (UE) 2016/679 du 27 avril 2016 et par la présente loi.
>
> III.-De même, ne sont pas soumis à l'interdiction prévue au I les traitements, automatisés ou non, justifiés par l'intérêt public et autorisés suivant les modalités prévues au II de l'article 31 et à l'article 32.

## Article 30 (NIR – numéro de sécurité sociale)

[Légifrance – LEGIARTI000038886929](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000038886929) · En vigueur depuis le 2 juin 2019 (modifié par la loi n° 2019-774 du 24 juillet 2019)

> Un décret en Conseil d'Etat, pris après avis motivé et publié de la Commission nationale de l'informatique et des libertés, détermine les catégories de responsables de traitement et les finalités de ces traitements au vu desquelles ces derniers peuvent être mis en œuvre lorsqu'ils portent sur des données comportant le numéro d'inscription des personnes au répertoire national d'identification des personnes physiques. La mise en œuvre des traitements intervient sans préjudice des obligations qui incombent aux responsables de traitement ou à leurs sous-traitants en application de la section 3 du chapitre IV du règlement (UE) 2016/679 du 27 avril 2016.
>
> N'entrent pas dans le champ d'application du premier alinéa du présent article ceux des traitements portant sur des données à caractère personnel parmi lesquelles figure le numéro d'inscription des personnes au répertoire national d'identification des personnes physiques ou qui requièrent une consultation de ce répertoire :
>
> 1° Qui ont exclusivement des finalités de statistique publique, sont mis en œuvre par le service statistique public et ne comportent aucune des données mentionnées au I de l'article 6 ou à l'article 46 ;
>
> 2° Qui ont exclusivement des finalités de recherche scientifique ou historique ;
>
> 3° Qui ont pour objet de mettre à la disposition des usagers de l'administration un ou plusieurs téléservices de l'administration électronique définis à l'article 1er de l'ordonnance n° 2005-1516 du 8 décembre 2005 relative aux échanges électroniques entre les usagers et les autorités administratives au sens de ce même article 1er, et entre ces mêmes autorités administratives.
>
> La dérogation prévue pour les traitements dont les finalités sont mentionnées aux 1° et 2° du présent article, n'est applicable que si le numéro d'inscription au répertoire national d'identification des personnes physiques fait préalablement l'objet d'une opération cryptographique lui substituant un code statistique non signifiant. Cette opération est renouvelée à une fréquence définie par décret en Conseil d'Etat, pris après avis motivé et publié de la Commission nationale de l'informatique et des libertés. Les traitements ayant comme finalité exclusive de réaliser cette opération cryptographique ne sont pas soumis au premier alinéa.
>
> Pour les traitements dont les finalités sont mentionnées au 1°, l'utilisation du code statistique non signifiant n'est autorisée qu'au sein du service statistique public.
>
> Pour les traitements dont les finalités sont mentionnées au 2°, l'opération cryptographique et, le cas échéant, l'interconnexion de deux fichiers par l'utilisation du code spécifique non signifiant qui en est issu ne peuvent être assurées par la même personne ni par le responsable de traitement.
>
> Par dérogation au premier alinéa, les traitements de données à caractère personnel dans le domaine de la santé sont régis par la section 3 du chapitre III du titre II, à l'exception :
>
> 1° Des traitements mentionnés à l'article 67 ;
>
> 2° Des traitements comportant le numéro d'inscription au répertoire national d'identification des personnes physiques utilisé comme identifiant de santé des personnes en application de l'article L. 1111-8-1 du code de la santé publique, en dehors de ceux de ces traitements mis en œuvre à des fins de recherche ou servant à constituer des bases de données à des fins ultérieures de recherche, d'étude ou d'évaluation dans le domaine de la santé.

*Note pour le kit : le décret prévu au premier alinéa est le « décret-cadre NIR » (décret n° 2019-341 du 19 avril 2019). En pratique, pour un dev : **ne jamais collecter le NIR** sauf cas listé par ce décret (ex. paie, organismes sociaux) ou en santé (identifiant national de santé).*

## Article 44 (exceptions nationales à l'interdiction de l'art. 6)

[Légifrance – LEGIARTI000037822800](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000037822800) · En vigueur depuis le 1er juin 2019

> L'article 6 ne s'applique pas si l'une des conditions prévues au 2 de l'article 9 du règlement (UE) 2016/679 du 27 avril 2016 est remplie, ainsi que pour :
>
> 1° Les traitements nécessaires aux fins de la médecine préventive, des diagnostics médicaux, de l'administration de soins ou de traitements, ou de la gestion de services de santé et mis en œuvre par un membre d'une profession de santé, ou par une autre personne à laquelle s'impose en raison de ses fonctions l'obligation de secret professionnel dont l'atteinte est réprimée par l'article 226-13 du code pénal ;
>
> 2° Les traitements statistiques réalisés par l'Institut national de la statistique et des études économiques ou l'un des services statistiques ministériels dans le respect de la loi n° 51-711 du 7 juin 1951 sur l'obligation, la coordination et le secret en matière de statistiques, après avis du Conseil national de l'information statistique ;
>
> 3° Les traitements comportant des données concernant la santé justifiés par l'intérêt public et conformes aux dispositions de la section 3 du chapitre III du présent titre ;
>
> 4° Les traitements conformes aux règlements types mentionnés au c du 2° du I de l'article 8 mis en œuvre par les employeurs ou les administrations qui portent sur des données biométriques strictement nécessaires au contrôle de l'accès aux lieux de travail ainsi qu'aux appareils et aux applications utilisés dans le cadre des missions confiées aux salariés, aux agents, aux stagiaires ou aux prestataires ;
>
> 5° Les traitements portant sur la réutilisation des informations publiques figurant dans les décisions mentionnées à l'article L. 10 du code de justice administrative et à l'article L. 111-13 du code de l'organisation judiciaire, sous réserve que ces traitements n'aient ni pour objet ni pour effet de permettre la réidentification des personnes concernées ;
>
> 6° Les traitements nécessaires à la recherche publique au sens de l'article L. 112-1 du code de la recherche, sous réserve que des motifs d'intérêt public important les rendent nécessaires, dans les conditions prévues par le g du 2 de l'article 9 du règlement (UE) 2016/679 du 27 avril 2016, après avis motivé et publié de la Commission nationale de l'informatique et des libertés rendu selon les modalités prévues à l'article 34 de la présente loi.

## Article 45 (consentement des mineurs : 15 ans)

[Légifrance – LEGIARTI000037823135](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000037823135) · En vigueur depuis le 1er juin 2019

> En application du 1 de l'article 8 du règlement (UE) 2016/679 du 27 avril 2016, un mineur peut consentir seul à un traitement de données à caractère personnel en ce qui concerne l'offre directe de services de la société de l'information à compter de l'âge de quinze ans.
>
> Lorsque le mineur est âgé de moins de quinze ans, le traitement n'est licite que si le consentement est donné conjointement par le mineur concerné et le ou les titulaires de l'autorité parentale à l'égard de ce mineur.
>
> Le responsable de traitement rédige en des termes clairs et simples, aisément compréhensibles par le mineur, les informations et communications relatives au traitement qui le concerne.

## Traitements dans le domaine de la santé (Titre II, chapitre III, section 3 : art. 64 à 77)

### Article 64

[Légifrance – LEGIARTI000037823065](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000037823065) · En vigueur depuis le 1er juin 2019

> Lorsque l'exercice du droit d'accès s'applique à des données de santé à caractère personnel, celles-ci peuvent être communiquées à la personne concernée, selon son choix, directement ou par l'intermédiaire d'un médecin qu'elle désigne à cet effet, dans le respect des dispositions de l'article L. 1111-7 du code de la santé publique.

### Article 65

[Légifrance – LEGIARTI000054335942](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000054335942) · En vigueur depuis le 27 juin 2026 (modifié par la loi n° 2026-534 du 25 juin 2026, art. 21)

> Les traitements dans le domaine de la santé contenant des données concernant la santé des personnes sont soumis, outre à celles du règlement (UE) 2016/679 du 27 avril 2016, aux dispositions de la présente section, à l'exception des catégories de traitements dans le domaine de la santé suivantes :
>
> 1° Les traitements relevant du 1° de l'article 44 de la présente loi et des a et c à f du 2 de l'article 9 du règlement (UE) 2016/679 du 27 avril 2016 ;
>
> 2° Les traitements permettant d'effectuer des études à partir des données recueillies en application du 1° de l'article 44 de la présente loi lorsque ces études sont réalisées par les personnels assurant ce suivi et destinées à leur usage exclusif ;
>
> 3° Les traitements mis en œuvre pour l'exercice de leurs missions par les organismes chargés de la gestion d'un régime de base d'assurance maladie ainsi que les traitements mis en œuvre pour les finalités mentionnées à l'article L. 931-3-10 du code de la sécurité sociale, à l'article L. 135-2 du code des assurances et à l'article L. 211-17 du code de la mutualité par les organismes d'assurance maladie complémentaire ;
>
> 4° Les traitements effectués au sein des établissements de santé par les médecins responsables de l'information médicale, dans les conditions prévues au deuxième alinéa de l'article L. 6113-7 du code de la santé publique ;
>
> 5° Les traitements effectués par les agences régionales de santé, par l'Etat et par la personne publique qu'il désigne en application du premier alinéa de l'article L. 6113-8 du même code, dans le cadre défini au même article L. 6113-8 ;
>
> 6° Les traitements mis en œuvre par l'Etat aux fins de conception, de suivi ou d'évaluation des politiques publiques dans le domaine de la santé ainsi que ceux réalisés aux fins de collecte, d'exploitation et de diffusion des statistiques dans ce domaine.

### Article 66

[Légifrance – LEGIARTI000054138907](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000054138907) · En vigueur depuis le 28 mai 2026 (modifié par la loi n° 2026-403 du 26 mai 2026, art. 54)

> I. - Les traitements relevant de la présente section ne peuvent être mis en œuvre qu'en considération de la finalité d'intérêt public qu'ils présentent. La garantie de normes élevées de qualité et de sécurité des soins de santé et des médicaments ou des dispositifs médicaux constitue une finalité d'intérêt public.
>
> II. - Des référentiels adoptés par la Commission nationale de l'informatique et des libertés précisent les modalités de mise en œuvre des traitements en vue d'assurer, dans le respect du règlement (UE) 2016/679 du Parlement européen et du Conseil du 27 avril 2016 relatif à la protection des personnes physiques à l'égard du traitement des données à caractère personnel et à la libre circulation de ces données, et abrogeant la directive 95/46/CE (règlement général sur la protection des données) et de la présente loi, un équilibre entre la protection des données et les finalités d'intérêt public mentionnées au I du présent article, notamment en matière de développement de la recherche dans le domaine de la santé.
>
> Les référentiels sont élaborés à l'initiative de la Commission nationale de l'informatique et des libertés ou sur proposition des ministres chargés de la santé et de la recherche ou d'organismes publics ou privés représentatifs des acteurs concernés, dans des conditions prévues par décret en Conseil d'Etat.
>
> La Commission nationale de l'informatique et des libertés élabore et publie une stratégie comportant une programmation des référentiels à adopter, dans des conditions définies par décret en Conseil d'Etat. Cette programmation inclut notamment les catégories les plus usuelles de traitements.
>
> III. - Les traitements sont conformes à l'un des référentiels mentionnés au II. Avant la mise en œuvre d'un traitement, son responsable adresse à la Commission nationale de l'informatique et des libertés une déclaration attestant de cette conformité.
>
> Une seule déclaration de conformité est nécessaire lorsqu'un responsable de traitement entend mettre en œuvre plusieurs traitements relevant d'un même référentiel.
>
> IV. - Un traitement qui n'est pas conforme à un référentiel mentionné au II peut, par dérogation au III, être mis en œuvre après autorisation de la Commission nationale de l'informatique et des libertés. La demande d'autorisation est présentée dans les formes prévues à l'article 33.
>
> La Commission nationale de l'informatique et des libertés peut, par décision unique, délivrer à un même demandeur une autorisation pour des traitements répondant à une même finalité, portant sur des catégories de données identiques et ayant des catégories de destinataires identiques.
>
> V. - La Commission nationale de l'informatique et des libertés se prononce dans un délai de deux mois à compter de la réception de la demande. Toutefois, ce délai peut être prolongé une fois pour la même durée sur décision motivée de son président ou lorsque le comité éthique et scientifique pour les recherches, les études et les évaluations dans le domaine de la santé est saisi en application du second alinéa de l'article 72.
>
> Lorsque la Commission nationale de l'informatique et des libertés ne s'est pas prononcée dans ces délais, la demande d'autorisation est réputée acceptée. Cette disposition n'est toutefois pas applicable si l'autorisation fait l'objet d'un avis préalable en application de la sous-section 2 de la présente section et que l'avis ou les avis rendus ne sont pas expressément favorables.

*Articles 67 à 77 (alerte sanitaire, transmission par les professionnels, information, recherche) : voir [Légifrance](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000886460). Les art. 73 et 76 ont été modifiés au 28 mai 2026.*

## Article 82 (cookies et autres traceurs)

[Légifrance – LEGIARTI000037813978](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000037813978) · En vigueur depuis le 1er juin 2019 · Transpose l'art. 5.3 de la directive 2002/58/CE (ePrivacy)

> Tout abonné ou utilisateur d'un service de communications électroniques doit être informé de manière claire et complète, sauf s'il l'a été au préalable, par le responsable du traitement ou son représentant :
>
> 1° De la finalité de toute action tendant à accéder, par voie de transmission électronique, à des informations déjà stockées dans son équipement terminal de communications électroniques, ou à inscrire des informations dans cet équipement ;
>
> 2° Des moyens dont il dispose pour s'y opposer.
>
> Ces accès ou inscriptions ne peuvent avoir lieu qu'à condition que l'abonné ou la personne utilisatrice ait exprimé, après avoir reçu cette information, son consentement qui peut résulter de paramètres appropriés de son dispositif de connexion ou de tout autre dispositif placé sous son contrôle.
>
> Ces dispositions ne sont pas applicables si l'accès aux informations stockées dans l'équipement terminal de l'utilisateur ou l'inscription d'informations dans l'équipement terminal de l'utilisateur :
>
> 1° Soit, a pour finalité exclusive de permettre ou faciliter la communication par voie électronique ;
>
> 2° Soit, est strictement nécessaire à la fourniture d'un service de communication en ligne à la demande expresse de l'utilisateur.

*Note pour le kit : au 5 décembre 2026, le « Digital Omnibus » (proposition 2025/0360(COD)), qui modifierait l'art. 5.3 ePrivacy, n'est pas adopté. L'art. 82 reste applicable tel quel. Voir [../themes/cookies-traceurs.md](../themes/cookies-traceurs.md).*


---
