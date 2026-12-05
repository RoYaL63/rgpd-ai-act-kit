---
titre: Minimisation, pseudonymisation et anonymisation
slug: minimisation-pseudonymisation
domaine: rgpd
mis_a_jour: 2026-12-05
articles: ["RGPD art. 4.1", "RGPD art. 4.5", "RGPD art. 5.1.c", "RGPD art. 11", "RGPD art. 25", "RGPD art. 32.1.a", "RGPD art. 89.1", "RGPD cons. 26", "RGPD cons. 28-29", "RGPD cons. 78"]
sources:
  - titre: "RGPD – EUR-Lex"
    url: https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
  - titre: "G29 – Avis 05/2014 sur les techniques d'anonymisation (WP216, FR)"
    url: https://ec.europa.eu/justice/article-29/documentation/opinion-recommendation/files/2014/wp216_fr.pdf
  - titre: "EDPB – Lignes directrices 01/2025 sur la pseudonymisation (version soumise à consultation)"
    url: https://www.edpb.europa.eu/our-work-tools/documents/public-consultations/2025/guidelines-012025-pseudonymisation_en
  - titre: "EDPB – Lignes directrices 02/2026 sur l'anonymisation, v1.0 du 7 juillet 2026 (consultation)"
    url: https://www.edpb.europa.eu/system/files_en?file=2026-09%2Fedpb_guidelines_202602_anonymisation_v1_en_0.pdf
  - titre: "CJUE, 4 septembre 2025, CEPD c. CRU (SRB), C-413/23 P"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-413/23
  - titre: "CJUE, 19 octobre 2016, Breyer, C-582/14"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-582/14
  - titre: "CJUE, 7 mars 2024, IAB Europe, C-604/22"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-604/22
  - titre: "CJUE, 9 janvier 2025, Mousse, C-394/23"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-394/23
  - titre: "Commission – Proposition « Digital Omnibus » COM(2025) 837"
    url: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025PC0837
  - titre: "Parlement européen – Legislative Train, Digital Omnibus"
    url: https://www.europarl.europa.eu/legislative-train/spotlight-JD26/file-digital-package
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
