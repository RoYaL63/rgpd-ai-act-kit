---
titre: Sous-traitance, DPA et responsabilité conjointe
slug: sous-traitance-dpa
domaine: rgpd
mis_a_jour: 2026-12-05
articles: ["RGPD art. 4.7", "RGPD art. 4.8", "RGPD art. 24", "RGPD art. 26", "RGPD art. 28", "RGPD art. 29", "RGPD art. 30.2", "RGPD art. 32.4", "RGPD art. 33.2", "RGPD art. 82", "RGPD cons. 79-81"]
sources:
  - titre: "RGPD – EUR-Lex"
    url: https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
  - titre: "Décision d'exécution (UE) 2021/915 – clauses contractuelles types art. 28"
    url: https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32021D0915
  - titre: "EDPB – Lignes directrices 07/2020 sur les notions de responsable et de sous-traitant"
    url: https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-072020-concepts-controller-and-processor-gdpr_en
  - titre: "EDPB – Avis 22/2024 sur certaines obligations liées au recours à des sous-traitants"
    url: https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-222024-certain-obligations-following_en
  - titre: "CNIL – Responsable du traitement, sous-traitant : comment bien identifier son rôle ?"
    url: https://www.cnil.fr/fr/rgpd-comment-bien-identifier-son-role
  - titre: "CNIL – Sous-traitant (qualification juridique)"
    url: https://www.cnil.fr/fr/qualification-juridique-sous-traitance
  - titre: "CNIL – Guide du sous-traitant (2017, PDF)"
    url: https://www.cnil.fr/sites/cnil/files/atoms/files/rgpd-guide_sous-traitant-cnil.pdf
  - titre: "CJUE, 29 juillet 2019, Fashion ID, C-40/17"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-40/17
  - titre: "CJUE, 5 juin 2018, Wirtschaftsakademie, C-210/16"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-210/16
  - titre: "CJUE, 5 décembre 2023, Nacionalinis visuomenės sveikatos centras, C-683/21"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-683/21
---

# Sous-traitance, DPA et responsabilité conjointe

## L'essentiel
- Le **responsable de traitement** décide **pourquoi** (finalités) et, pour l'essentiel, **comment** (moyens essentiels) les données sont traitées. Le **sous-traitant** traite **pour son compte et sur ses instructions** (art. 4.7, 4.8).
- Les rôles s'apprécient **selon les faits**, pas selon ce que dit le contrat. Un sous-traitant qui utilise les données pour ses propres finalités devient responsable de ce traitement (art. 28.10).
- Toute sous-traitance exige un **contrat écrit** (DPA) qui contient les clauses de l'art. 28.3. La Commission a publié des clauses types (décision 2021/915).
- **Agence d'automatisation** : elle est en général **sous-traitante** de son client. Les éditeurs SaaS qu'elle utilise (n8n Cloud, Make, OpenAI, Airtable...) sont soit des **sous-traitants ultérieurs** de l'agence (comptes au nom de l'agence), soit des **sous-traitants directs** du client (comptes au nom du client).
- Un sous-traitant ne recrute un sous-traitant ultérieur qu'avec l'**autorisation écrite** du responsable (spécifique ou générale, avec information préalable et droit d'objection), et doit lui imposer les **mêmes obligations** (art. 28.2 et 28.4).
- Si deux acteurs déterminent **ensemble** les finalités et les moyens, ils sont **responsables conjoints** (art. 26) et doivent conclure un accord qui répartit leurs obligations.

## Ce que disent les textes
- `TEXTE` **Art. 28.1** : le responsable ne fait appel qu'à des sous-traitants présentant des **garanties suffisantes**.
- `TEXTE` **Art. 28.2** : pas de sous-traitant ultérieur sans autorisation écrite préalable, spécifique ou générale. Dans le second cas, le responsable est informé de tout changement et peut s'y opposer.
- `TEXTE` **Art. 28.3** : le contrat définit l'objet, la durée, la nature et la finalité du traitement, le type de données, les catégories de personnes, ainsi que les obligations et droits du responsable. Il prévoit que le sous-traitant : a) ne traite que sur **instruction documentée**, y compris pour les transferts hors UE ; b) veille à la **confidentialité** des personnes autorisées ; c) prend les mesures de **sécurité** de l'art. 32 ; d) respecte les conditions de **sous-traitance ultérieure** ; e) **aide** le responsable à répondre aux demandes de droits ; f) l'aide pour les art. 32 à 36 (sécurité, violations, AIPD, consultation préalable) ; g) **supprime ou restitue** les données en fin de prestation ; h) met à disposition les informations nécessaires et permet des **audits**. Le sous-traitant informe immédiatement le responsable si une instruction lui paraît illicite.
- `TEXTE` **Art. 28.4** : les mêmes obligations sont imposées au sous-traitant ultérieur. Le sous-traitant initial reste **pleinement responsable** devant le responsable.
- `TEXTE` **Art. 28.9** : contrat écrit, y compris sous forme électronique.
- `TEXTE` **Art. 28.10** : un sous-traitant qui détermine les finalités et les moyens est considéré comme responsable de ce traitement.
- `TEXTE` **Art. 30.2** : le sous-traitant tient son propre registre. **Art. 33.2** : il notifie toute violation au responsable dans les meilleurs délais.
- `TEXTE` **Art. 26** : les responsables conjoints définissent leurs obligations par un accord, dont les grandes lignes sont mises à la disposition des personnes. Celles-ci peuvent exercer leurs droits auprès de chacun d'eux.
- `TEXTE` **Art. 82.2 et 82.4** : le sous-traitant répond du dommage s'il n'a pas respecté ses obligations propres ou s'il a agi hors des instructions. La responsabilité est solidaire entre les acteurs impliqués.

## Doctrine (CNIL, EDPB, CJUE)
- `DOCTRINE` **EDPB LD 07/2020** : le sous-traitant peut choisir des **moyens non essentiels** (outils, matériel) sans devenir responsable. Les moyens essentiels (quelles données, combien de temps, qui y accède) relèvent du responsable.
- `DOCTRINE` **CJUE C-210/16 Wirtschaftsakademie (2018) et C-40/17 Fashion ID (2019)** : l'administrateur d'une page Facebook ou le site qui intègre un bouton « J'aime » est responsable conjoint avec Facebook, pour la collecte et la transmission. La responsabilité conjointe n'implique pas une responsabilité égale.
- `DOCTRINE` **CJUE C-683/21 (5 déc. 2023)** : une entité qui fait développer une application pour ses besoins peut être responsable même sans avoir traité elle-même les données. La responsabilité conjointe ne suppose pas d'accord formel.
- `DOCTRINE` **EDPB avis 22/2024 (oct. 2024)** : le responsable doit pouvoir connaître l'**identité de tous les sous-traitants de la chaîne**, et l'étendue de ses vérifications dépend du risque. Le DPA doit traiter le cas des demandes d'accès d'autorités de pays tiers.
- `DOCTRINE` **CNIL** : le contrat ne doit pas se contenter de recopier le RGPD. Il doit décrire concrètement le traitement. Le guide du sous-traitant de 2017 propose des exemples de clauses.

## Interprétation et zones grises
- `INTERPRÉTATION` **Agence qui conçoit et opère des workflows pour un client** : elle est sous-traitante (elle traite sur instruction, pour la finalité du client). Si elle **réutilise** les données (benchmark, entraînement, prospection), elle devient responsable de ce traitement.
- `INTERPRÉTATION` **Qui contracte avec l'éditeur SaaS ?** Si le client ouvre lui-même son compte Make, OpenAI ou HubSpot, l'éditeur est **son** sous-traitant et le DPA se signe entre eux. L'agence n'est alors qu'un sous-traitant avec accès. Si l'agence héberge l'instance n8n ou utilise ses propres clés API, l'éditeur est **sous-traitant ultérieur** de l'agence, qui doit obtenir l'autorisation du client et répercuter les obligations.
- `INTERPRÉTATION` **Freelance qui développe sans accès aux données de production** : il n'est pas sous-traitant pour le traitement. Dès qu'il a accès aux exécutions, aux logs ou à la base, il l'est.
- `ZONE GRISE` **Fournisseurs de LLM qui utilisent les données clients pour améliorer leurs modèles** : pour cette réutilisation, ils agissent comme responsables. Une lecture estime que le client doit alors disposer d'une base légale pour cette transmission et en informer les personnes. Une autre estime que la clause d'amélioration rend la qualification de sous-traitant fragile pour l'ensemble. En pratique, il faut privilégier les offres API ou entreprise **sans entraînement** et le vérifier dans le DPA (voir les fiches `vendors`).
- `ZONE GRISE` **Plateformes no-code et analytics** : certaines conditions qualifient l'éditeur de responsable conjoint pour des usages propres (statistiques, sécurité, amélioration). Il faut lire le DPA, pas seulement la page marketing.

## Concrètement pour un dev / une automatisation
- **Checklist DPA (art. 28.3)** :
  - [ ] Objet, durée, nature, finalité, types de données, catégories de personnes décrits concrètement
  - [ ] Traitement uniquement sur instruction documentée (y compris pour les transferts)
  - [ ] Confidentialité du personnel
  - [ ] Mesures de sécurité en annexe (chiffrement, accès, journalisation, sauvegardes)
  - [ ] Sous-traitants ultérieurs : liste, mode d'autorisation, préavis, droit d'objection
  - [ ] Assistance pour les droits des personnes (délai, format)
  - [ ] Notification des violations au responsable (délai chiffré, par exemple 24 à 48 h, contenu)
  - [ ] Assistance AIPD et consultation préalable
  - [ ] Suppression ou restitution en fin de contrat, avec attestation
  - [ ] Audits et documentation
  - [ ] Transferts hors UE : localisation, garanties (DPF, CCT module 2 ou 3)
  - [ ] Interdiction de réutiliser les données (dont l'entraînement d'IA)
- **Pour une agence** : un DPA cadre avec chaque client + une annexe par projet (workflows, outils, données) + une liste tenue à jour des sous-traitants ultérieurs (n8n, hébergeur, fournisseur LLM, SMTP...).
- **Instance n8n auto-hébergée par l'agence** : l'hébergeur (OVHcloud, Hetzner, Scaleway...) est sous-traitant ultérieur. Indiquez la région et le DPA de l'hébergeur.
- **Non conforme** : utiliser la clé API OpenAI personnelle d'un développeur pour le workflow d'un client, sans DPA ni information du client.

## Signaux d'alerte à repérer dans un audit
- Pas de DPA, ou une simple référence au « RGPD » dans les CGV de l'agence.
- DPA de l'éditeur non accepté : case non cochée dans la console, ou offre gratuite ou grand public sans DPA.
- Credentials du workflow au nom d'une autre entité que le client (clé API de l'agence, compte Gmail personnel).
- Conditions de l'éditeur contenant « améliorer nos services ou modèles », « entraînement », « données agrégées » sans opt-out.
- Liste des sous-traitants ultérieurs introuvable ; pas de mécanisme d'information sur les changements.
- Workflow JSON : nœuds vers des services non listés dans le DPA (`httpRequest` vers un domaine inconnu, nœuds communautaires `n8n-nodes-*` d'éditeurs non identifiés).
- Brief : « le client nous envoie son export CRM, on s'en servira aussi pour nos démos ».
- Absence de clause de fin de contrat : l'instance n8n et ses exécutions restent chez l'agence après la mission.

## Questions à poser pour trancher
1. Qui décide de la finalité et des moyens essentiels (quelles données, quelle durée, qui y accède) ?
2. Le prestataire réutilise-t-il les données pour son propre compte (entraînement, statistiques, prospection) ?
3. Au nom de qui sont ouverts les comptes et les clés API des outils ?
4. Un DPA conforme à l'art. 28.3 est-il signé à chaque maillon de la chaîne ?
5. Les sous-traitants ultérieurs sont-ils connus, autorisés, et liés par les mêmes obligations ?
6. Y a-t-il des transferts hors UE à un maillon quelconque de la chaîne ?
7. Les acteurs poursuivent-ils une finalité commune ? Si oui, s'agit-il de responsables conjoints, avec un accord art. 26 ?

## Sources
- RGPD, art. 4, 26, 28, 29, 82 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32016R0679
- Clauses types art. 28 (décision 2021/915) : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32021D0915
- EDPB, LD 07/2020 : https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-072020-concepts-controller-and-processor-gdpr_en
- EDPB, avis 22/2024 : https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-222024-certain-obligations-following_en
- CNIL, identifier son rôle : https://www.cnil.fr/fr/rgpd-comment-bien-identifier-son-role ; sous-traitant : https://www.cnil.fr/fr/qualification-juridique-sous-traitance ; guide du sous-traitant : https://www.cnil.fr/sites/cnil/files/atoms/files/rgpd-guide_sous-traitant-cnil.pdf
- CJUE C-210/16, C-40/17, C-683/21 : https://curia.europa.eu
