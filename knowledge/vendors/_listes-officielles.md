---
titre: Vérifier soi-même un fournisseur – listes officielles
slug: listes-officielles
domaine: transverse
mis_a_jour: 2026-12-05
sources:
  - titre: "Data Privacy Framework List (Department of Commerce)"
    url: https://www.dataprivacyframework.gov/list
  - titre: "ANS – Liste des hébergeurs certifiés HDS"
    url: https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies
  - titre: "ANSSI – Catalogue des produits et services qualifiés"
    url: https://messervices.cyber.gouv.fr/visas/catalogue-produits-services-profils-de-protection-sites-certifies-qualifies-agrees-anssi.pdf
  - titre: "ANSSI – Prestataires SecNumCloud en cours de qualification"
    url: https://cyber.gouv.fr/offre-de-service/solutions-certifiees-et-qualifiees/services-de-securite-evalue/solutions-en-cours-de-qualification/prestataires-secnumcloud/
  - titre: "Commission européenne – Décisions d'adéquation"
    url: https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en
---

# Vérifier soi-même un fournisseur : les listes officielles

Les fiches `knowledge/vendors/*.yaml` sont datées (`verifie_le`). Avant une décision ou un audit, revérifiez les points qui changent souvent : statut DPF, certification HDS, qualification SecNumCloud. Ce document explique où et comment, d'après l'état des sites au **5 décembre 2026**.

## 1. Data Privacy Framework (transferts UE → États-Unis)

- **URL** : https://www.dataprivacyframework.gov/list (site du Department of Commerce américain).
- **Ce que ça prouve** : la décision d'adéquation UE-US du 10 juillet 2023 ne couvre que les organisations **certifiées et actives** dans cette liste, pour le type de données indiqué (« HR » / « Non-HR »). Sans certification active, il faut un autre outil de transfert (CCT, art. 46 RGPD) et une analyse d'impact des transferts.
- **Comment chercher** :
  1. Ouvrir la liste (page générée en JavaScript : un navigateur est nécessaire, un simple `curl` ne renvoie rien d'utile).
  2. Taper le **nom légal** de l'entité dans le champ « Search » au-dessus des résultats, puis Entrée. La recherche porte sur le nom du participant : chercher aussi la maison mère. Exemple : « Slack » renvoie **Salesforce**, dont Slack Technologies, LLC est une *covered entity*. Il faut cliquer sur « +N Covered Entities » pour voir les filiales couvertes.
  3. Lire, pour chaque cadre (EU-U.S. DPF, UK Extension, Swiss-U.S. DPF), le **statut** et les **données couvertes**. Les statuts observés sont « Active », « Active – Re-certification under Review » (toujours valide, à surveiller) et « Inactive » (onglet *Inactive participants* : ne vaut plus adéquation).
  4. « FULL PROFILE » donne la politique de confidentialité, le mécanisme de recours et la date de prochaine recertification.
- **Pièges** :
  - Le nom commercial ne suffit pas, il faut l'entité juridique : « Airtable » ne renvoie rien.
  - Un éditeur européen (Brevo SAS, Typeform SL, OVH SAS) n'a pas besoin du DPF pour lui-même ; seule sa filiale ou son sous-traitant US peut l'être.
  - Il y avait 3 710 participants au total le 2026-12-05. Le bouton « EXPORT LIST DATA » permet d'archiver la preuve à la date de vérification.
- **Contentieux** : le Tribunal de l'UE a rejeté le recours Latombe contre la décision DPF le 3 septembre 2025. Un pourvoi est pendant devant la Cour de justice (affaire C-703/25 P). Son état en décembre 2026 n'a pas été vérifié : consulter https://curia.europa.eu. Une invalidation ferait basculer tous les fournisseurs « DPF » vers les CCT.

## 2. Hébergeurs de données de santé (HDS) – liste de l'ANS

- **URL** : https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies. Les anciennes URL `.../offres-services/hds/...` redirigent vers celle-ci ; `.../labels-certifications/hebergement-des-donnees-de-sante` renvoie une erreur 403.
- **Cadre** : certification obligatoire pour héberger des données de santé à caractère personnel pour le compte d'un tiers (art. L.1111-8 du code de la santé publique ; procédure du décret n° 2018-137 du 26 février 2018).
- **Format** : tableau HTML paginé (35 pages, **413 hébergeurs** le 2026-12-05), avec les colonnes :
  - *Dénomination de l'hébergeur* (nom de l'entité certifiée, parfois différent de la marque : « OVH GROUPE », « SALESFORCE, INC. - (ENTITY-WIDE) ») ;
  - *Activités HDS couvertes* : 1 sites physiques, 2 infrastructure matérielle, 3 infrastructure virtuelle, 4 plateforme d'hébergement, 5 administration et exploitation, 6 sauvegarde (dont archivage) ;
  - *Version* du référentiel (V1.1 / V2.0) ;
  - *Garanties* : lien vers le document où l'hébergeur indique, pour lui et ses sous-traitants, s'il existe un accès aux données depuis un pays hors EEE (exigences 29 et 30 du référentiel v2) ;
  - *Organisme certificateur*.
- **Filtres** : par activité, par organisme certificateur, par version de certificat, et par lettre initiale (le filtre par lettre n'a pas fonctionné via l'URL lors de nos tests ; la pagination `?page=N` fonctionne).
- **Comment lire** :
  - Vérifier que les **activités** couvrent votre usage. Un SaaS qui gère l'application doit couvrir au moins l'activité 5 (et la 6 pour les sauvegardes). Un IaaS peut n'en couvrir que 1 à 4.
  - Ouvrir le **document de garanties** : la certification porte souvent sur certains produits ou régions seulement. Par exemple, chez Scaleway, seuls certains produits en France, avec un contrat HDS signé.
  - Une certification de la maison mère ne couvre pas automatiquement une filiale. Exemple : les garanties HDS de Salesforce ne mentionnent pas Slack.
- **Résultat de nos vérifications du 2026-12-05** : présents : OVH GROUPE (activités 1-6), SCALEWAY (1-5), CLEVER CLOUD (1-6), AMAZON WEB SERVICES INC, GOOGLE LLC (GCP et Workspace), MICROSOFT CORPORATION, SALESFORCE, INC. Absents : HubSpot, Notion, Airtable, Supabase, Brevo, Stripe, Calendly, Slack (en nom propre), Typeform.

## 3. SecNumCloud (ANSSI)

- **Ce que c'est** : une qualification délivrée par l'ANSSI à des **services** cloud (SaaS, PaaS, CaaS, IaaS), selon le référentiel d'exigences SecNumCloud (version 3.2). Elle porte sur la sécurité et inclut des exigences d'immunité aux lois extra-européennes. Elle est qualifiée au titre de l'article 14 du décret n° 2015-350. C'est un **service** qui est qualifié, pas une entreprise : une société peut avoir un service qualifié et dix autres non qualifiés.
- **Liste officielle** : le catalogue PDF des produits et services qualifiés de l'ANSSI, mis à jour au moins une fois par mois : https://messervices.cyber.gouv.fr/visas/catalogue-produits-services-profils-de-protection-sites-certifies-qualifies-agrees-anssi.pdf (page d'accès : https://cyber.gouv.fr/offre-de-service/solutions-certifiees-et-qualifiees/services-de-securite-evalue/decouvrir-les-solutions-certifiees-qualifiees/). Voir la **section 3.3 « Services d'informatique en nuage (SecNumCloud) »**, qui donne fournisseur, service, type, dates de début et de fin et numéro de décision.
- **Projets en cours** (qui ne valent PAS qualification) : https://cyber.gouv.fr/offre-de-service/solutions-certifiees-et-qualifiees/services-de-securite-evalue/solutions-en-cours-de-qualification/prestataires-secnumcloud/
- **Extrait du catalogue du 03/12/2026** :
  - OVH : Hosted Private Cloud powered by VMware (jusqu'au 29/12/2026), Bare Metal Pod (jusqu'au 24/03/2028), SNC Cloud Platform (jusqu'au 31/07/2029) ;
  - Outscale, Cloud Temple, Orange Business Services (Cloud Avenue), Thales (S3NS), Numspot et d'autres sont également listés ;
  - Scaleway (« Scaleway SecNumCloud ») est seulement **en cours de qualification** ;
  - Clever Cloud n'est pas qualifié et propose une zone « Gouv » hébergée chez Cloud Temple.
- **Astuce** : le PDF est volumineux. `pdftotext -layout catalogue.pdf - | grep -n -A3 "SecNumCloud"` permet de retrouver la section.

## 4. Décisions d'adéquation (art. 45 RGPD)

- **URL** : https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en (les textes des décisions sont sur EUR-Lex).
- **Pays et organisations reconnus** au 2026-12-05 : Andorre, Argentine, Brésil (décisions mutuelles du 27/01/2026), Canada (organisations commerciales), Corée du Sud, États-Unis (**uniquement** les organisations certifiées DPF), Guernesey, Île de Man, Îles Féroé, Israël, Japon, Jersey, Nouvelle-Zélande, Royaume-Uni (renouvelé le 19/12/2025), Suisse, Uruguay, Organisation européenne des brevets (15/07/2025).
- **À surveiller** : réexamens périodiques (Corée réexaminée le 23/07/2026) et négociations en cours (une déclaration UE-Kenya du 16/11/2026 n'est pas une décision adoptée).
- **Pour un fournisseur** : vérifier où se trouvent l'entité qui reçoit les données **et** ses sous-traitants (listes de sous-traitants des fiches). Un hébergement « UE » n'exclut pas un accès depuis un pays tiers pour le support ou la maintenance.

## 5. Routine de vérification conseillée (à chaque audit)

1. Récupérer la liste des sous-traitants à jour de l'éditeur (URL `sous_traitants_url` de la fiche) et noter sa date.
2. Vérifier le statut DPF de chaque entité US concernée (section 1) et exporter la preuve.
3. Pour des données de santé : liste ANS, puis document de garanties, puis contrat HDS (section 2).
4. Pour une exigence de souveraineté ou du secteur public : catalogue ANSSI, avec le nom exact du service et sa date de fin (section 3).
5. Mettre à jour `verifie_le` et `fiabilite` dans la fiche YAML.

*Ce document n'est pas un avis juridique.*
