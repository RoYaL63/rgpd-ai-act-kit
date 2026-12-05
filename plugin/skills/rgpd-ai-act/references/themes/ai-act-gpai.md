---
titre: AI Act – Modèles d'IA à usage général (GPAI) et code de bonnes pratiques
slug: ai-act-gpai
domaine: ai-act
mis_a_jour: 2026-12-05
articles: ["AI Act art. 3.63", "AI Act art. 3.66", "AI Act art. 3.68", "AI Act art. 51-56", "AI Act art. 75.1", "AI Act art. 101", "AI Act art. 111.3", "AI Act annexes XI-XIII", "AI Act cons. 97-109", "Règl. (UE) 2026/1744 art. 1er points 21 et 31"]
sources:
  - titre: "AI Act consolidé au 27.7.2026 – chapitre V"
    url: https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02024R1689-20260727
  - titre: "Commission – Lignes directrices sur la portée des obligations des fournisseurs de modèles GPAI (juillet 2025)"
    url: https://digital-strategy.ec.europa.eu/en/policies/guidelines-gpai-providers
  - titre: "Commission – Code de bonnes pratiques GPAI (10.7.2025) et signataires"
    url: https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai
  - titre: "Commission – Modèle de résumé public des données d'entraînement"
    url: https://digital-strategy.ec.europa.eu/en/news/commission-presents-template-general-purpose-ai-model-providers-summarise-data-used-train-their
  - titre: "Commission – Fiche « General-purpose AI obligations under the AI Act »"
    url: https://digital-strategy.ec.europa.eu/en/factpages/general-purpose-ai-obligations-under-ai-act
---

# AI Act – Modèles d'IA à usage général (GPAI)

## L'essentiel

- Les obligations du chapitre V visent les **fournisseurs de modèles** (OpenAI, Anthropic, Google, Mistral, Meta…), **pas** les entreprises qui appellent leur API. **Applicables depuis le 2 août 2025** ; amendes de la Commission possibles **depuis le 2 août 2026** ; modèles mis sur le marché avant le 2 août 2025 : conformité au **2 août 2027**.
- Tous les fournisseurs GPAI : **documentation technique** (pour le Bureau de l'IA), **informations aux fournisseurs en aval** (vous), **politique droit d'auteur** (respect des opt-out TDM), **résumé public des données d'entraînement**. Modèles à **risque systémique** (présomption > 10^25 FLOP) : évaluations, tests adverses, gestion des risques, incidents graves, cybersécurité.
- **Pour un dev qui utilise une API ou un modèle open-weight** : vous êtes **fournisseur en aval** d'un **système** d'IA, pas fournisseur GPAI. Vos obligations viennent des autres chapitres (art. 4, 5, 50, haut risque éventuel). Vous avez **droit** à la documentation du fournisseur du modèle (annexe XII).
- Vous devenez **fournisseur d'un modèle GPAI** si vous **mettez sur le marché** un modèle (redistribution, API publique) ou si vous le **modifiez de façon importante** : critère indicatif de la Commission = fine-tuning utilisant **plus d'un tiers** du calcul d'entraînement du modèle d'origine. Le RAG, le prompting et un fine-tuning léger (LoRA classique) restent très en deçà.
- **Code de bonnes pratiques GPAI** (10 juillet 2025), volontaire, jugé adéquat par la Commission et le Comité IA : chapitres **Transparence**, **Droit d'auteur**, **Sûreté et sécurité**. Signé notamment par OpenAI, Anthropic, Mistral AI, Google, Microsoft, Amazon, IBM ; **xAI** uniquement pour le chapitre sûreté/sécurité ; **Meta** non signataire.
- Omnibus : le **Bureau de l'IA** devient seul compétent pour les **systèmes** fondés sur un modèle GPAI quand modèle et système viennent du **même fournisseur** (ex. un assistant grand public d'un éditeur de modèle), avec pouvoirs d'enquête et d'amende.

## Ce que disent les textes

`TEXTE` – **Art. 3.63** : « modèle d'IA à usage général » = modèle présentant une **généralité significative**, capable d'exécuter de manière compétente un large éventail de tâches distinctes et pouvant être intégré dans divers systèmes en aval (hors modèles de recherche avant mise sur le marché). **Art. 3.66** : « système d'IA à usage général ». **Art. 3.68** : « fournisseur en aval ».

`TEXTE` – **Art. 53.1** (tous fournisseurs GPAI) : a) documentation technique (annexe XI) à jour pour le Bureau de l'IA et les autorités ; b) informations et documentation pour les **fournisseurs en aval** (annexe XII), leur permettant de comprendre capacités et limites et de respecter leurs propres obligations ; c) **politique de respect du droit d'auteur**, notamment des réserves de droits (art. 4.3 directive 2019/790) ; d) **résumé suffisamment détaillé** du contenu d'entraînement, selon le modèle fourni par le Bureau de l'IA, rendu public. **Art. 53.2** : exemption de a) et b) pour les modèles **libres et open source** (poids publics), sauf risque systémique.

`TEXTE` – **Art. 51-52, 55** : risque systémique présumé au-delà de **10^25 FLOP** d'entraînement (51.2) ; notification à la Commission sous **deux semaines** (52.1) ; obligations supplémentaires : évaluation selon l'état de l'art, tests adverses, atténuation des risques systémiques, suivi et signalement des **incidents graves**, cybersécurité (55.1).

`TEXTE` – **Art. 54** : mandataire dans l'UE pour les fournisseurs établis hors UE. **Art. 56** : codes de bonne pratique ; **56.6 (omnibus)** : la Commission, compte tenu de l'avis du Comité IA, évalue si les codes couvrent les art. 53 et 55 et publie son évaluation.

`TEXTE` – **Art. 101** : amendes de la Commission jusqu'à **3 % du CA mondial ou 15 M€** (le plus élevé) ; applicable depuis le **2 août 2026** (art. 113 b). **Art. 111.3** : modèles mis sur le marché avant le 2 août 2025 → conformité au **2 août 2027**.

`TEXTE` – **Art. 75.1 (omnibus)** : le Bureau de l'IA est **seul compétent** pour la surveillance des **systèmes** fondés sur un modèle GPAI lorsque modèle et système sont développés par le même fournisseur (ou la même entreprise), sauf exceptions (annexe I, annexe III point 2, répression, établissements financiers, justice), ainsi que pour les systèmes constituant ou intégrés à une très grande plateforme ou un très grand moteur de recherche (DSA). Pouvoirs d'enquête, inspections, engagements, amendes et astreintes (art. 75 bis à 75 quinquies).

## Doctrine (CNIL, EDPB, CJUE)

`DOCTRINE` – **Lignes directrices GPAI de la Commission (juillet 2025)** :
- **Critère indicatif** de modèle GPAI : calcul d'entraînement supérieur à **10^23 FLOP** et capacité à générer du langage (texte/audio), du texte vers image ou du texte vers vidéo ; critère indicatif, non automatique.
- **Modificateur en aval** : devient fournisseur du **modèle modifié** si la modification est importante ; seuil indicatif = **plus d'un tiers** du calcul d'entraînement du modèle d'origine (avec des valeurs de repli quand ce calcul est inconnu). Ses obligations portent alors sur la **modification** (documentation, résumé des données ajoutées, politique droit d'auteur).
- Conditions de l'exemption **open source** (licence libre, poids, architecture et informations d'usage publics, pas de monétisation incompatible).
- Approche de supervision **collaborative** la première année ; pouvoirs de sanction à partir du 2 août 2026.

`DOCTRINE` – **Code de bonnes pratiques GPAI (10 juillet 2025)** : outil volontaire pour démontrer la conformité aux art. 53 et 55 ; chapitre Transparence avec un **formulaire de documentation du modèle** ; chapitre Droit d'auteur (respect de robots.txt et autres protocoles d'opt-out lisibles par machine, exclusion des sites contrefaisants, mécanisme de plainte) ; chapitre Sûreté et sécurité (modèles à risque systémique uniquement). La page de la Commission est tenue à jour (dernière mise à jour constatée : 25 novembre 2026). Consultation de la Commission (déc. 2025 – janv. 2026) sur les protocoles de réservation de droits TDM.

`DOCTRINE` – **CNIL** : les fournisseurs de modèles restent soumis au RGPD (ex. Mistral AI en France, OpenAI et Google via l'Irlande pour le guichet unique), y compris sur des points non couverts par l'AI Act (Q/R RIA).

## Interprétation et zones grises

`INTERPRÉTATION` – **Appel d'API (OpenAI, Anthropic, Mistral, Gemini)** dans n8n/Make : aucune obligation GPAI pour vous. Conservez cependant la **documentation aval** du fournisseur (model card, limites, usages interdits) : elle sert votre analyse de risques, votre notice et, le cas échéant, votre dossier haut risque.

`INTERPRÉTATION` – **Héberger un modèle open-weight (Llama, Mistral, Qwen) pour usage interne** : vous n'êtes pas fournisseur du modèle tant que vous ne le **mettez pas sur le marché** sous votre nom. Si vous exposez une API publique du modèle **sous votre marque**, ou redistribuez des poids modifiés, la qualification de fournisseur GPAI devient possible (vérifier le seuil « 1/3 » pour une modification).

`ZONE GRISE` – **Fine-tuning « intermédiaire »** (ex. entraînement continu de plusieurs jours sur un petit modèle open-weight dont le calcul d'origine est inconnu) : le seuil du tiers est indicatif et les valeurs de repli peuvent conduire à une qualification inattendue pour les petits modèles. Documenter le calcul utilisé (GPU·heures, FLOP estimés).

`ZONE GRISE` – **Distillation** d'un modèle GPAI dans un modèle maison redistribué : selon l'ampleur et la généralité du modèle obtenu, il peut s'agir d'un **nouveau** modèle GPAI. Non tranché.

`INTERPRÉTATION` – **Signature du code par le fournisseur choisi** : critère utile de sélection fournisseur (documentation aval plus fiable, politique droit d'auteur), mais **sans effet** sur vos propres obligations.

## Concrètement pour un dev / une automatisation

- **Chatbot sur site via API GPT/Claude/Mistral** : pas fournisseur GPAI ; vous êtes fournisseur/déployeur du **système** → art. 50.1 (mention IA), art. 4, RGPD.
- **Agent n8n qui répond aux mails** : idem ; archiver la model card et les conditions d'usage du fournisseur dans le dossier du workflow.
- **Scoring de leads avec embeddings + petit classifieur entraîné maison** : modèle spécifique, **pas** GPAI (pas de généralité significative).
- **Correction de copies par LLM** : pas GPAI pour vous, mais **haut risque** probable (voir `ai-act-haut-risque`) ; la documentation aval du fournisseur alimente votre dossier.
- **Fine-tuning LoRA de Mistral 7B sur 5 000 exemples puis usage interne** : pas fournisseur GPAI (calcul très inférieur au tiers ; pas de mise sur le marché du modèle).
- **Publication sur Hugging Face d'un modèle fine-tuné à grande échelle** : vérifier le seuil, la licence open source et les obligations art. 53.1 c) et d) (droit d'auteur, résumé des données) qui **ne sont pas** levées par l'exemption open source.

## Signaux d'alerte à repérer dans un audit

- Scripts d'entraînement (`transformers.Trainer`, `axolotl`, `torchrun`, jobs GPU longs) suivis d'un **push** de poids (`huggingface-cli upload`, registre public) → qualification GPAI à examiner.
- API publique exposant un modèle « maison » sous la marque de l'organisation.
- Absence de toute documentation du fournisseur de modèle (model card, politique d'usage) dans le dossier projet.
- Utilisation d'un modèle dont les CGU **interdisent** l'usage prévu (ex. décisions d'emploi, crédit) → risque contractuel et de conformité.
- Collecte de données d'entraînement par scraping sans gestion des opt-out (robots.txt, réservations TDM) → droit d'auteur + RGPD.

## Questions à poser pour trancher

1. L'organisation **met-elle sur le marché** un modèle (redistribution de poids, API de modèle sous sa marque) ou seulement un **système** qui l'utilise ?
2. Y a-t-il **modification** d'un modèle ? Quel calcul d'entraînement (estimation FLOP) par rapport au modèle d'origine ?
3. Le modèle est-il publié sous **licence libre et ouverte** avec poids publics ?
4. Le fournisseur du modèle a-t-il signé le **code de bonnes pratiques** ? Fournit-il la documentation annexe XII ?
5. Les données d'entraînement ajoutées contiennent-elles des œuvres protégées ou des données personnelles ?

## Sources

- AI Act consolidé, art. 3, 51-56, 75, 101, 111 : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02024R1689-20260727
- Règlement (UE) 2026/1744 : https://eur-lex.europa.eu/eli/reg/2026/1744/oj/fra
- Commission, lignes directrices GPAI : https://digital-strategy.ec.europa.eu/en/policies/guidelines-gpai-providers
- Commission, code de bonnes pratiques GPAI : https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai
- Commission, modèle de résumé des données d'entraînement : https://digital-strategy.ec.europa.eu/en/news/commission-presents-template-general-purpose-ai-model-providers-summarise-data-used-train-their
- Commission, fiche obligations GPAI : https://digital-strategy.ec.europa.eu/en/factpages/general-purpose-ai-obligations-under-ai-act
- CNIL, Q/R RIA : https://www.cnil.fr/fr/entree-en-vigueur-du-reglement-europeen-sur-lia-les-premieres-questions-reponses-de-la-cnil

*Ce kit n'est pas un avis juridique.*
