---
titre: Données sensibles, condamnations, NIR et biométrie
slug: donnees-sensibles
domaine: rgpd
mis_a_jour: 2026-12-05
articles: ["RGPD art. 4.13-15", "RGPD art. 9", "RGPD art. 10", "RGPD art. 35.3.b", "RGPD cons. 51-56", "Loi I&L art. 6", "Loi I&L art. 30", "Loi I&L art. 46", "CSP art. L.1111-8"]
sources:
  - titre: "RGPD – EUR-Lex"
    url: https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
  - titre: "CNIL – Définition : donnée sensible"
    url: https://www.cnil.fr/fr/definition/donnee-sensible
  - titre: "CNIL – Biométrie"
    url: https://www.cnil.fr/fr/biometrie
  - titre: "CNIL – Tout savoir sur le décret « cadre NIR » (protection sociale)"
    url: https://www.cnil.fr/fr/tout-savoir-sur-le-decret-cadre-nir-dans-le-champ-de-la-protection-sociale
  - titre: "CNIL – Numéro d'inscription dans le secteur social : le décret « cadre NIR » en questions"
    url: https://www.cnil.fr/fr/numero-dinscription-des-personnes-dans-le-secteur-social-le-decret-cadre-nir-en-questions
  - titre: "CJUE, 1er août 2022, OT, C-184/20"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-184/20
  - titre: "CJUE, 4 juillet 2023, Meta Platforms, C-252/21"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-252/21
  - titre: "CJUE, 4 octobre 2024, Lindenapotheke, C-21/23"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-21/23
  - titre: "CJUE, 4 octobre 2024, Schrems c. Meta, C-446/21"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-446/21
  - titre: "Parlement européen – Legislative Train, Digital Omnibus"
    url: https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package
---

# Données sensibles, condamnations, NIR et biométrie

## L'essentiel
- Les **catégories particulières** (art. 9.1) sont interdites par principe : origine raciale ou ethnique, opinions politiques, convictions religieuses ou philosophiques, appartenance syndicale, données génétiques, données biométriques servant à identifier une personne de manière unique, santé, vie sexuelle, orientation sexuelle.
- On ne peut les traiter que si l'on dispose **à la fois** d'une base de l'art. 6 **et** d'une exception de l'art. 9.2 (consentement explicite, droit du travail, données manifestement rendues publiques, intérêt public en santé, etc.).
- Une donnée **qui permet de déduire** une information sensible est elle-même sensible (CJUE C-184/20, C-252/21). C'est déterminant pour les LLM qui classent, résument ou profilent.
- Les données relatives aux **condamnations et infractions** (art. 10) ne peuvent être traitées que sous le contrôle de l'autorité publique ou dans les cas prévus par la loi (en France : loi I&L art. 46).
- Le **NIR** (numéro de sécurité sociale) n'est pas une donnée « sensible » au sens de l'art. 9, mais la France l'encadre strictement : son usage n'est permis que dans les cas listés par le décret cadre n° 2019-341.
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

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **CJUE C-184/20 OT (1er août 2022)** : des données qui permettent de **déduire indirectement** une information sensible (le nom du conjoint ou du partenaire révélant l'orientation sexuelle) relèvent de l'art. 9.
- `DOCTRINE` **CJUE C-252/21 Meta (4 juil. 2023)** : collecter des données de navigation sur des sites ou applications qui révèlent une information sensible (site de rencontre, parti politique, application de santé) est un traitement de données sensibles, **même si l'information n'est pas exacte et même si le responsable n'a pas l'intention de l'exploiter**. Visiter un site ou cliquer sur un bouton ne revient pas à rendre **manifestement publiques** ses données.
- `DOCTRINE` **CJUE C-21/23 Lindenapotheke (4 oct. 2024)** : les informations saisies lors de la commande en ligne de médicaments réservés aux pharmacies (même sans ordonnance) sont des données de santé.
- `DOCTRINE` **CJUE C-446/21 Schrems c. Meta (4 oct. 2024)** : une personne qui évoque publiquement son orientation sexuelle la rend « manifestement publique ». Cela n'autorise pas pour autant le traitement d'autres données sensibles la concernant, collectées ailleurs, à des fins publicitaires.
- `DOCTRINE` **CNIL, biométrie** : sur le lieu de travail, règlement type de 2019, avec une préférence pour les dispositifs où le gabarit reste sous le contrôle de la personne (badge, téléphone). Un dispositif biométrique doit être justifié par une nécessité de sécurité renforcée, pas par la simple commodité.
- `DOCTRINE` **CNIL, NIR** : tout usage hors des cas du décret cadre (ou d'un autre texte) est interdit. Le NIR est une donnée « hautement personnelle », ce qui compte parmi les critères d'AIPD.

## Interprétation et zones grises
- `INTERPRÉTATION` **Classification par LLM** : demander à un modèle de détecter un « risque de burn-out » dans des e-mails RH, l'« état de santé » d'un client à partir de tickets de support, ou l'« appartenance syndicale » à partir de messages Slack crée des données sensibles par **inférence**. Il faut alors une exception de l'art. 9.2, sinon c'est interdit, et une AIPD.
- `INTERPRÉTATION` **CV et lettres de motivation** : ils contiennent souvent photo, nationalité, handicap (RQTH), religion implicite. Les envoyer à un LLM pour tri n'est pas en soi interdit, mais il faut minimiser (retirer les champs sensibles avant l'appel) et interdire au modèle d'en tenir compte.
- `ZONE GRISE` **Photos de profil et reconnaissance faciale** : une photo est une donnée ordinaire tant qu'elle ne passe pas par un traitement technique d'identification. Utiliser un modèle de vision qui compare des visages fait basculer en biométrie (art. 9). Décrire une image (« une personne souriante ») reste ordinaire, mais déduire l'origine ou la religion la rend sensible.
- `ZONE GRISE` **Données sensibles « résiduelles » dans un corpus d'entraînement** : aucune exception spécifique n'existe dans le droit en vigueur. **Réforme en cours, non adoptée au 2026-12-05** : le « Digital Omnibus » (COM(2025) 837) prévoit une dérogation pour les données sensibles résiduelles dans le développement et l'exploitation de l'IA, ainsi qu'une exception pour la vérification biométrique sous le seul contrôle de la personne. Le mandat du Conseil (21 oct. 2026) restreint ces exceptions : données résiduelles incidentes dont l'effacement est techniquement impossible ou disproportionné, vérification biométrique « un pour un » seulement. Le Parlement n'a pas encore arrêté sa position.
- **AI Act** : certaines pratiques biométriques sont **interdites** depuis le 2 février 2025 (catégorisation biométrique déduisant les opinions politiques, la religion ou l'orientation sexuelle ; reconnaissance des émotions au travail et à l'école). Voir les fiches AI Act.

## Concrètement pour un dev / une automatisation
- **Avant l'appel LLM** : un nœud Code (n8n) ou un module de texte (Make) qui supprime ou masque les champs sensibles (`health`, `handicap`, `religion`, `photo_url`, `nir`, `numero_secu`) et les motifs connus. Un NIR, par exemple, correspond à la regex `\b[12]\s?\d{2}\s?\d{2}\s?(\d{2}|2A|2B)\s?\d{3}\s?\d{3}\s?\d{2}\b`.
- **Prompt système** : interdire les inférences sensibles (« ne déduis jamais la santé, la religion, l'origine ou l'orientation sexuelle »). Ce n'est **pas suffisant seul**, il faut aussi minimiser en amont.
- **Santé** : un cabinet médical qui automatise ses rappels de rendez-vous traite des données de santé (le motif de consultation, voire la spécialité, révèle l'état de santé). Il faut des outils hébergés chez un **hébergeur HDS** si les données sont hébergées pour le compte du cabinet, un DPA, un chiffrement et une AIPD si c'est à grande échelle.
- **NIR** : ne jamais le collecter dans un formulaire générique, un CRM ou un tableur. Hors paie et déclarations sociales (cas prévus par le décret cadre), c'est presque toujours interdit.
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

## Questions à poser pour trancher
1. Une donnée traitée, ou **déductible** par le traitement (y compris par le LLM), relève-t-elle de l'art. 9.1 ou de l'art. 10 ?
2. Quelle exception de l'art. 9.2 s'applique, et quelle base de l'art. 6 l'accompagne ?
3. Si c'est le consentement : est-il **explicite** et vraiment libre (pas dans un cadre RH) ?
4. Les données de santé sont-elles hébergées pour le compte d'un tiers ? Si oui, l'hébergeur est-il certifié HDS ?
5. Le NIR est-il utilisé ? L'usage figure-t-il dans le décret cadre ?
6. Le traitement est-il à grande échelle ou concerne-t-il des personnes vulnérables ? Si oui, une AIPD a-t-elle été faite ?
7. Peut-on retirer ces données avant l'envoi à un outil tiers ?

## Sources
- RGPD, art. 4, 9, 10, cons. 51 à 56 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- Loi I&L (art. 6, 30, 46) : https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000886460
- Décret cadre NIR n° 2019-341 du 19 avril 2019 (JO du 21 avril 2019), à consulter sur Légifrance ; FAQ CNIL : https://www.cnil.fr/fr/numero-dinscription-des-personnes-dans-le-secteur-social-le-decret-cadre-nir-en-questions
- CNIL, décret cadre NIR : https://www.cnil.fr/fr/tout-savoir-sur-le-decret-cadre-nir-dans-le-champ-de-la-protection-sociale
- CNIL, données sensibles : https://www.cnil.fr/fr/definition/donnee-sensible ; biométrie : https://www.cnil.fr/fr/biometrie
- CJUE C-184/20, C-252/21, C-21/23, C-446/21 : https://curia.europa.eu
- Digital Omnibus (état au 20/11/2026) : https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package
