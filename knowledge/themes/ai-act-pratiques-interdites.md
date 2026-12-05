---
titre: AI Act – Pratiques d'IA interdites (art. 5)
slug: ai-act-pratiques-interdites
domaine: ai-act
mis_a_jour: 2026-12-05
articles: ["AI Act art. 5", "AI Act art. 3.39", "AI Act art. 3.40", "AI Act art. 99.3", "AI Act art. 113 a)", "AI Act cons. 28-45", "Règl. (UE) 2026/1744 art. 1er point 7"]
sources:
  - titre: "AI Act consolidé au 27.7.2026 – art. 5"
    url: https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02024R1689-20260727
  - titre: "Commission – Lignes directrices sur les pratiques d'IA interdites (4.2.2025)"
    url: https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-prohibited-artificial-intelligence-ai-practices-defined-ai-act
  - titre: "Commission – Consultation sur le projet d'addendum (contenus intimes non consentis / pédocriminalité), jusqu'au 8.1.2027"
    url: https://digital-strategy.ec.europa.eu/en/consultations/consultation-draft-guidelines-prohibited-practices-ai-systems-generating-non-consensual-intimate
  - titre: "Règlement (UE) 2026/1744 (omnibus IA)"
    url: https://eur-lex.europa.eu/eli/reg/2026/1744/oj/fra
---

# AI Act – Pratiques d'IA interdites (art. 5)

## L'essentiel

- Huit pratiques sont **interdites depuis le 2 février 2025** (art. 5.1 a à h) : manipulation subliminale ou trompeuse, exploitation des vulnérabilités, notation sociale, police prédictive fondée sur le seul profilage, moissonnage non ciblé d'images faciales, **reconnaissance des émotions au travail et à l'école**, catégorisation biométrique sensible, identification biométrique à distance en temps réel par la police (sauf exceptions).
- L'omnibus IA (règl. 2026/1744) ajoute **deux interdictions applicables depuis le 2 décembre 2026** : systèmes générant des **contenus intimes ou sexuellement explicites réalistes d'une personne identifiable sans son consentement explicite** (« nudification ») et systèmes générant du **matériel pédocriminel**.
- L'interdiction vise **fournisseurs et déployeurs** : « la mise sur le marché, la mise en service ou l'utilisation ».
- Sanction la plus lourde de l'AI Act : **35 M€ ou 7 % du CA mondial** (le plus élevé ; le plus faible pour les PME).
- Pour un dev d'automatisations, les risques réalistes sont : **détection d'émotions** de salariés ou d'élèves (webcam, voix), **chatbots manipulateurs** ciblant des publics vulnérables, **notation de personnes** réutilisée dans un contexte sans rapport, générateurs d'images **sans garde-fous** contre la nudification.
- La **détection de sentiment dans un texte** (mail, ticket) n'est **pas** de la « reconnaissance des émotions » au sens de l'AI Act (pas de données biométriques) – mais reste soumise au RGPD.

## Ce que disent les textes

`TEXTE` – **Art. 5.1** (résumé fidèle ; texte intégral sur EUR-Lex) – sont interdites la mise sur le marché, la mise en service ou l'utilisation d'un système d'IA :
- **a)** recourant à des **techniques subliminales** ou **délibérément manipulatrices ou trompeuses** qui altèrent substantiellement le comportement en portant atteinte à la capacité de décision éclairée, causant ou susceptible de causer un **préjudice important** ;
- **b)** **exploitant les vulnérabilités** dues à l'âge, au handicap ou à la situation sociale ou économique, avec le même effet et un préjudice important ;
- **b bis)** (omnibus) qui **génère ou manipule** des images, vidéos, audio réalistes représentant les **parties intimes** d'une personne identifiable ou cette personne dans des **activités sexuellement explicites**, **sans son consentement** « libre, spécifique, éclairé, univoque et explicite » ;
- **b ter)** (omnibus) qui génère ou manipule du **matériel pédocriminel** (directive 2011/93/UE, art. 2 c) et e)) ;
- **c)** de **notation sociale** conduisant à un traitement préjudiciable dans des **contextes sans rapport** avec celui de la collecte, ou injustifié/disproportionné ;
- **d)** d'évaluation du **risque de commettre une infraction** fondée **uniquement** sur le profilage ou les traits de personnalité ;
- **e)** créant ou développant des **bases de reconnaissance faciale** par **moissonnage non ciblé** d'images (internet, vidéosurveillance) ;
- **f)** pour **inférer les émotions** d'une personne **sur le lieu de travail et dans les établissements d'enseignement**, sauf raisons **médicales ou de sécurité** ;
- **g)** de **catégorisation biométrique** déduisant race, opinions politiques, appartenance syndicale, convictions, vie ou orientation sexuelle ;
- **h)** d'**identification biométrique à distance en temps réel** dans l'espace public **à des fins répressives**, sauf exceptions strictes (art. 5.2 à 5.7).

`TEXTE` – **Art. 5.1 bis et 1 ter (omnibus)** : pour b bis) et b ter), la **mise sur le marché/en service** n'est interdite que si cette production est la **destination** du système **ou** un résultat **raisonnablement prévisible et reproductible** sans modification technique importante, **en l'absence de garde-fous techniques raisonnables** contre ce mésusage ; l'**utilisation** n'est interdite que si le déployeur l'utilise **dans le but** de produire ce matériel. Une manipulation qui n'accroît pas la visibilité des parties intimes ni ne modifie la nature des activités représentées n'est pas une « manipulation ».

`TEXTE` – **Art. 3.39** : « système de reconnaissance des émotions » = système destiné à identifier ou inférer les émotions ou intentions **sur la base de leurs données biométriques**.

`TEXTE` – **Art. 99.3** : amende jusqu'à **35 000 000 €** ou **7 %** du CA annuel mondial ; **art. 99.6** : pour les PME, le montant le plus faible.

`TEXTE` – **Art. 113 a)** : art. 5 applicable depuis le **2 février 2025** ; b bis), b ter), 1 bis et 1 ter depuis le **2 décembre 2026**.

## Doctrine (CNIL, EDPB, CJUE)

`DOCTRINE` – **Lignes directrices de la Commission sur les pratiques interdites (4 février 2025, non contraignantes)**, points saillants :
- **Reconnaissance des émotions (f)** : l'interdiction couvre l'inférence d'émotions à partir de **données biométriques** (visage, voix, gestes…) de **salariés, candidats, élèves, étudiants** ; elle ne vise pas l'inférence à partir d'un **texte écrit**, ni la détection d'états physiques (fatigue, douleur) qui ne sont pas des émotions ; elle ne vise pas les **clients** d'un centre d'appels (cas relevant alors du haut risque annexe III 1 c et de l'art. 50.3). Exception **sécurité** (ex. détection de somnolence d'un conducteur) interprétée strictement.
- **Manipulation (a) et vulnérabilités (b)** : vise des techniques dépassant la persuasion licite (dark patterns renforcés par l'IA, personnalisation exploitant une détresse) ; le **préjudice important** (physique, psychologique, financier) est une condition cumulative ; les enfants et personnes âgées sont des publics typiquement vulnérables.
- **Notation sociale (c)** : peut concerner des **acteurs privés** ; ce qui est visé est l'usage d'un score pour un traitement défavorable **hors du contexte** d'origine ou disproportionné. Une évaluation légitime et proportionnée dans son contexte (ex. scoring de fraude conforme au droit sectoriel) n'est pas en soi interdite.

`DOCTRINE` – La Commission a publié un **projet d'addendum** aux lignes directrices pour les nouvelles interdictions b bis) / b ter), soumis à **consultation jusqu'au 8 janvier 2027**.

`DOCTRINE` – La **CNIL** rappelle avoir déjà sanctionné sur le fondement du RGPD le moissonnage d'images faciales (Clearview AI, 20 M€) ; l'art. 5.1 e) s'ajoute au RGPD sans le remplacer.

## Interprétation et zones grises

`INTERPRÉTATION` – **Analyse de sentiment sur des mails ou tickets clients** : hors art. 5.1 f (pas biométrique, et clients plutôt que salariés). En revanche, **analyser la voix des téléconseillers** pour inférer stress ou énervement = **interdit** (lieu de travail + biométrie).

`ZONE GRISE` – **Analyse de la voix des clients et des salariés dans le même enregistrement** : l'interdiction vise l'inférence portant sur la personne au travail ; un outil qui produit un « score émotionnel » de l'appel sans distinguer les locuteurs risque d'être requalifié. Lecture prudente : désactiver toute inférence sur la piste salarié.

`ZONE GRISE` – **Chatbot commercial persuasif** : un agent conçu pour maximiser la conversion (urgence artificielle, insistance adaptée au profil émotionnel détecté) peut basculer en 5.1 a) ou b) si un préjudice important est raisonnablement prévisible (ex. crédit à la consommation, publics âgés). La frontière avec le marketing licite n'est pas tranchée ; le droit de la consommation (pratiques commerciales déloyales) s'applique de toute façon.

`INTERPRÉTATION` – **Générateurs d'images génériques intégrés dans une app** : depuis le 2 décembre 2026, intégrer un modèle d'image **sans filtres** empêchant la nudification de personnes réelles identifiables expose le fournisseur de l'app à l'art. 5.1 b bis) si ce résultat est « raisonnablement prévisible et reproductible ». Les filtres de sécurité du fournisseur du modèle ne suffisent que s'ils sont effectivement actifs et fiables dans votre intégration.

`INTERPRÉTATION` – **Proctoring d'examens en ligne** : la détection de comportements interdits (regard hors écran, tiers présent) relève du **haut risque** (annexe III 3 d) ; si l'outil infère aussi **stress/anxiété** de l'étudiant à partir du visage → **interdit** (5.1 f).

## Concrètement pour un dev / une automatisation

- **Non conforme (interdit)** :
  - nœud n8n qui envoie l'audio des appels des commerciaux à une API d'« emotion AI » pour noter leur motivation ;
  - outil RH qui analyse les vidéos d'entretien d'embauche pour inférer « enthousiasme » ou « honnêteté » ;
  - plateforme de formation qui suit l'attention et les émotions des apprenants par webcam ;
  - app « essayage virtuel » qui permet de déshabiller la photo de n'importe qui ;
  - score de « fiabilité citoyenne » d'un client calculé à partir de ses réseaux sociaux et utilisé pour refuser un logement.
- **Généralement hors art. 5 (mais autres règles)** :
  - analyse de sentiment des avis clients ou des mails (RGPD, art. 50 éventuel) ;
  - détection de somnolence d'un chauffeur pour alerte de sécurité (exception sécurité ; RGPD art. 9) ;
  - scoring de leads fondé sur les interactions avec le site, utilisé pour prioriser des relances (RGPD, droit d'opposition) ;
  - générateur d'images avec filtres de sécurité actifs, journalisation des abus et procédure de signalement.
- Garde-fous à coder : filtrage des prompts et des sorties (nudité de personnes réelles, mineurs), refus de traitement des photos de tiers, journalisation, signalement des abus, désactivation des fonctions « émotion » des API vocales/vidéo.

## Signaux d'alerte à repérer dans un audit

- Appels à des API ou options d'« emotion detection », « sentiment from voice », « facial expression analysis », « engagement score » sur des flux **salariés, candidats, élèves**.
- Mots-clés dans les prompts ou le code : `emotion`, `stress level`, `mood`, `honesty`, `deception`, `attention tracking`, `webcam`, `proctor` associés à RH/école.
- Champs de score agrégeant comportements sociaux, réseaux sociaux ou données sans rapport avec la finalité, utilisés pour refuser un service.
- Génération d'images/vidéos à partir de **photos de personnes réelles** sans contrôle du consentement ni filtre NSFW.
- Prompts système incitant à « créer un sentiment d'urgence », « exploiter les hésitations », « cibler les personnes âgées/endettées ».
- Moissonnage de photos de visages (scraping) pour constituer une base d'identification.

## Questions à poser pour trancher

1. Le système infère-t-il des **émotions ou intentions** ? À partir de **données biométriques** (visage, voix, gestes) ou de texte ?
2. Les personnes concernées sont-elles des **salariés, candidats, élèves** (lieu de travail / enseignement) ?
3. Existe-t-il une finalité **médicale ou de sécurité** documentée ?
4. Le système peut-il produire des **contenus intimes** de personnes réelles ? Quels garde-fous techniques sont actifs et testés ?
5. Un score sur des personnes est-il utilisé **hors du contexte** de collecte ou de manière **disproportionnée** ?
6. Le public cible est-il **vulnérable** (âge, handicap, précarité) et un **préjudice important** est-il prévisible ?

## Sources

- AI Act consolidé, art. 5, 3.39, 99, 113 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02024R1689-20260727
- Règlement (UE) 2026/1744 : https://eur-lex.europa.eu/eli/reg/2026/1744/oj/fra
- Commission, lignes directrices pratiques interdites : https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-prohibited-artificial-intelligence-ai-practices-defined-ai-act
- Commission, page de synthèse (lignes directrices + addendum) : https://digital-strategy.ec.europa.eu/en/pages/ai-act-guidelines-prohibitions
- Commission, consultation sur le projet d'addendum : https://digital-strategy.ec.europa.eu/en/consultations/consultation-draft-guidelines-prohibited-practices-ai-systems-generating-non-consensual-intimate
- CNIL, Q/R RIA : https://www.cnil.fr/fr/entree-en-vigueur-du-reglement-europeen-sur-lia-les-premieres-questions-reponses-de-la-cnil

*Ce kit n'est pas un avis juridique.*
