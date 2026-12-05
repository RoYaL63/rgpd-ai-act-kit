---
titre: Enrichissement de contacts B2B (Kaspr, Dropcontact, Lusha, Apollo, Hunter, Breeze Intelligence, scraping)
slug: enrichissement-de-contacts
domaine: rgpd
mis_a_jour: 2026-12-05
articles: ["RGPD art. 4.7-4.8", "RGPD art. 5.1.e", "RGPD art. 6.1.f", "RGPD art. 14", "RGPD art. 15", "RGPD art. 21", "RGPD art. 26", "RGPD art. 28", "RGPD art. 3.2.b", "RGPD art. 45", "RGPD cons. 47", "CPCE art. L.34-5", "Code de la consommation art. L.223-1"]
sources:
  - titre: "CNIL – Aspiration de données : sanction de 240 000 € à l'encontre de KASPR"
    url: https://www.cnil.fr/fr/aspiration-de-donnees-sanction-de-240-000-euros-lencontre-de-la-societe-kaspr
  - titre: "Légifrance – Délibération SAN-2024-020 du 5 décembre 2024"
    url: https://www.legifrance.gouv.fr/cnil/id/CNILTEXT000050791828
  - titre: "CNIL – Clôture de l'injonction prononcée à l'encontre de KASPR (SAN-2026-004, 4 mars 2026)"
    url: https://www.cnil.fr/fr/cloture-de-linjonction-prononcee-lencontre-de-la-societe-kaspr
  - titre: "CNIL – Recommandations aux réutilisateurs de données publiées sur Internet (2024)"
    url: https://www.cnil.fr/sites/cnil/files/2024-06/recommandations_reutilisateurs_donnees_publiees_sur_internet.pdf
  - titre: "CNIL – La prospection commerciale par courrier électronique"
    url: https://www.cnil.fr/fr/la-prospection-commerciale-par-courrier-electronique
  - titre: "Garante privacy – Ouverture d'une instruction contre Lusha Systems (8 avril 2025)"
    url: https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10120565
  - titre: "Garante privacy – Provvedimento n. 542 del 14 luglio 2026 (Lusha, retiré temporairement du site)"
    url: https://www.garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/10275035
  - titre: "UODO (Pologne) – Bisnode : la Cour suprême administrative confirme la décision"
    url: https://uodo.gov.pl/en/553/1572
  - titre: "EDPB – Lignes directrices 1/2024 sur l'art. 6.1.f"
    url: https://www.edpb.europa.eu/documents/guideline/guidelines-12024-on-processing-of-personal-data-based-on-article-61f-gdpr_en
  - titre: "EUR-Lex – Décision 2011/61/UE (adéquation Israël)"
    url: https://eur-lex.europa.eu/eli/dec/2011/61(1)/oj
  - titre: "Commission – Rapport sur le premier réexamen de 11 décisions d'adéquation, COM(2024) 7"
    url: https://commission.europa.eu/system/files/2024-01/JUST_template_comingsoon_Report%20on%20the%20first%20review%20of%20the%20functioning.pdf
  - titre: "Dropcontact – GDPR compliance (page éditeur)"
    url: https://www.dropcontact.com/help/gdpr-compliance
  - titre: "Dropcontact – Does Dropcontact store or exploit my data? (page éditeur)"
    url: https://www.dropcontact.com/help/do-we-store-your-data
  - titre: "Lusha – Data Processing Agreement"
    url: https://www.lusha.com/legal/dpa/
  - titre: "Apollo – GDPR processing notice"
    url: https://www.apollo.io/privacy-policy/processing-notice
  - titre: "Hunter – Privacy policy"
    url: https://hunter.io/privacy-policy
  - titre: "HubSpot – Data Processing Agreement"
    url: https://legal.hubspot.com/dpa
  - titre: "n8n – Nœuds Dropcontact, Hunter, Clearbit"
    url: https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.dropcontact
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
- **Sanctions** : KASPR, **240 000 €** (CNIL, SAN-2024-020, 5 décembre 2024). Lusha, **2 M€** et interdiction de traiter les données des personnes situées en Italie (Garante, 14 juillet 2026, contestée en justice).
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
- `DOCTRINE` **Clôture de l'injonction** (SAN-2026-004 du 4 mars 2026, [CNIL](https://www.cnil.fr/fr/cloture-de-linjonction-prononcee-lencontre-de-la-societe-kaspr)) : KASPR a **supprimé sa base**, cessé toute collecte sur LinkedIn, supprimé le renouvellement automatique de la conservation et traduit son information dans toutes les langues officielles de l'UE. L'astreinte n'a pas été liquidée.

**Réutilisation de données publiques (CNIL)**

- `DOCTRINE` [Recommandations CNIL aux réutilisateurs de données publiées sur Internet (2024)](https://www.cnil.fr/sites/cnil/files/2024-06/recommandations_reutilisateurs_donnees_publiees_sur_internet.pdf) : une donnée accessible en ligne reste une donnée personnelle. Il faut une base légale, respecter les CGU des plateformes, minimiser et informer. Les clients d'un courtier qui prospectent par e-mail ou SMS doivent aussi respecter les règles de consentement.

**Autres autorités européennes**

- `DOCTRINE` **Garante (Italie), Lusha Systems** :
  - instruction ouverte le **8 avril 2025** après des plaintes pour appels commerciaux non sollicités passés avec des numéros issus de la plateforme ([communiqué](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10120565)) ;
  - le même communiqué indique que le Garante sanctionne depuis janvier 2025 des **agences immobilières** qui utilisaient des numéros fournis par un service analogue. Les **clients** de ces outils sont donc aussi exposés ;
  - **décision n° 542 du 14 juillet 2026** : 2 M€, interdiction de traiter les données des personnes situées en Italie et effacement ;
  - la page de la décision indique qu'elle a été **retirée temporairement** du site à la suite d'une ordonnance de référé du **Tribunal de Rome du 8 septembre 2026**, la procédure d'opposition étant pendante ([page Garante](https://www.garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/10275035), consultée le 05/12/2026) ;
  - selon la presse (non vérifié sur le texte, indisponible), le Garante a retenu l'application du RGPD au titre du **suivi du comportement** (art. 3.2.b), car Lusha met à jour les profils dans le temps.
- `DOCTRINE` **UODO (Pologne), Bisnode** (2019) : amende d'environ 943 000 PLN (environ 220 000 €) pour ne pas avoir informé, au titre de l'art. 14, des millions de personnes dont les données venaient de registres publics. La société n'avait pas d'adresse e-mail pour la plupart et invoquait le coût d'un envoi postal. Selon l'[UODO](https://uodo.gov.pl/en/553/1572), la Cour suprême administrative a confirmé le 20 septembre 2023 que l'effort disproportionné s'interprète strictement et ne se réduit pas à un coût financier. **À vérifier** : référence exacte de l'arrêt, et partie de l'amende annulée en première instance.

**Intérêt légitime**

- `DOCTRINE` EDPB, [lignes directrices 1/2024](https://www.edpb.europa.eu/documents/guideline/guidelines-12024-on-processing-of-personal-data-based-on-article-61f-gdpr_en), et CJUE C-252/21 et C-621/22 : test en 3 étapes (intérêt légitime, nécessité, mise en balance), à **documenter**. Un intérêt commercial peut être légitime. Détail dans [bases-legales](bases-legales.md).

## Interprétation et zones grises

**Qui est responsable de quoi ?** (vérifié sur les pages des éditeurs le 05/12/2026)

| Outil | Rôle déclaré par l'éditeur | Hébergement / transferts | Niveau |
|---|---|---|---|
| **Kaspr** | Responsable de sa base (qualification retenue par la CNIL en 2024). Base supprimée et collecte LinkedIn arrêtée en 2026. | Modèle actuel **à vérifier** | `DOCTRINE` |
| **Dropcontact** | Se dit **sous-traitant**, sans base de contacts, résultats générés « en temps réel ». Évoque aussi une sauvegarde temporaire « avant traitement ». Dit avoir été contrôlé par la CNIL en 2019 (procédure close le 6 novembre 2020, sans mesure). | Serveurs européens (AWS UE) selon l'éditeur | `INTERPRÉTATION` (affirmations de l'éditeur, non vérifiées auprès de la CNIL) |
| **Lusha** | DPA : **responsable indépendant** pour les données de sa base fournies au client, sous-traitant pour les données du client. Entité : Lusha Systems, Inc. | « Europe Service » traité en **Israël** ; CCT modules 1 et 2 ; le DPA ne mentionne pas le DPF | `INTERPRÉTATION` |
| **Apollo** | ZenLeads, Inc. (Apollo.io). Sources : réseau de contributeurs de données, scan du web à grande échelle, fournisseurs tiers. Intérêt légitime invoqué. | Hébergement **États-Unis** ; DPF revendiqué, **à vérifier** sur la liste officielle | `INTERPRÉTATION` |
| **Hunter** | Hunter Web Services, Inc. : **responsable** des profils collectés sur le web ; génère des adresses probables à partir des motifs d'un domaine. Retrait via hunter.io/claim. | Serveurs en **Belgique** ; CCT pour les transferts | `INTERPRÉTATION` |
| **HubSpot Breeze Intelligence** (ex-Clearbit) | DPA HubSpot : pour les **produits d'enrichissement**, les parties sont **responsables distincts** (section 10). Le DPA ne nomme pas « Breeze Intelligence » : rattachement **à vérifier**. | DPF + CCT module 1 | `INTERPRÉTATION` |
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
- UODO, Bisnode : https://uodo.gov.pl/en/553/1572
- EDPB, lignes directrices 1/2024 : https://www.edpb.europa.eu/documents/guideline/guidelines-12024-on-processing-of-personal-data-based-on-article-61f-gdpr_en
- Décision 2011/61/UE (Israël) : https://eur-lex.europa.eu/eli/dec/2011/61(1)/oj
- Commission, réexamen des décisions d'adéquation, COM(2024) 7 : https://commission.europa.eu/system/files/2024-01/JUST_template_comingsoon_Report%20on%20the%20first%20review%20of%20the%20functioning.pdf
- Liste DPF : https://www.dataprivacyframework.gov/list
- Dropcontact : https://www.dropcontact.com/help/gdpr-compliance ; https://www.dropcontact.com/help/do-we-store-your-data
- Lusha, DPA : https://www.lusha.com/legal/dpa/
- Apollo, processing notice : https://www.apollo.io/privacy-policy/processing-notice
- Hunter, politique de confidentialité : https://hunter.io/privacy-policy
- HubSpot, DPA : https://legal.hubspot.com/dpa
- n8n, nœuds Dropcontact, Hunter, Clearbit : https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.dropcontact ; https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.hunter ; https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.clearbit
- Fiches liées : [prospection-commerciale](prospection-commerciale.md), [information-transparence](information-transparence.md), [bases-legales](bases-legales.md), [transferts-hors-ue](transferts-hors-ue.md)
