---
titre: Durées de conservation et purge
slug: conservation
domaine: rgpd
mis_a_jour: 2026-12-05
articles: ["RGPD art. 5.1.e", "RGPD art. 5.2", "RGPD art. 13.2.a", "RGPD art. 17.1.a", "RGPD art. 25.2", "RGPD art. 30.1.f", "RGPD art. 89", "RGPD cons. 39"]
sources:
  - titre: "RGPD – EUR-Lex"
    url: https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
  - titre: "CNIL – Les durées de conservation des données"
    url: https://www.cnil.fr/fr/les-durees-de-conservation-des-donnees
  - titre: "CNIL – Recommandation journalisation (durées des traces)"
    url: https://www.cnil.fr/fr/la-cnil-publie-une-recommandation-relative-aux-mesures-de-journalisation
  - titre: "CNIL – Cookies et autres traceurs"
    url: https://www.cnil.fr/fr/cookies-et-autres-traceurs
  - titre: "CNIL – Sanction FREE MOBILE et FREE (janvier 2026)"
    url: https://www.cnil.fr/fr/sanction-free-2026
  - titre: "CNIL – Sanction KASPR (décembre 2024)"
    url: https://www.cnil.fr/fr/aspiration-de-donnees-sanction-de-240-000-euros-lencontre-de-la-societe-kaspr
  - titre: "CJUE, 4 octobre 2024, Schrems c. Meta, C-446/21"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-446/21
---

# Durées de conservation et purge

## L'essentiel
- Les données ne sont conservées que le temps **nécessaire à la finalité** (art. 5.1.e). Ensuite, elles sont supprimées, **anonymisées** ou, si une obligation l'impose, placées en **archivage intermédiaire** à accès restreint.
- La durée (ou les critères qui la déterminent) doit être **fixée à l'avance**, **annoncée** dans l'information (art. 13.2.a) et inscrite au **registre** (art. 30.1.f).
- La CNIL distingue **trois phases** : base active (usage courant), archivage intermédiaire (obligation légale ou contentieux, accès limité), archivage définitif (rare, valeur historique), ou destruction.
- La CNIL publie des **référentiels** et un guide qui donnent des durées de référence par secteur et par finalité.
- La conservation **illimitée** ou « au cas où » est l'un des motifs de sanction les plus fréquents (Free Mobile 2026, KASPR 2024).
- En automatisation, la donnée se **duplique** : historique d'exécutions, logs, fichiers temporaires, bases vectorielles, rétention chez le fournisseur LLM. **Chaque copie** a besoin d'une durée et d'une purge automatique.

## Ce que disent les textes
- `TEXTE` **Art. 5.1.e** : données conservées sous une forme permettant l'identification pendant une durée n'excédant pas celle nécessaire au regard des finalités. Une conservation plus longue n'est admise que pour l'archivage dans l'intérêt public, la recherche ou la statistique (art. 89), avec des garanties.
- `TEXTE` **Cons. 39** : la durée doit être limitée au strict minimum. Le responsable devrait fixer des **délais pour l'effacement ou pour un examen périodique**.
- `TEXTE` **Art. 13.2.a / 14.2.a** : information sur la durée de conservation ou, si c'est impossible, sur les critères utilisés pour la déterminer.
- `TEXTE` **Art. 17.1.a** : droit à l'effacement lorsque les données ne sont plus nécessaires.
- `TEXTE` **Art. 25.2** : protection des données **par défaut**. Par défaut, seules les données nécessaires sont traitées, y compris pour leur durée de conservation.
- `TEXTE` **Obligations légales françaises** (exemples) : pièces comptables, **10 ans** (C. com., art. L.123-22) ; prescription civile de droit commun, **5 ans** (C. civ., art. 2224), qui justifie souvent l'archivage intermédiaire des contrats.

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **CNIL, durées de référence** (guide et référentiels, à vérifier par secteur) :
  - **Prospects** : 3 ans à compter de la collecte ou du dernier contact émanant du prospect.
  - **Clients** : durée de la relation commerciale. Prospection des anciens clients : 3 ans après la fin de la relation.
  - **Candidats non retenus** : 2 ans maximum après le dernier contact (référentiel recrutement), sauf opposition du candidat.
  - **Traceurs (cookies)** : durée de vie de 13 mois maximum. Données de mesure d'audience exemptées conservées 25 mois maximum. Choix de consentement conservé 6 mois (recommandation).
  - **Journaux (logs)** : de 6 mois à 1 an en principe (recommandation journalisation 2021).
  - **Vidéosurveillance** : quelques jours, 1 mois au maximum.
  - **Données de carte bancaire** : supprimées après la transaction, sauf archivage pour une éventuelle contestation (13 mois, ou 15 mois en cas de débit différé) ou accord exprès pour faciliter les paiements ultérieurs.
- `DOCTRINE` **CJUE C-446/21 Schrems c. Meta (4 oct. 2024)** : conserver et utiliser **sans limite de durée** toutes les données d'un utilisateur à des fins publicitaires viole le principe de minimisation (et de limitation).
- `DOCTRINE` **CNIL, sanction Free Mobile (janv. 2026)** : conservation excessive des données d'anciens abonnés, sans tri pour ne garder que ce qu'exige la comptabilité. La CNIL a ordonné un tri et une purge dans un délai de 6 mois.
- `DOCTRINE` **CNIL, sanction KASPR (déc. 2024)** : renouvellement **automatique** de la durée de conservation (relancée lors des mises à jour des données) jugé contraire à l'art. 5.1.e. La CNIL a enjoint d'y mettre fin.

## Interprétation et zones grises
- `INTERPRÉTATION` **Historique d'exécutions n8n ou Make** : c'est un traitement à part entière (débogage, preuve). Une durée courte (7 à 30 jours) est généralement proportionnée. Au-delà, il faut une justification documentée.
- `INTERPRÉTATION` **Bases vectorielles (RAG)** : les chunks issus de documents ou de conversations doivent suivre la durée des données sources. Supprimer la source sans supprimer les embeddings ne suffit pas.
- `ZONE GRISE` **Rétention chez le fournisseur LLM** (par exemple pour la surveillance des abus, ou une conservation imposée par une procédure judiciaire aux États-Unis) : elle échappe en partie au contrôle du client. Une lecture suffisante consiste à documenter cette rétention dans le DPA et l'information, et à choisir des options de rétention nulle ou réduite quand elles existent. Une lecture plus stricte exclut l'outil pour les données sensibles. Voir les fiches `vendors`.
- `ZONE GRISE` **Sauvegardes** : on ne purge pas immédiatement chaque sauvegarde. Il faut documenter le cycle de rotation, et une donnée restaurée doit être re-purgée.

## Concrètement pour un dev / une automatisation
- **Matrice de conservation** : pour chaque table, outil et copie : durée active · événement déclencheur (date de collecte, dernier contact, fin de contrat) · action en fin de durée (suppression, anonymisation, archivage) · mécanisme (job, TTL, paramètre de l'outil).
- **Purge automatisée** : un workflow planifié (Schedule Trigger quotidien ou hebdomadaire) qui sélectionne `last_contact_at < now() - 3 ans` dans le CRM, appelle le sous-workflow de suppression en cascade (voir fiche `droits-des-personnes`) et journalise le nombre d'enregistrements supprimés.
- **n8n** : `EXECUTIONS_DATA_PRUNE=true`, `EXECUTIONS_DATA_MAX_AGE` (en heures, par exemple 168 pour 7 jours), `EXECUTIONS_DATA_PRUNE_MAX_COUNT`. Désactiver la sauvegarde des exécutions réussies (`saveDataSuccessExecution: none`) pour les workflows sensibles. Supprimer les fichiers binaires temporaires.
- **Make** : régler la rétention de l'historique selon l'offre, activer l'option qui empêche le stockage des données d'exécution pour les scénarios sensibles, et vider les data stores.
- **Bases** : TTL natif (index TTL MongoDB, `expire` Redis, job `pg_cron` Postgres), champs `created_at`, `last_activity_at`, `retention_until`.
- **LLM** : préférer les options sans rétention ou avec une rétention minimale, ne pas stocker les prompts complets dans les logs applicatifs, et purger l'historique des conversations du chatbot selon une durée définie.
- **Non conforme** : un Google Sheet « tous les leads depuis 2019 » alimenté par Zapier, sans aucune suppression.

## Signaux d'alerte à repérer dans un audit
- Politique de confidentialité avec « aussi longtemps que nécessaire » sans critère, ou « indéfiniment », ou aucune durée.
- Workflow JSON : aucun Schedule Trigger de purge ; `saveDataSuccessExecution: "all"` sans purge ; nœuds `append` vers un tableur sans suppression symétrique.
- Variables d'environnement n8n sans `EXECUTIONS_DATA_PRUNE` (selon la version, la purge par défaut peut être insuffisante pour un usage à données sensibles).
- Tables sans champ de date d'activité permettant de calculer la fin de conservation.
- Renouvellement automatique de la durée à chaque mise à jour technique de l'enregistrement (cas KASPR).
- Anciens clients et prospects mélangés sans statut, ce qui rend la purge impossible.
- Brief : « on garde tout, ça pourra servir pour entraîner un modèle plus tard ».

## Questions à poser pour trancher
1. Quelle est la finalité, et à quel moment est-elle atteinte ?
2. Une obligation légale impose-t-elle une conservation, et pour quelles données exactement ?
3. Existe-t-il un référentiel CNIL pour ce secteur ou cette finalité ?
4. Où se trouvent toutes les copies (logs, exécutions, sauvegardes, embeddings, prestataires) ?
5. La purge est-elle automatisée, journalisée et testée ?
6. L'anonymisation est-elle réelle (voir fiche `minimisation-pseudonymisation`) ou s'agit-il d'une simple pseudonymisation ?

## Sources
- RGPD, art. 5.1.e, 13, 17, 25, 30 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- CNIL, durées de conservation : https://www.cnil.fr/fr/les-durees-de-conservation-des-donnees
- CNIL, journalisation : https://www.cnil.fr/fr/la-cnil-publie-une-recommandation-relative-aux-mesures-de-journalisation
- CNIL, cookies : https://www.cnil.fr/fr/cookies-et-autres-traceurs
- CNIL, sanction Free : https://www.cnil.fr/fr/sanction-free-2026 ; sanction KASPR : https://www.cnil.fr/fr/aspiration-de-donnees-sanction-de-240-000-euros-lencontre-de-la-societe-kaspr
- CJUE C-446/21 : https://curia.europa.eu/juris/liste.jsf?num=C-446/21
