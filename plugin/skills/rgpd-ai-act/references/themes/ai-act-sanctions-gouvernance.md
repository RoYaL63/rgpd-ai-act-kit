---
titre: AI Act – Sanctions, autorités (UE et France), Bureau de l'IA, bacs à sable
slug: ai-act-sanctions-gouvernance
domaine: ai-act
mis_a_jour: 2026-12-05
articles: ["AI Act art. 57-59", "AI Act art. 64-70", "AI Act art. 74-75 quinquies", "AI Act art. 85-87", "AI Act art. 99", "AI Act art. 100", "AI Act art. 101", "Règl. (UE) 2026/1744 art. 1er points 22, 31-32, 38"]
sources:
  - titre: "AI Act consolidé au 27.7.2026"
    url: https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02024R1689-20260727
  - titre: "Commission – Autorités de surveillance du marché au titre de l'AI Act (liste par État membre, mise à jour 25.11.2026)"
    url: https://digital-strategy.ec.europa.eu/en/policies/market-surveillance-authorities-under-ai-act
  - titre: "DGE – Les autorités compétentes pour la mise en œuvre du règlement européen sur l'IA"
    url: https://www.entreprises.gouv.fr/priorites-et-actions/transition-numerique/soutenir-le-developpement-de-lia-au-service-de-0
  - titre: "Sénat – Dossier législatif PJL n° 118 (2025-2026) d'adaptation au droit de l'UE (DDADUE)"
    url: https://www.senat.fr/dossier-legislatif/pjl25-118.html
  - titre: "Sénat – Texte adopté n° 63 (18.2.2026)"
    url: https://www.senat.fr/leg/tas25-063.html
  - titre: "Commission – Enforcement framework of the AI Act (communiqué IP/26/1714)"
    url: https://ec.europa.eu/commission/presscorner/detail/en/ip_26_1714
  - titre: "Commission – Bureau européen de l'IA"
    url: https://digital-strategy.ec.europa.eu/en/policies/ai-office
---

# AI Act – Sanctions, autorités, Bureau de l'IA, bacs à sable

## L'essentiel

- **Plafonds d'amendes (art. 99)** : **35 M€ / 7 %** du CA mondial pour les pratiques interdites ; **15 M€ / 3 %** pour la plupart des autres obligations (fournisseurs, **déployeurs** art. 26, **transparence art. 50**, chaîne de valeur art. 25.2 et 25.4) ; **7,5 M€ / 1 %** pour informations inexactes. Le **montant le plus élevé** s'applique, sauf pour les **PME** (le plus faible) et, depuis l'omnibus, pour les **petites entreprises à moyenne capitalisation** (le plus faible, pour les § 4 et 5).
- **GPAI** : amendes de la **Commission** jusqu'à **3 % / 15 M€** (art. 101), applicables depuis le **2 août 2026**.
- **Gouvernance UE** : **Bureau de l'IA** (Commission) pour les modèles GPAI et, depuis l'omnibus, seul compétent pour les systèmes bâtis sur un modèle GPAI du **même fournisseur** et les systèmes intégrés aux très grandes plateformes ; **Comité européen de l'IA** (États membres) ; forum consultatif ; groupe scientifique.
- **France au 2026-12-05** : la Commission liste la **DGCCRF** comme point de contact, **avec un astérisque « désignation en attente d'adoption finale »**. Le projet de loi **DDADUE** (adopté par le **Sénat le 18 février 2026**, transmis à l'Assemblée le 20 février) répartit les compétences entre **CNIL** (pratiques interdites c à h, la majorité du haut risque annexe III, art. 50.3), **DGCCRF** (manipulation/vulnérabilités, transparence art. 50.1, 50.2 et 50.4 al. 1, formation professionnelle) et autorités sectorielles (ACPR, ANSM, juridictions…). **Pas de promulgation identifiée.**
- **Bacs à sable** : au moins un bac à sable national **opérationnel au plus tard le 2 août 2027** (délai prolongé par l'omnibus) ; bac à sable **UE** possible par le Bureau de l'IA.
- Pour un dev : le risque immédiat en France vient moins des amendes AI Act (autorités non encore formellement en place) que de la **CNIL (RGPD)**, de la **DGCCRF (droit de la consommation)** et du **contentieux** ; mais l'AI Act est **directement applicable** et la désignation peut intervenir à tout moment.

## Ce que disent les textes

`TEXTE` – **Art. 99** :
- 99.1 (omnibus) : les États membres fixent le régime de sanctions (amendes, **avertissements**, mesures non monétaires), effectives, proportionnées, dissuasives, en tenant compte des intérêts et de la **viabilité économique** des PME et petites ETI ;
- 99.3 : art. 5 → jusqu'à **35 000 000 €** ou **7 %** du CA annuel mondial ;
- 99.4 : jusqu'à **15 000 000 €** ou **3 %** pour les obligations des fournisseurs (art. 16), mandataires (22), importateurs (23), distributeurs (24), **art. 25.2 et 25.4** (ajout omnibus, d bis), **déployeurs (26)**, organismes notifiés, **transparence (50)** ;
- 99.5 : informations inexactes, incomplètes ou trompeuses → **7 500 000 €** ou **1 %** ;
- 99.6 : PME (y compris jeunes pousses) → le **plus faible** des deux montants ; 99.6 bis (omnibus) : idem pour les **petites entreprises à moyenne capitalisation** (§ 4 et 5) ;
- 99.7 : critères (nature, gravité, durée, nombre de personnes, sanctions déjà prononcées pour les mêmes faits, taille, coopération, intention/négligence…).

`TEXTE` – **Art. 100** : amendes du **CEPD** aux institutions de l'UE. **Art. 101** : amendes de la Commission aux fournisseurs GPAI (3 % / 15 M€).

`TEXTE` – **Art. 75 à 75 quinquies (omnibus)** : compétence exclusive du **Bureau de l'IA** pour les systèmes fondés sur un modèle GPAI du même fournisseur (hors annexe I, annexe III point 2, répression, établissements financiers, justice) et les systèmes constituant ou intégrés à une très grande plateforme/moteur (DSA) ; pouvoirs d'une autorité de surveillance du marché, inspections, **engagements**, décisions de non-conformité, amendes (art. 99 § 3 à 7 mutatis mutandis) et **astreintes** jusqu'à **5 % du CA journalier moyen**, prescription de cinq ans, publication des décisions.

`TEXTE` – **Art. 70** : chaque État membre désigne au moins une **autorité notifiante** et une **autorité de surveillance du marché**, et un **point de contact unique** (échéance : 2 août 2025, art. 113 b). **Art. 74.8** : pour l'annexe III point 1 (biométrie) lorsqu'elle est utilisée à des fins répressives, de gestion des frontières, de justice et démocratie, et pour les points 6, 7 et 8, les États désignent les **autorités de protection des données** ou une autorité répondant aux conditions de la directive 2016/680. **Art. 85** : droit de **réclamation** auprès d'une autorité de surveillance du marché. **Art. 86** : droit à **explication** des décisions individuelles. **Art. 87** : protection des **lanceurs d'alerte**.

`TEXTE` – **Art. 57.1 (omnibus)** : bac à sable réglementaire national **opérationnel au plus tard le 2 août 2027** ; 57.3 bis : bac à sable **UE** par le Bureau de l'IA pour les systèmes de l'art. 75.1, avec accès prioritaire PME/petites ETI ; 57.10 : association des **autorités de protection des données** ; **art. 59** : traitement ultérieur de données personnelles dans le bac à sable sous conditions.

## Doctrine (CNIL, EDPB, CJUE)

`DOCTRINE` – **Commission, liste des autorités de surveillance du marché (mise à jour 25 novembre 2026)** : pour la France, **DGCCRF**, marquée d'un astérisque signifiant que la **décision nationale de désignation est en attente d'adoption finale**.

`DOCTRINE` – **DGE/DGCCRF, projet de schéma de gouvernance (9 septembre 2025)** : désignation d'**autorités existantes** selon leurs compétences sectorielles ; **DGCCRF** coordinatrice et **point de contact unique** (art. 70.2) ; **DGE** pour la coordination stratégique et la représentation au Comité IA ; contacts : `reglement-ia@dgccrf.finances.gouv.fr`, `reglement-ia.dge@finances.gouv.fr`.

`INTERPRÉTATION` (lecture d'un projet de loi **non définitif**, répartition non tranchée) – **Projet de loi DDADUE, texte adopté par le Sénat n° 63 du 18 février 2026** :
- **CNIL** (nouveau titre IV quinquies de la loi Informatique et libertés, art. 124-9 s.) : pratiques interdites **art. 5.1 c à h** ; haut risque **annexe III points 1, 4 (emploi), 6, 7, 8**, point **3 (éducation)** hors formation professionnelle, point **5** hors crédit/assurance relevant des établissements financiers ; **art. 50.3** (émotions, biométrie) ; coopération avec l'**Arcom** (processus électoraux) ; rôle d'organisme notifié pour certains certificats ;
- **DGCCRF** (code de la consommation, art. L. 511-7, 35°) : **art. 5.1 a, b et c**, **art. 50.1, 50.2 et 50.4 premier alinéa**, et haut risque **annexe III point 3 pour la formation professionnelle** ;
- **Conseil d'État, Cour de cassation, Cour des comptes** : IA utilisée par les juridictions (annexe III 8 a) ;
- recours possible à l'expertise du **PEReN** et de l'**ANSSI** ; échanges d'informations entre autorités pour éviter le cumul de poursuites ;
- **habilitation à légiférer par ordonnance** (6 mois après promulgation) notamment pour les **bacs à sable** et essais en conditions réelles.

`DOCTRINE` – **CNIL (Q/R RIA, mis à jour 17 août 2026)** : rappelle la gouvernance européenne et le rôle prévu des autorités de protection des données dans la surveillance de nombreux systèmes haut risque ; la CNIL reste pleinement compétente au titre du RGPD.

## Interprétation et zones grises

`INTERPRÉTATION` – **Statut au 2026-12-05** : à notre connaissance, le DDADUE n'a été ni adopté définitivement ni promulgué (dernière mise à jour du dossier Sénat constatée : 4 septembre 2026 ; Commission : astérisque au 25 novembre 2026). La répartition ci-dessus est donc **prévisionnelle** et peut changer à l'Assemblée nationale.

`ZONE GRISE` – **Sanctionner sans autorité désignée ni régime national** : l'AI Act est directement applicable, mais l'art. 99 renvoie aux États membres pour le régime. Lecture 1 : aucune amende nationale possible avant la loi ; lecture 2 : des autorités disposant déjà de pouvoirs généraux (DGCCRF via le code de la consommation, CNIL via le RGPD) peuvent agir sur des faits connexes. Les deux lectures convergent : risque AI Act « pur » faible à très court terme, risque RGPD/consommation réel.

`ZONE GRISE` – **Chevauchement sur l'art. 5.1 c (notation sociale)**, cité à la fois dans la compétence CNIL et DGCCRF dans le texte sénatorial ; le mécanisme d'information mutuelle (art. 55-2 du projet) vise à éviter le cumul.

`INTERPRÉTATION` – **Agents et chatbots** : selon le schéma projeté, un chatbot sans mention IA relèverait de la **DGCCRF** (art. 50.1), alors qu'un outil de tri de CV relèverait de la **CNIL** (annexe III point 4) – ce qui facilite les contrôles croisés RGPD/AI Act par la CNIL.

## Concrètement pour un dev / une automatisation

- **Chatbot sans mention IA** (art. 50.1) : jusqu'à 15 M€ / 3 % (le plus faible pour une PME) – autorité projetée : DGCCRF.
- **Agent n8n de tri de CV** (haut risque à partir du 2 décembre 2027) : manquements des déployeurs (art. 26) et fournisseurs (art. 16) → 15 M€ / 3 % ; autorité projetée : CNIL, qui contrôle déjà le RGPD du même traitement.
- **Outil d'analyse émotionnelle des salariés** (art. 5.1 f) : jusqu'à 35 M€ / 7 % ; autorité projetée : CNIL.
- **Réponse inexacte** à une demande d'autorité : 7,5 M€ / 1 %.
- Préparer un **dossier de conformité** consultable (inventaire, qualification, mentions, AIPD, journaux, formation) : c'est ce qui sera demandé lors d'un contrôle ; les critères de l'art. 99.7 récompensent la **coopération** et les mesures prises.
- Projet innovant à risque : surveiller l'ouverture du **bac à sable** national (ordonnance prévue) ou UE.

## Signaux d'alerte à repérer dans un audit

- Absence de tout dossier de conformité AI Act (inventaire, qualification, preuves de transparence et de formation).
- Contrats sans clause sur la coopération avec les autorités ni sur la conservation des journaux et de la documentation.
- Documentation interne affirmant que « la CNIL est l'autorité unique de l'AI Act en France » ou que « la DGCCRF contrôle tout » → simplification erronée.
- Organisation se pensant à l'abri faute d'autorité désignée → ignore l'applicabilité directe et le risque RGPD/consommation.
- Pas de procédure de **réclamation** ni d'**explication** pour les personnes affectées par des décisions assistées par IA (art. 85-86).
- Pas de canal d'alerte interne couvrant les violations de l'AI Act (art. 87).

## Questions à poser pour trancher

1. Quel est le statut actuel du projet de loi DDADUE (Assemblée nationale, CMP, promulgation) et des décrets ?
2. Quelle autorité serait compétente pour le cas d'usage (pratique interdite, haut risque annexe III point X, transparence) ?
3. L'organisation est-elle une **PME** ou une **petite entreprise à moyenne capitalisation** (plafonds au plus faible) ?
4. Le système repose-t-il sur un modèle GPAI du **même fournisseur** (compétence du Bureau de l'IA) ?
5. Un projet aurait-il intérêt à entrer dans un **bac à sable** (national d'ici le 2 août 2027, ou UE) ?

## Sources

- AI Act consolidé (art. 57-59, 64-75 quinquies, 85-87, 99-101) : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02024R1689-20260727
- Règlement (UE) 2026/1744 : https://eur-lex.europa.eu/eli/reg/2026/1744/oj/fra
- Commission, autorités de surveillance du marché : https://digital-strategy.ec.europa.eu/en/policies/market-surveillance-authorities-under-ai-act
- Commission, Bureau de l'IA : https://digital-strategy.ec.europa.eu/en/policies/ai-office
- Commission, cadre d'application (IP/26/1714) : https://ec.europa.eu/commission/presscorner/detail/en/ip_26_1714
- DGE, autorités compétentes et schéma de gouvernance : https://www.entreprises.gouv.fr/priorites-et-actions/transition-numerique/soutenir-le-developpement-de-lia-au-service-de-0
- DGE, schéma de gouvernance (PDF, sept. 2025) : https://www.entreprises.gouv.fr/files/files/Priorites-et-actions/Transition-numerique/202509-reglement-ia-schema-gouvernance.pdf
- Sénat, dossier législatif DDADUE : https://www.senat.fr/dossier-legislatif/pjl25-118.html
- Sénat, texte adopté n° 63 : https://www.senat.fr/leg/tas25-063.html
- CNIL, Q/R RIA : https://www.cnil.fr/fr/entree-en-vigueur-du-reglement-europeen-sur-lia-les-premieres-questions-reponses-de-la-cnil

*Ce kit n'est pas un avis juridique.*
