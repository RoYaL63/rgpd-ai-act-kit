---
titre: Analyse d'impact relative à la protection des données (AIPD)
slug: aipd
domaine: rgpd
mis_a_jour: 2026-12-05
articles: ["RGPD art. 35", "RGPD art. 36", "RGPD art. 39.1.c", "RGPD cons. 84", "RGPD cons. 89-95"]
sources:
  - titre: "RGPD – EUR-Lex"
    url: https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
  - titre: "CNIL – L'analyse d'impact relative à la protection des données (AIPD)"
    url: https://www.cnil.fr/fr/RGPD-analyse-impact-protection-des-donnees-aipd
  - titre: "CNIL – Ce qu'il faut savoir sur l'AIPD"
    url: https://www.cnil.fr/fr/ce-quil-faut-savoir-sur-lanalyse-dimpact-relative-la-protection-des-donnees-aipd
  - titre: "CNIL – Liste des traitements pour lesquels une AIPD est requise (PDF)"
    url: https://www.cnil.fr/sites/cnil/files/atoms/files/liste-traitements-aipd-requise.pdf
  - titre: "CNIL – Liste des traitements pour lesquels une AIPD n'est pas requise (PDF)"
    url: https://www.cnil.fr/sites/cnil/files/atoms/files/liste-traitements-aipd-non-requise.pdf
  - titre: "CNIL – Outil PIA"
    url: https://www.cnil.fr/fr/outil-pia-telechargez-et-installez-le-logiciel-de-la-cnil
  - titre: "G29 (repris par l'EDPB) – Lignes directrices AIPD, WP248 rev.01 (FR, PDF)"
    url: https://www.cnil.fr/sites/default/files/atoms/files/wp248_rev.01_fr.pdf
  - titre: "CNIL – Fiches pratiques IA"
    url: https://www.cnil.fr/fr/les-fiches-pratiques-ia
  - titre: "Parlement européen – Legislative Train, Digital Omnibus"
    url: https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package
---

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
