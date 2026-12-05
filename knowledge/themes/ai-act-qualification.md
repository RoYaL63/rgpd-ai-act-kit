---
titre: AI Act – Qualifier le système et les rôles (fournisseur, déployeur, importateur, distributeur)
slug: ai-act-qualification
domaine: ai-act
mis_a_jour: 2026-12-05
articles: ["AI Act art. 2", "AI Act art. 3.1", "AI Act art. 3.3", "AI Act art. 3.4", "AI Act art. 3.6", "AI Act art. 3.7", "AI Act art. 3.9-3.12", "AI Act art. 3.23", "AI Act art. 3.66", "AI Act art. 3.68", "AI Act art. 25", "AI Act cons. 12", "Règl. (UE) 2026/1744 art. 1er point 12"]
sources:
  - titre: "AI Act consolidé au 27.7.2026 (EUR-Lex)"
    url: https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02024R1689-20260727
  - titre: "Commission – Lignes directrices sur la définition de système d'IA (6.2.2025)"
    url: https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-ai-system-definition-facilitate-first-ai-acts-rules-application
  - titre: "Commission – Lignes directrices sur les modèles GPAI (juillet 2025)"
    url: https://digital-strategy.ec.europa.eu/en/policies/guidelines-gpai-providers
  - titre: "Règlement (UE) 2026/1744 (omnibus IA)"
    url: https://eur-lex.europa.eu/eli/reg/2026/1744/oj/fra
---

# AI Act – Qualifier le système et les rôles

## L'essentiel

- Première question d'un audit : **est-ce un « système d'IA »** au sens de l'art. 3.1 ? Un workflow n8n/Make purement déterministe (si/alors, regex, mappage de champs) **n'en est pas un** ; dès qu'un nœud LLM, un classifieur entraîné ou un modèle de scoring **infère** une sortie, le système qui l'intègre en est **très probablement** un.
- Deuxième question : **quel rôle** joue chaque acteur ? Les obligations dépendent du rôle : **fournisseur** (le plus lourd), **déployeur**, importateur, distributeur, mandataire.
- Est **fournisseur** celui qui **développe ou fait développer** un système d'IA **et** le met sur le marché ou le **met en service sous son propre nom ou sa propre marque**, payant ou gratuit (art. 3.3). Une entreprise qui construit un agent pour **son propre usage** est en principe **fournisseur et déployeur** à la fois.
- OpenAI, Anthropic, Mistral… sont **fournisseurs du modèle GPAI** ; celui qui assemble un chatbot ou un agent sur leur API est en principe **fournisseur du système d'IA** qu'il en tire (« fournisseur en aval », art. 3.68).
- **Art. 25** : un déployeur, distributeur, importateur ou tiers **devient fournisseur d'un système haut risque** s'il (a) appose son nom/sa marque sur un système haut risque, (b) y apporte une **modification substantielle**, ou (c) **change la destination** d'un système (y compris un système GPAI comme un chatbot généraliste) de sorte qu'il devient haut risque.
- Pour une **agence** : si le livrable est mis en service **sous le nom du client**, le client est en principe fournisseur (il « fait développer ») ; si l'agence commercialise **son propre produit** (SaaS, template revendu, agent en marque blanche sous sa marque), **l'agence est fournisseur**.

## Ce que disent les textes

`TEXTE` – **Art. 3.1** : « “système d'IA”, un système automatisé qui est conçu pour fonctionner à différents niveaux d'autonomie et peut faire preuve d'une capacité d'adaptation après son déploiement, et qui, pour des objectifs explicites ou implicites, déduit, à partir des entrées qu'il reçoit, la manière de générer des sorties telles que des prédictions, du contenu, des recommandations ou des décisions qui peuvent influencer les environnements physiques ou virtuels ».

`TEXTE` – **Rôles (art. 3)** :
- 3.3 **fournisseur** : développe ou fait développer un système d'IA ou un modèle GPAI et le met sur le marché ou met le système en service **sous son propre nom ou sa propre marque**, à titre onéreux ou gratuit ;
- 3.4 **déployeur** : utilise **sous sa propre autorité** un système d'IA, sauf activité personnelle non professionnelle ;
- 3.6 **importateur** : établi dans l'UE, met sur le marché un système portant le nom/la marque d'une personne établie dans un pays tiers ;
- 3.7 **distributeur** : autre acteur de la chaîne qui met un système à disposition sur le marché de l'UE ;
- 3.9 / 3.11 **mise sur le marché** = première mise à disposition ; **mise en service** = fourniture pour première utilisation directement au déployeur **ou pour usage propre** dans l'Union ;
- 3.23 **modification substantielle** : modification non prévue par l'évaluation de conformité initiale, qui affecte la conformité aux exigences haut risque ou modifie la destination ;
- 3.66 **système d'IA à usage général** : système fondé sur un modèle GPAI, capable de servir à diverses fins ;
- 3.68 **fournisseur en aval** : fournisseur d'un système d'IA (y compris GPAI) qui intègre un modèle d'IA, que le modèle soit le sien ou celui d'un tiers.

`TEXTE` – **Art. 2 (champ)** : s'applique aux fournisseurs qui mettent sur le marché de l'UE (où qu'ils soient établis), aux déployeurs établis ou situés dans l'UE, et aux fournisseurs/déployeurs de pays tiers lorsque **les sorties** sont utilisées dans l'UE (art. 2.1 c). Exclusions : usage personnel non professionnel (art. 2.10), R&D scientifique (art. 2.6), activités de recherche/test avant mise sur le marché hors conditions réelles (art. 2.8), composants libres et open source sauf haut risque, art. 5 et art. 50 (art. 2.12).

`TEXTE` – **Art. 25.1** : tout distributeur, importateur, déployeur ou autre tiers est considéré comme fournisseur d'un système **haut risque** (obligations de l'art. 16) s'il : a) commercialise sous son nom ou sa marque un système haut risque déjà sur le marché ; b) y apporte une modification substantielle et qu'il reste haut risque ; c) **modifie la destination** d'un système non classé haut risque, **y compris un système d'IA à usage général**, de sorte qu'il devient haut risque.

`TEXTE` – **Art. 25.2 (réécrit par l'omnibus)** : le fournisseur initial n'est plus fournisseur de ce système spécifique ; il doit **coopérer** (documentation technique suffisante, limitations et modes de défaillance connus, accès technique ciblé pour tests), **sauf** s'il a clairement précisé que son système ne doit pas être transformé en système haut risque. **Art. 25.4** : accord écrit entre le fournisseur haut risque et le tiers fournissant un modèle, outil ou composant intégré. Violations de 25.2 et 25.4 sanctionnables (art. 99.4 d bis, ajouté par l'omnibus).

## Doctrine (CNIL, EDPB, CJUE)

`DOCTRINE` – **Lignes directrices de la Commission sur la définition (6 février 2025, non contraignantes)** : la définition comporte sept éléments (système automatisé ; autonomie variable ; adaptabilité possible mais **non requise** ; objectifs ; **capacité d'inférence** ; sorties de type prédictions/contenu/recommandations/décisions ; influence sur l'environnement). L'élément décisif est la **capacité d'inférence** (apprentissage automatique, approches logiques et fondées sur la connaissance). Sont en principe **hors définition** : les systèmes d'amélioration de l'optimisation mathématique, le traitement de données de base, les heuristiques classiques et les systèmes de prédiction simples (par exemple une moyenne historique). Le considérant 12 exclut les systèmes fondés **uniquement sur des règles définies par des personnes physiques** pour exécuter automatiquement des opérations.

`DOCTRINE` – **Lignes directrices GPAI (juillet 2025)** : un acteur qui **modifie** un modèle GPAI (fine-tuning…) ne devient **fournisseur du modèle modifié** que si la modification est importante ; critère indicatif : calcul d'entraînement utilisé pour la modification **supérieur au tiers** du calcul d'entraînement du modèle d'origine (voir `ai-act-gpai`). Appeler l'API ou faire du RAG/prompting **ne fait pas** de vous un fournisseur de modèle GPAI.

`DOCTRINE` – La **CNIL** rappelle que les qualifications AI Act (fournisseur/déployeur) **ne se confondent pas** avec les qualifications RGPD (responsable de traitement/sous-traitant) ; les deux grilles s'appliquent en parallèle (fiche « Déterminer la qualification juridique des fournisseurs de systèmes d'IA »).

## Interprétation et zones grises

`INTERPRÉTATION` – **Workflow n8n/Make avec nœud LLM** : le modèle infère la sortie ; le système assemblé (déclencheur + prompt + modèle + actions) remplit les critères de l'art. 3.1. Il serait artificiel de soutenir que seul le modèle tiers est « l'IA ». Inversement, un workflow qui se contente de router des mails selon des mots-clés fixés par un humain n'est pas un système d'IA.

`INTERPRÉTATION` – **Usage interne** : une entreprise qui développe un agent (même low-code) et l'utilise pour elle-même le « met en service pour usage propre » (art. 3.11) sous son nom : elle est **fournisseur et déployeur**. Pour un système non haut risque, cela pèse peu (art. 50.1 si interaction, art. 4) ; pour un système haut risque, c'est l'intégralité des art. 8-17.

`ZONE GRISE` – **Agence / intégrateur qui livre un agent à un client** :
- Lecture A : le client « fait développer » et met en service sous son nom → **client fournisseur**, agence simple prestataire (à encadrer par contrat : documentation, journaux, tests, accès technique, par analogie avec l'art. 25.4).
- Lecture B : si l'agence conserve la maîtrise du système (hébergement, prompts, mises à jour, plusieurs clients sur la même base) et le fournit sous sa marque, **l'agence est fournisseur** et le client déployeur.
- Lecture C (cas mixtes, marque blanche) : la marque visible et la documentation commerciale départagent ; à défaut, risque que les deux soient vus comme fournisseurs. Trancher **contractuellement** et documenter.

`ZONE GRISE` – **« Modifier la destination » d'un chatbot généraliste (art. 25.1 c)** : brancher GPT/Claude/Mistral dans un workflow qui **classe des candidats** ou **note des copies** donne au système une destination annexe III. Lecture dominante : l'intégrateur/l'utilisateur qui crée ce cas d'usage est **fournisseur du système haut risque**. Une autre lecture limite l'art. 25.1 c aux systèmes déjà mis sur le marché par un tiers ; mais même alors, celui qui construit le workflow est fournisseur au sens de l'art. 3.3. Conclusion pratique identique.

`INTERPRÉTATION` – **Clause de non-transformation (art. 25.2 dernier al.)** : les CGU des fournisseurs de LLM qui interdisent les usages haut risque permettent au fournisseur initial d'échapper à l'obligation de coopération, **pas** à l'intégrateur d'échapper au statut de fournisseur.

## Concrètement pour un dev / une automatisation

| Cas | Système d'IA ? | Rôle probable |
|---|---|---|
| Widget chatbot GPT sur le site d'un client, livré par une agence sous le nom du client | Oui | Client = fournisseur + déployeur ; agence = prestataire ; OpenAI = fournisseur GPAI |
| Agent n8n interne qui rédige et envoie les réponses aux mails clients | Oui | Entreprise = fournisseur (usage propre) + déployeur |
| SaaS « assistant de recrutement » vendu par une start-up française sur Claude | Oui, **haut risque** (annexe III 4 a) | Start-up = **fournisseur haut risque** ; entreprises clientes = déployeurs |
| Scoring de leads par règles fixées par le commercial (budget > X → chaud) | Non (règles humaines) | Hors AI Act (RGPD seul) |
| Scoring de leads par modèle ML ou LLM | Oui, en principe pas haut risque | Fournisseur/déployeur selon qui l'a construit |
| École qui fait corriger des copies par un LLM avec note intégrée au bulletin | Oui, **haut risque** (annexe III 3 b) | École = fournisseur (si elle a construit le workflow) + déployeur |
| Revente d'un template n8n « tri de CV IA » sur une marketplace | Oui, **haut risque** | Vendeur du template = fournisseur probable |
| Distributeur français d'un outil IA américain sous marque US | Oui | Importateur (art. 3.6) |

- Toujours tracer dans le dossier projet : destination déclarée, marque sous laquelle le système est exposé, qui fait évoluer prompts/modèle, qui héberge.
- Contrat agence/client : clause de répartition des rôles AI Act **et** RGPD, accès aux journaux, documentation, procédure de changement de modèle.

## Signaux d'alerte à repérer dans un audit

- Nœuds `@n8n/n8n-nodes-langchain.*`, `openAi`, `anthropic`, `mistral`, modules Make « OpenAI/Claude », appels HTTP vers `api.openai.com`, `api.anthropic.com`, `api.mistral.ai` → **système d'IA probable**, qualification obligatoire.
- Prompt système contenant « évalue », « note sur 20 », « classe les candidats », « score de solvabilité », « décide si » → **changement de destination** potentiellement haut risque (art. 25.1 c).
- Produit vendu sous la marque de l'agence/éditeur sans analyse « fournisseur » documentée.
- Contrat de prestation IA sans répartition des rôles ni accès aux journaux et à la documentation.
- Affirmation « nous ne sommes pas concernés, c'est OpenAI le fournisseur » → erreur de qualification fréquente.
- Fine-tuning lourd d'un modèle ouvert puis redistribution → vérifier le seuil « 1/3 du calcul » (fournisseur GPAI possible).

## Questions à poser pour trancher

1. Le système **infère-t-il** ses sorties (ML, LLM, modèle statistique entraîné) ou applique-t-il uniquement des règles écrites par un humain ?
2. Sous **quel nom/marque** le système est-il exposé aux utilisateurs ? Qui l'a **développé** ou **fait développer** ?
3. Est-il utilisé **en interne** (usage propre) ou **fourni à des tiers** (clients, revente, marketplace) ?
4. Quelle est sa **destination** exacte (instructions, marketing, prompt) ? Relève-t-elle de l'annexe III ?
5. Le modèle a-t-il été **modifié** (fine-tuning) et dans quelles proportions ?
6. Les sorties sont-elles utilisées **dans l'UE** (même si le fournisseur est hors UE) ?

## Sources

- AI Act consolidé (art. 2, 3, 25) : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02024R1689-20260727
- Règlement (UE) 2026/1744 (art. 25 modifié) : https://eur-lex.europa.eu/eli/reg/2026/1744/oj/fra
- Commission, lignes directrices définition du système d'IA : https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-ai-system-definition-facilitate-first-ai-acts-rules-application
- Commission, lignes directrices GPAI : https://digital-strategy.ec.europa.eu/en/policies/guidelines-gpai-providers
- CNIL, qualification juridique des fournisseurs de systèmes d'IA (RGPD) : https://www.cnil.fr/fr/determiner-la-qualification-juridique-des-fournisseurs-de-systemes-dia

*Ce kit n'est pas un avis juridique.*
