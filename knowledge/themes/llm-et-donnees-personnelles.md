---
titre: LLM et données personnelles (API, prompts, RAG, agents, logs)
slug: llm-et-donnees-personnelles
domaine: transverse
mis_a_jour: 2026-12-05
articles: ["RGPD art. 4.5", "RGPD art. 5.1.c", "RGPD art. 5.1.d", "RGPD art. 5.1.e", "RGPD art. 6", "RGPD art. 9", "RGPD art. 15-17", "RGPD art. 22", "RGPD art. 25", "RGPD art. 28", "RGPD art. 32", "RGPD art. 35", "RGPD art. 44-46", "AI Act art. 50"]
sources:
  - titre: "EDPB – Opinion 28/2024 on certain data protection aspects related to the processing of personal data in the context of AI models"
    url: https://edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf
  - titre: "EDPB – Guidelines 02/2026 on Anonymisation (consultation, juillet 2026)"
    url: https://www.edpb.europa.eu/public-consultations/guidelines-022026-on-anonymisation_en
  - titre: "EDPB – Guidelines 03/2026 on web scraping in the context of generative AI (juillet 2026)"
    url: https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_2020603_webscraping_v1_en_0.pdf
  - titre: "CNIL – Les fiches pratiques IA"
    url: https://www.cnil.fr/fr/les-fiches-pratiques-ia
  - titre: "CNIL – Questions-réponses sur l'utilisation d'un système d'IA générative"
    url: https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative
  - titre: "CNIL – IA : respecter et faciliter l'exercice des droits des personnes"
    url: https://www.cnil.fr/fr/ia-respecter-lexercice-des-droits-des-personnes
  - titre: "CNIL / CIANum – IA agentique et protection des données (2026)"
    url: https://www.cnil.fr/sites/default/files/2026-07/ia-cianum-cnil.pdf
  - titre: "OpenAI – Your data (rétention, ZDR, résidence)"
    url: https://developers.openai.com/api/docs/guides/your-data
  - titre: "Anthropic – API and data retention"
    url: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
  - titre: "Make – AI providers and data zones in Make"
    url: https://help.make.com/ai-providers-and-data-zones-in-make
  - titre: "n8n – Executions environment variables"
    url: https://docs.n8n.io/hosting/configuration/environment-variables/executions/
  - titre: "CJUE, 4 septembre 2025, CEPD c/ CRU (SRB), C-413/23 P (données pseudonymisées)"
    url: https://curia.europa.eu/juris/liste.jsf?num=C-413/23
---

# LLM et données personnelles (API, prompts, RAG, agents, logs)

## L'essentiel

- Envoyer un prompt contenant un nom, un e-mail, un CV, un ticket client ou une transcription à une API LLM, c'est **communiquer des données personnelles à un sous-traitant** (art. 28). Il faut un **DPA**, l'encadrement des **transferts** hors UE, une **base légale** pour la finalité, et l'information des personnes.
- Vérifier pour chaque fournisseur, dans [knowledge/vendors/](../vendors/), quatre points :
  - **pas d'entraînement** sur les données (par défaut sur les offres API et entreprise des grands fournisseurs, à vérifier) ;
  - **durée de rétention** (souvent 30 jours de logs anti-abus, sauf **ZDR** sur demande) ;
  - **région de traitement** (UE possible chez plusieurs fournisseurs, sous conditions) ;
  - liste des sous-traitants ultérieurs.
- Les données ne sont pas seulement chez le fournisseur du LLM. Elles sont aussi dans les **logs d'exécution n8n/Make** (n8n garde par défaut **toutes** les exécutions réussies pendant **14 jours**), dans la **mémoire** des agents, dans les **vector stores** (RAG), les caches et les alertes d'erreur.
- **Minimiser et pseudonymiser avant l'appel** : n'envoyer que les champs utiles, remplacer les identifiants par des jetons, et réidentifier après la réponse, côté serveur.
- **Exactitude (art. 5.1.d)** : un LLM qui « invente » des faits sur une personne (score, antécédent, citation) produit une donnée inexacte. Il faut une relecture humaine et ne jamais écrire une sortie de LLM dans un dossier sans validation.
- **Droits des personnes** : accès, rectification et effacement doivent pouvoir s'exercer sur les prompts stockés, les sorties, la mémoire et les embeddings. Il faut donc **pouvoir retrouver et supprimer par personne**.
- Données **sensibles** (santé, opinions…) ou **mineurs** : AIPD quasi systématique, fournisseur UE avec rétention nulle, voire modèle local. Santé = [HDS](donnees-sante-hds.md).
- Si le LLM **décide** (tri de candidatures, scoring, refus) : art. 22 RGPD, et possiblement **haut risque** au sens de l'AI Act (annexe III). S'il **converse** avec des personnes : transparence au titre de l'**art. 50 de l'AI Act**.

## En un coup d'œil : signaux d'alerte

Détail dans la section « Signaux d'alerte à repérer dans un audit » plus bas.

- Prompt qui mappe `{{ JSON.stringify($json) }}` ou des champs `email`, `phone`, `cv`, `transcript` → données non minimisées (« Préparer le prompt »).
- Workflow LLM sans `saveDataSuccessExecution: "none"` → prompts et réponses conservés 14 jours par défaut dans n8n (« Configurer n8n »).
- Mémoire d'agent avec un `sessionKey` égal à un e-mail ou un téléphone, sans TTL → conservation illimitée et identifiante (« Mémoire d'agent »).
- Vector store alimenté par des CV, tickets ou e-mails, sans métadonnée de personne → effacement impossible (« RAG »).
- Compte grand public (ChatGPT Plus, clé API personnelle) pour des données clients → pas de DPA (« Choisir le fournisseur »).
- Prompt qui demande d'« évaluer », « scorer » ou « rejeter » des candidats ou des clients → art. 22 RGPD et haut risque AI Act (« Sorties »).
- Chatbot public sans mention « assistant IA » → AI Act art. 50 (« Transparence » et [ai-act-transparence](ai-act-transparence.md)).

## Ce que disent les textes

- `TEXTE` RGPD art. 28 : le responsable ne recourt qu'à des sous-traitants présentant des **garanties suffisantes**. Un contrat fixe l'objet, la durée, la nature et la finalité du traitement, les instructions documentées, la confidentialité, la sécurité, les sous-traitants ultérieurs, l'assistance pour les droits, et la **suppression ou restitution** en fin de contrat.
- `TEXTE` RGPD art. 5.1.c (minimisation), 5.1.d (exactitude : « exactes et, si nécessaire, tenues à jour »), 5.1.e (limitation de la conservation), 25 (protection des données dès la conception et **par défaut**), 32 (sécurité, dont **pseudonymisation** et chiffrement).
- `TEXTE` RGPD art. 4.5 : la **pseudonymisation** est un traitement tel que les données ne peuvent plus être attribuées à une personne sans informations supplémentaires conservées séparément. Des données pseudonymisées restent des données personnelles pour le responsable qui détient la clé (cons. 26).
- `TEXTE` RGPD art. 44-46 : un transfert hors EEE exige une décision d'adéquation (dont le **Data Privacy Framework** pour les entreprises américaines certifiées) ou des garanties appropriées (clauses contractuelles types + analyse d'impact du transfert).
- `TEXTE` RGPD art. 22 : droit de ne pas faire l'objet d'une décision **fondée exclusivement** sur un traitement automatisé produisant des effets juridiques ou significatifs, sauf exceptions, avec des garanties (intervention humaine, contestation).
- `TEXTE` RGPD art. 35 : une AIPD est requise pour un traitement susceptible d'engendrer un risque élevé. La liste CNIL vise notamment l'usage innovant, les données sensibles à grande échelle et le profilage.
- `TEXTE` AI Act art. 50.1 : les fournisseurs veillent à ce que les systèmes d'IA destinés à **interagir directement** avec des personnes les informent qu'elles interagissent avec une IA (sauf évidence). L'art. 50.2 impose le **marquage** des contenus de synthèse. Ces obligations sont applicables depuis le 2 août 2026 (art. 113) ; pour les systèmes génératifs mis sur le marché avant cette date, le marquage de l'art. 50.2 est exigé depuis le 2 décembre 2026 (art. 111.4, issu du règlement (UE) 2026/1744). Voir les fiches AI Act.

## Doctrine (CNIL, EDPB, CJUE)

- `DOCTRINE` **EDPB, avis 28/2024 (17 décembre 2024)** :
  - un modèle d'IA entraîné sur des données personnelles n'est **anonyme** que si la probabilité d'extraire des données d'entraînement, ou d'en obtenir par des requêtes, est **négligeable**. Le seuil est élevé et s'apprécie au cas par cas ;
  - l'**intérêt légitime** peut fonder le développement ou le déploiement, après le test en trois étapes (intérêt réel, nécessité, mise en balance avec les attentes raisonnables) ;
  - un modèle développé **illicitement** peut entacher la licéité de son **déploiement**, sauf anonymisation effective. Le déployeur doit faire des **vérifications raisonnables** sur l'origine du modèle.
- `DOCTRINE` **EDPB, Guidelines 02/2026 (anonymisation) et 03/2026 (web scraping pour l'IA générative)**, adoptées en juillet 2026 et soumises à consultation jusqu'au 30 octobre 2026 :
  - critères d'anonymat : **pas d'individualisation, pas de corrélation, pas d'inférence** ;
  - les modèles sont analysés au regard des attaques par extraction ou inférence d'appartenance.

  Versions finales attendues.
- `DOCTRINE` **CJUE, CEPD c/ CRU (SRB), C-413/23 P, 4 septembre 2025** : des données pseudonymisées transmises à un tiers peuvent **ne pas être personnelles pour ce destinataire**, s'il n'a pas de moyens raisonnables de réidentifier. Elles restent personnelles pour l'émetteur, qui doit informer les personnes **au moment de la collecte**. `INTERPRÉTATION` C'est un argument pour pseudonymiser avant l'appel LLM, mais pas un passe-droit : le responsable reste soumis au RGPD.
- `DOCTRINE` **CNIL, fiches pratiques IA** (2024-2025) : base légale (intérêt légitime possible avec garanties), minimisation, information, **droits des personnes** (identifier les données dans le modèle ou dans les sorties, filtres de sortie, ré-entraînement), sécurité, annotation, statut du modèle.
- `DOCTRINE` **CNIL, Q&R sur l'usage d'une IA générative** :
  - privilégier un déploiement **local / on-premise** ou maîtrisé dès qu'on fournit des données personnelles ou sensibles, par exemple pour alimenter un **RAG** ;
  - avec une API, le fournisseur garde une large maîtrise ;
  - le déployeur qui connecte le système à sa propre base de connaissances reste **responsable** des traitements de cette base.
- `DOCTRINE` **CNIL / CIANum, note sur l'IA agentique (2026)** : les agents restent pleinement soumis au RGPD. La note recommande une **mémoire cloisonnée** par agent ou utilisateur, l'**expiration automatique** de la mémoire et une **traçabilité** des actions et décisions.

## Interprétation et zones grises

- `INTERPRÉTATION` **Qualification du fournisseur de LLM** : via l'API, avec engagement de non-réutilisation, c'est un **sous-traitant** pour l'inférence. Il devient **responsable de traitement** pour ses propres finalités : entraînement s'il est activé, abus et sécurité, obligations légales. Les offres grand public (ChatGPT, Claude.ai ou Gemini en compte personnel) n'offrent en général pas ce cadre : elles sont **à proscrire** pour des données de tiers.
- `ZONE GRISE` **Rétention anti-abus de 30 jours** (OpenAI par défaut, Anthropic selon ses conditions commerciales, etc.) :
  - lecture 1 : c'est acceptable si c'est encadré par le DPA et si la durée est connue et justifiée ;
  - lecture 2 : pour des données sensibles, c'est un stockage chez un tiers qui impose ZDR, région UE et, pour la santé, l'HDS.

  La ZDR est généralement **sur demande et approbation**, et certains endpoints ou fonctionnalités en sont exclus (fichiers, Assistants/Responses avec état, certains modèles).
- `ZONE GRISE` **Résidence UE** :
  - OpenAI : projets avec résidence européenne (`eu.api.openai.com`), région fixée à la création du projet, seulement pour certains modèles ou endpoints ;
  - Azure OpenAI et Bedrock : déploiements « Data Zone EU » ou région UE ;
  - Mistral (La Plateforme) : siège et hébergement UE ;
  - Make : la **zone EU1/EU2 ne garantit pas** un traitement UE pour ses fonctions IA. D'après sa documentation (août 2026), les modèles OpenAI du « Make AI Provider », Maia et la recherche web sont traités **aux États-Unis**. Avec vos propres clés, la garantie UE de Make ne s'applique plus.

  Le stockage dans l'UE n'exclut pas l'accès par une maison mère soumise au droit d'un pays tiers.
- `INTERPRÉTATION` **Embeddings et vector stores** : un embedding calculé à partir d'un texte contenant des données personnelles reste en principe une **donnée personnelle**. Le chunk source est souvent stocké à côté (métadonnée `text`), et des attaques par inversion ou inférence sont documentées. Cohérent avec les critères EDPB 02/2026. Conséquences :
  - base légale ;
  - durée de conservation ;
  - sécurité ;
  - **suppression ciblée** (garder `person_id` ou `doc_id` dans les métadonnées pour pouvoir supprimer) ;
  - pas de documents RH ou santé dans un index partagé sans contrôle d'accès par document.
- `INTERPRÉTATION` **Mémoire des agents** (n8n « Simple Memory », Postgres/Redis Chat Memory, Zep, threads persistants) : c'est un **stockage de conversations**. Il faut une durée de conservation (TTL), un cloisonnement par utilisateur (`sessionId` non devinable), l'information de l'utilisateur et un mécanisme de purge.
- `INTERPRÉTATION` **Logs d'exécution** : chaque exécution n8n ou Make enregistrée contient le **prompt complet et la réponse**. C'est souvent le plus gros « entrepôt » de données personnelles d'une automatisation IA, et il est oublié du registre. Voir [automatisation-bonnes-pratiques](automatisation-bonnes-pratiques.md).
- `ZONE GRISE` **Droit d'effacement ou de rectification « dans le modèle »** : pour un modèle tiers non entraîné sur vos données, la demande porte sur **vos** traitements (prompts, sorties stockées, mémoire, index). Pour un modèle **fine-tuné** sur des données personnelles :
  - lecture 1 : il faut pouvoir réentraîner ou « désapprendre » ;
  - lecture 2 (CNIL) : on peut s'appuyer, selon la proportionnalité, sur des **filtres de sortie**, en documentant la limite technique.

  Préférer le RAG (suppression facile) au fine-tuning sur des données personnelles.
- `INTERPRÉTATION` **Hallucinations sur des personnes** (ex. un agent qui résume un candidat, un client ou un patient) : c'est un risque d'inexactitude (art. 5.1.d) et de décision fondée sur des données fausses. Mesures :
  - sources citées (RAG) et consigne « réponds uniquement à partir du contexte » ;
  - relecture humaine ;
  - pas de génération de faits biographiques sans source ;
  - possibilité de rectification.

  Des plaintes ont visé des fournisseurs pour des informations fausses générées sur des personnes (ex. plainte de l'association noyb contre OpenAI).
- `INTERPRÉTATION` **Outils (function calling, MCP) donnés à un agent** : chaque outil élargit l'accès aux données (CRM, e-mail, Drive). On applique le moindre privilège, avec des credentials dédiés en lecture seule quand c'est possible, une journalisation des appels, et une validation humaine avant toute action irréversible (envoi, suppression).

## Concrètement pour un dev / une automatisation

**Choisir le fournisseur** (détails dans [knowledge/vendors/](../vendors/))

- Il faut un DPA signé ou intégré, pas d'entraînement, une durée de rétention connue, une région UE si possible, et un transfert encadré (DPF ou CCT).
- Options courantes : Mistral (La Plateforme, UE), Azure OpenAI en déploiement Data Zone EU, AWS Bedrock en région UE, projet OpenAI à résidence européenne, Anthropic via un fournisseur cloud en région UE. Pour les données les plus sensibles : un modèle open-weight hébergé dans votre infrastructure (Ollama, vLLM) ou sur un cloud HDS pour la santé.
- Ne pas utiliser de comptes grand public ni de clés API personnelles pour des données clients.

**Préparer le prompt (minimisation et pseudonymisation)**

- N'envoyer que les champs nécessaires. Ex. pour classer un ticket : le texte du ticket **sans** signature, e-mail, téléphone ni numéro de client.
- Pseudonymiser avant l'appel (expressions régulières pour e-mails, téléphones, IBAN, NIR ; NER pour les noms : Presidio, spaCy, ou un modèle local), avec une table de correspondance gardée côté serveur et une **réidentification après** la réponse.
- Ne jamais mettre de données personnelles dans le **system prompt** partagé ou dans des exemples few-shot réels.

**Configurer n8n**

- `EXECUTIONS_DATA_SAVE_ON_SUCCESS=none`, ou réglage du workflow « Save successful production executions » = *Do not save*.
- Activer **« Redact production execution data »** sur les workflows LLM.
- Garder `EXECUTIONS_DATA_PRUNE=true` avec `EXECUTIONS_DATA_MAX_AGE` court (ex. `72` heures au lieu de 336).
- Les sous-workflows ont leurs propres réglages.

**Configurer Make**

- Activer **« Keep data confidential »** sur les scénarios qui traitent des prompts.
- Ne pas stocker les conversations dans des Data stores sans TTL.
- Vérifier la zone de l'organisation et la région réelle du fournisseur IA.

**RAG**

- Index séparés par niveau de sensibilité ou par client, filtrage par droits d'accès au moment de la recherche.
- Métadonnées `source_id`, `person_id` et `expires_at` pour pouvoir supprimer.
- Purge planifiée.
- Ne pas indexer des boîtes mail entières « au cas où ».

**Mémoire d'agent**

- TTL (ex. 30 jours), `sessionId` aléatoire, cloisonnement par utilisateur.
- Commande ou endpoint de purge.
- Mention dans l'information des utilisateurs.

**Sorties**

- Valider avant écriture dans un système de référence (CRM, SIRH, dossier) et marquer « généré par IA ».
- Pas de décision automatique défavorable sans intervention humaine (art. 22).

**Transparence**

- Mention « vous échangez avec un assistant IA » (AI Act art. 50) et politique de confidentialité indiquant le fournisseur, la finalité, la rétention et les transferts.

**AIPD** si : données sensibles, profilage ou évaluation de personnes, grande échelle, personnes vulnérables, ou décision automatisée.

## Signaux d'alerte à repérer dans un audit

- Nœuds `@n8n/n8n-nodes-langchain.lmChatOpenAi`, `lmChatAnthropic`, `openAi`, `agent`, ou modules Make `openai-gpt-3`, `anthropic-claude`, dont l'entrée contient `{{$json.email}}`, `name`, `phone`, `cv`, `transcript`, `body` complet d'e-mail.
- Nœud HTTP Request vers `api.openai.com`, `api.anthropic.com`, `generativelanguage.googleapis.com` ou `api.mistral.ai` avec un corps qui mappe tout l'item (`{{ JSON.stringify($json) }}`).
- Workflow sans réglage `saveDataSuccessExecution: "none"`, ou instance avec `EXECUTIONS_DATA_PRUNE=false` ou `EXECUTIONS_DATA_MAX_AGE` très élevé.
- Scénario Make traitant des prompts sans « Keep data confidential ».
- Mémoire `memoryPostgresChat`, `memoryRedisChat` ou `memoryBufferWindow` avec un `sessionKey` prévisible (e-mail, numéro de téléphone) et sans TTL.
- Vector store (`vectorStorePinecone`, `vectorStoreQdrant`, `vectorStoreSupabase`, `vectorStorePGVector`…) alimenté par des CV, tickets, e-mails ou dossiers, sans métadonnée permettant la suppression.
- Clé API personnelle, compte « ChatGPT Plus » ou extension de navigateur utilisée pour des données clients.
- Sortie LLM écrite directement dans un CRM ou SIRH, ou envoyée au client, sans validation humaine.
- Prompt qui demande d'« évaluer », « scorer », « classer » ou « rejeter » des candidats, clients ou élèves (art. 22 et AI Act annexe III).
- Chatbot public sans mention IA.
- Fine-tuning sur des tickets, e-mails ou dossiers réels.
- Erreurs LLM routées vers Slack avec le prompt complet.

## Questions à poser pour trancher

1. Quelles données personnelles entrent dans le prompt, le contexte RAG ou la mémoire ? Y a-t-il des données sensibles, des données de mineurs ou un NIR ?
2. Quel fournisseur, quelle offre (API, entreprise, grand public), quel DPA ? Entraînement désactivé ? Rétention ? ZDR ? Région ?
3. Les données sont-elles transférées hors EEE ? Sur quelle base (DPF, CCT) ?
4. Où les prompts et réponses sont-ils stockés (logs n8n/Make, base, mémoire, vector store, observabilité type Langfuse), et combien de temps ?
5. Peut-on pseudonymiser ou réduire le contexte sans perdre la fonction ?
6. La sortie sert-elle à **décider** quelque chose sur une personne ? Y a-t-il une intervention humaine réelle ?
7. Les personnes sont-elles informées (politique de confidentialité, mention IA) ?
8. Comment traite-t-on une demande d'accès ou d'effacement sur l'ensemble de la chaîne ?
9. Le cas d'usage relève-t-il d'un domaine à haut risque de l'AI Act (emploi, éducation, crédit, santé…) ?

## Sources

- RGPD : https://eur-lex.europa.eu/eli/reg/2016/679/oj
- AI Act (règlement (UE) 2024/1689) : https://eur-lex.europa.eu/eli/reg/2024/1689/oj
- EDPB, avis 28/2024 : https://edpb.europa.eu/system/files/2024-12/edpb_opinion_202428_ai-models_en.pdf
- EDPB, Guidelines 02/2026 Anonymisation : https://www.edpb.europa.eu/public-consultations/guidelines-022026-on-anonymisation_en
- EDPB, Guidelines 03/2026 web scraping : https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_2020603_webscraping_v1_en_0.pdf
- CJUE C-413/23 P (SRB) : https://curia.europa.eu/juris/liste.jsf?num=C-413/23
- CNIL, fiches pratiques IA : https://www.cnil.fr/fr/les-fiches-pratiques-ia
- CNIL, Q&R IA générative : https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative
- CNIL, droits des personnes et IA : https://www.cnil.fr/fr/ia-respecter-lexercice-des-droits-des-personnes
- CNIL / CIANum, IA agentique (2026) : https://www.cnil.fr/sites/default/files/2026-07/ia-cianum-cnil.pdf
- OpenAI, Your data : https://developers.openai.com/api/docs/guides/your-data
- Anthropic, API and data retention : https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
- Make, AI providers and data zones : https://help.make.com/ai-providers-and-data-zones-in-make
- n8n, variables d'environnement des exécutions : https://docs.n8n.io/hosting/configuration/environment-variables/executions/
- n8n, workflow settings : https://docs.n8n.io/workflows/settings/
