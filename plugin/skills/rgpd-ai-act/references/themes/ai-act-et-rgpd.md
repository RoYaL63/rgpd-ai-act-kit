---
titre: AI Act et RGPD – Articulation
slug: ai-act-et-rgpd
domaine: ai-act
mis_a_jour: 2026-12-05
articles: ["AI Act art. 2.7", "AI Act art. 4 bis", "AI Act art. 10", "AI Act art. 26.9", "AI Act art. 27.4", "AI Act art. 50.3", "AI Act art. 59", "RGPD art. 5", "RGPD art. 6.1.f", "RGPD art. 9", "RGPD art. 13-14", "RGPD art. 22", "RGPD art. 35", "Règl. (UE) 2026/1744 art. 1er points 2, 6, 9, 13"]
sources:
  - titre: "AI Act consolidé au 27.7.2026"
    url: https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02024R1689-20260727
  - titre: "RGPD – règlement (UE) 2016/679"
    url: https://eur-lex.europa.eu/eli/reg/2016/679/oj/fra
  - titre: "EDPB – Avis 28/2024 sur certains aspects de protection des données liés aux modèles d'IA"
    url: https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-282024-certain-data-protection-aspects_en
  - titre: "CNIL – Les fiches pratiques IA"
    url: https://www.cnil.fr/fr/les-fiches-pratiques-ia
  - titre: "CNIL – Q/R sur le règlement IA (articulation RIA/RGPD)"
    url: https://www.cnil.fr/fr/entree-en-vigueur-du-reglement-europeen-sur-lia-les-premieres-questions-reponses-de-la-cnil
---

# AI Act et RGPD – Articulation

## L'essentiel

- **L'AI Act ne remplace pas le RGPD** : dès qu'un système d'IA traite des données personnelles (prompts, CV, mails, copies d'élèves, logs), **les deux s'appliquent cumulativement**. Le RGPD est applicable **aujourd'hui** à tous les cas d'usage, y compris ceux dont les obligations AI Act sont reportées (haut risque → 2 décembre 2027).
- Les rôles diffèrent : **fournisseur/déployeur** (AI Act) ≠ **responsable de traitement/sous-traitant** (RGPD). Un même acteur cumule souvent les deux grilles.
- **AIPD (RGPD art. 35) et FRIA (AI Act art. 27)** sont distinctes ; l'omnibus permet de **renvoyer à l'AIPD** dans la FRIA (art. 27.4). Le déployeur haut risque utilise la notice du fournisseur pour son AIPD (art. 26.9).
- **Art. 4 bis (omnibus)** remplace l'ancien art. 10.5 : traitement **exceptionnel** de **données sensibles** pour détecter et corriger les **biais**, désormais ouvert aussi aux autres systèmes et modèles et aux déployeurs, sous conditions strictes ; c'est une **base au titre de l'art. 9** à combiner avec une base de l'art. 6 RGPD.
- **Décision automatisée (RGPD art. 22)** : tri de CV ou notation sans intervention humaine significative = interdiction de principe ; la CJUE considère qu'un **score déterminant** produit par un tiers peut constituer une telle décision (SCHUFA, 2023).
- **Avis EDPB 28/2024** : l'anonymat d'un modèle s'apprécie au cas par cas ; l'**intérêt légitime** est mobilisable pour développer/déployer un modèle via le test en trois étapes ; un entraînement illicite peut **contaminer** le déploiement.
- **CNIL** : fiches pratiques IA finalisées en 2024-2025 (dont **intérêt légitime** et **moissonnage**, statut des modèles, annotation, sécurité, droits des personnes).

## Ce que disent les textes

`TEXTE` – **AI Act art. 2.7 (réécrit par l'omnibus)** : « Le droit de l'Union en matière de protection des données à caractère personnel […] s'applique aux données à caractère personnel traitées en lien avec les droits et obligations énoncés dans le présent règlement. Sans préjudice des articles 4 bis et 59 du présent règlement, le présent règlement n'a pas d'incidence sur le règlement (UE) 2016/679 […] ».

`TEXTE` – **AI Act art. 4 bis (nouveau)** :
- § 1 : dans la mesure **strictement nécessaire** à la détection et correction des biais d'un système **haut risque** (art. 10.2 f et g), le **fournisseur** peut exceptionnellement traiter des catégories particulières de données, si : a) impossible avec d'autres données (y compris **synthétiques ou anonymisées**) ; b) limitations techniques de réutilisation et sécurité de pointe, dont **pseudonymisation** ; c) accès strictement contrôlé et documenté ; d) **aucune transmission** à des tiers ; e) **suppression** dès correction du biais ou fin de conservation ; f) le **registre des traitements** justifie la stricte nécessité.
- § 2 : les fournisseurs et déployeurs **d'autres systèmes et modèles d'IA** et les **déployeurs** de systèmes haut risque peuvent faire de même si c'est strictement nécessaire pour corriger des biais susceptibles de porter atteinte à la santé, la sécurité, aux droits fondamentaux ou de conduire à une discrimination, avec les mêmes garanties ; **aucune obligation** de procéder à cette correction n'en découle.
- L'ancien **art. 10.5 est supprimé** (art. 10.1 et 10.6 renvoient désormais à l'art. 4 bis).

`TEXTE` – **AI Act art. 26.9** : le déployeur haut risque utilise les informations de l'art. 13 pour son **AIPD**. **Art. 27.4 (omnibus)** : la FRIA peut renvoyer aux sections pertinentes de l'AIPD ou les intégrer. **Art. 50.3** : information des personnes exposées à la reconnaissance des émotions / catégorisation biométrique et traitement conforme au RGPD. **Art. 59** : traitement ultérieur de données dans un bac à sable pour des systèmes d'intérêt public, sous conditions.

`TEXTE` – **RGPD** : licéité (art. 6) ; données sensibles (art. 9) ; information (art. 13-14, y compris logique sous-jacente en cas de décision automatisée art. 13.2 f) ; **art. 22** (décision fondée exclusivement sur un traitement automatisé produisant des effets juridiques ou significatifs : interdite sauf contrat, loi ou consentement explicite, avec intervention humaine, possibilité de contester) ; **art. 35** (AIPD lorsque risque élevé).

## Doctrine (CNIL, EDPB, CJUE)

`DOCTRINE` – **EDPB, avis 28/2024 (décembre 2024)** :
- un modèle entraîné sur des données personnelles n'est **pas automatiquement anonyme** ; l'anonymat exige que l'extraction de données et l'obtention de données via des requêtes soient insignifiantes, à démontrer par le responsable ;
- l'**intérêt légitime** (art. 6.1 f) peut fonder le développement et le déploiement, avec le **test en trois étapes** (intérêt légitime, nécessité, mise en balance tenant compte des attentes raisonnables) et des mesures d'atténuation ;
- un modèle développé **illicitement** peut affecter la licéité de son déploiement, selon que le déployeur a vérifié (diligence) l'origine du modèle et que le modèle est ou non anonyme.

`DOCTRINE` – **CNIL, fiches pratiques IA (2024-2025)**, finalisées en juillet 2025 : finalité, base légale, **intérêt légitime** pour le développement (fiche dédiée et focus **moissonnage**), information, droits des personnes, **annotation**, **sécurité**, **statut des modèles au regard du RGPD**, qualification fournisseur/responsable de traitement ; liste de vérification associée. Elles portent sur la phase de **développement** ; la CNIL a publié en 2026 des travaux sur l'**IA agentique** (recommandation d'un mécanisme d'arrêt d'urgence et de validation des actions les plus risquées) et, avec la HAS, un guide sur l'IA en contexte de soins.

`DOCTRINE` – **CJUE, SCHUFA Holding (C-634/21, 7 décembre 2023)** : l'établissement automatisé d'un score de solvabilité constitue une décision au sens de l'art. 22 lorsque ce score joue un **rôle déterminant** dans la décision d'un tiers. **CJUE, Dun & Bradstreet Austria (C-203/22, 27 février 2025)** : droit d'obtenir une explication de la procédure et des principes effectivement appliqués, compréhensible, le secret des affaires devant être concilié par l'autorité ou le juge.

`DOCTRINE` – **CNIL (Q/R RIA)** : la CNIL reste compétente pour le RGPD, y compris envers les fournisseurs de modèles établis en France ; elle entend s'appuyer sur les exigences de l'AI Act pour proposer une vision intégrée.

## Interprétation et zones grises

`INTERPRÉTATION` – **AIPD quasi systématique** pour : tri de CV par IA, évaluation d'élèves, scoring de solvabilité, analyse de comportements de salariés (critères EDPB/CNIL : évaluation/scoring, personnes vulnérables, usage innovant, décision avec effets). Une seule **analyse intégrée AIPD + FRIA** est la pratique la plus efficace.

`ZONE GRISE` – **Art. 4 bis et données sensibles « déduites »** : un LLM qui infère l'origine ou la santé à partir d'un CV traite-t-il des données sensibles ? Lecture large (CJUE, jurisprudence sur les données indirectement sensibles) : oui → art. 9 applicable. L'art. 4 bis ne couvre que la **correction de biais**, pas l'usage de ces inférences pour décider.

`ZONE GRISE` – **« Intervention humaine » art. 22 vs « contrôle humain » art. 14/26 AI Act** : les deux exigent une revue réelle, mais l'AI Act s'applique même si l'humain décide in fine. Un humain qui entérine systématiquement le score LLM ne fait pas sortir du champ de l'art. 22 (lecture dominante, cohérente avec SCHUFA).

`ZONE GRISE` – **Réforme RGPD en cours (« omnibus numérique » données, COM(2025) 837)** : la proposition prévoit notamment de clarifier l'intérêt légitime pour l'IA et une dérogation pour données sensibles résiduelles dans l'entraînement. Le Conseil a adopté son mandat le **21 octobre 2026** ; le Parlement n'a pas encore de position. **Rien n'est applicable** au 2026-12-05.

## Concrètement pour un dev / une automatisation

- **Chatbot site** : RGPD = information (bandeau/politique), base légale (intérêt légitime ou contrat), durée de conservation des conversations, DPA avec le fournisseur LLM, transferts hors UE ; AI Act = mention IA (art. 50.1). Les deux mentions peuvent figurer dans le même encart.
- **Agent n8n qui répond aux mails** : minimisation (ne pas envoyer pièces jointes et historique complet au LLM si inutile), option sans entraînement chez le fournisseur, journalisation proportionnée, purge ; AIPD si volume important ou données sensibles.
- **Scoring de leads** : information sur le profilage, droit d'opposition (art. 21) ; pas d'art. 22 si un commercial décide réellement ; AI Act : pas haut risque.
- **Correction de copies / tri de CV** : AIPD **maintenant** ; art. 22 → intervention humaine significative et possibilité de contester ; information claire des élèves/candidats ; à partir du 2 décembre 2027, obligations haut risque et, le cas échéant, FRIA.
- **Correction de biais** avec données sensibles : uniquement dans les conditions art. 4 bis + art. 9 RGPD, documentées dans le registre, puis suppression.

## Signaux d'alerte à repérer dans un audit

- Système IA traitant des données personnelles **sans entrée au registre des traitements** ni AIPD (pour les cas à risque).
- Branche `IF score < seuil → rejet` sans revue humaine (art. 22 RGPD).
- Prompts contenant âge, nationalité, santé, photo, situation familiale des candidats ou élèves.
- Données sensibles conservées « pour mesurer les biais » sans justification, sans pseudonymisation ni suppression.
- Absence de DPA ou de vérification des transferts avec le fournisseur LLM ; option d'entraînement sur les données activée.
- Politique de confidentialité muette sur l'usage d'IA et la logique des décisions automatisées.
- Confusion des rôles : « OpenAI est responsable de traitement de nos données clients » sans analyse.

## Questions à poser pour trancher

1. Quelles données personnelles entrent dans le système (prompts, pièces jointes, logs) et en sortent ?
2. Qui est **responsable de traitement** et qui est **fournisseur/déployeur** AI Act ?
3. Une décision produisant des effets significatifs est-elle prise **exclusivement** par la machine ?
4. Une AIPD a-t-elle été réalisée ? Une FRIA est-elle requise (organisme public, service public, crédit/assurance) ?
5. Des données sensibles sont-elles traitées ou inférées ? Sur quelle base (art. 9, art. 4 bis AI Act) ?
6. Le modèle utilisé a-t-il été entraîné licitement (diligence sur le fournisseur) ?

## Sources

- AI Act consolidé : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02024R1689-20260727
- Règlement (UE) 2026/1744 (art. 2.7, 4 bis, 10, 27) : https://eur-lex.europa.eu/eli/reg/2026/1744/oj/fra
- RGPD : https://eur-lex.europa.eu/eli/reg/2016/679/oj/fra
- EDPB, avis 28/2024 : https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-282024-certain-data-protection-aspects_en
- CNIL, présentation de l'avis du CEPD : https://www.cnil.fr/fr/modeles-dia-et-rgpd-le-cepd-publie-son-avis-pour-une-ia-responsable
- CNIL, fiches pratiques IA : https://www.cnil.fr/fr/les-fiches-pratiques-ia
- CNIL, fiche intérêt légitime (développement) : https://www.cnil.fr/fr/base-legale-interet-legitime-developpement-systeme
- CNIL, statut d'un modèle d'IA au regard du RGPD : https://www.cnil.fr/fr/ia-analyser-le-statut-dun-modele-dia-au-regard-du-rgpd
- CNIL, finalisation des recommandations (juillet 2025) : https://www.cnil.fr/fr/ia-finalisation-recommandations-developpement-des-systemes-ia
- CNIL, IA agentique (2026, PDF) : https://www.cnil.fr/sites/default/files/2026-07/ia-cianum-cnil.pdf
- CJUE, C-634/21 (SCHUFA) : https://curia.europa.eu/juris/liste.jsf?num=C-634/21
- CJUE, C-203/22 (Dun & Bradstreet Austria) : https://curia.europa.eu/juris/liste.jsf?num=C-203/22
- Conseil de l'UE, mandat sur l'omnibus numérique données (21.10.2026) : https://www.consilium.europa.eu/en/press/press-releases/2026/10/21/digital-rulebook-council-agrees-position-to-simplify-data-protection-privacy-and-cyber-reporting-rules/

*Ce kit n'est pas un avis juridique.*
