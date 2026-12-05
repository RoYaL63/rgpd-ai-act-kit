---
titre: Cookies et autres traceurs (dont pixels e-mail)
slug: cookies-traceurs
domaine: droit-fr
mis_a_jour: 2026-12-05
articles: ["Loi Informatique et Libertés art. 82", "Directive 2002/58/CE (ePrivacy) art. 5.3", "RGPD art. 4.11", "RGPD art. 7", "RGPD art. 26"]
sources:
  - titre: "Légifrance – Loi Informatique et Libertés, art. 82"
    url: https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000037813978
  - titre: "CNIL – Lignes directrices cookies et autres traceurs (délib. 2020-091)"
    url: https://www.cnil.fr/sites/cnil/files/atoms/files/lignes_directrices_de_la_cnil_sur_les_cookies_et_autres_traceurs.pdf
  - titre: "CNIL – Recommandation cookies consolidée (délib. 2020-092 modifiée par la délib. 2025-131), janvier 2026"
    url: https://cnil.fr/sites/default/files/2026-01/recommandation_cookies_consolidee.pdf
  - titre: "CNIL – Consentement multi-terminaux : recommandations finales (janvier 2026)"
    url: https://www.cnil.fr/fr/cookies-et-autres-traceurs-recommandations-finales-sur-le-consentement-multi-terminaux
  - titre: "CNIL – Cookies : solutions pour les outils de mesure d'audience"
    url: https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience
  - titre: "CNIL – Recommandation pixels de suivi dans les courriels (délib. 2026-042)"
    url: https://www.cnil.fr/fr/recommandation-pixel-suivi-courriels
  - titre: "CNIL – FAQ recommandation pixels"
    url: https://www.cnil.fr/fr/faq-recommandation-pixels-courriers-electroniques
  - titre: "Conseil d'État, 19 juin 2026, n° 501417 (« Continuer sans accepter »)"
    url: https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2026-06-19/501417
  - titre: "CNIL – Sanction SHEIN 150 M€ (septembre 2025)"
    url: https://www.cnil.fr/fr/cookies-deposes-sans-consentement-la-cnil-sanctionne-shein-dune-amende-de-150-millions-deuros
  - titre: "CNIL – Sanction FNAC 7 M€ (cookies application mobile, octobre 2026)"
    url: https://www.cnil.fr/fr/sanction-cookies-app-fnac
  - titre: "CNIL – Sanction 3,5 M€ transmission de données à un réseau social (décembre 2025)"
    url: https://www.cnil.fr/fr/transmission-de-donnees-un-reseau-social-des-fins-publicitaires-sanction
  - titre: "EDPB – Guidelines 2/2023 on the technical scope of Art. 5(3) ePrivacy Directive"
    url: https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-22023-technical-scope-art-53-eprivacy-directive_en
  - titre: "Conseil de l'UE – Digital rulebook : position du Conseil (21 octobre 2026)"
    url: https://www.consilium.europa.eu/en/press/press-releases/2026/10/21/digital-rulebook-council-agrees-position-to-simplify-data-protection-privacy-and-cyber-reporting-rules/
  - titre: "Parlement européen – Legislative Train, Digital Omnibus"
    url: https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package
---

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
