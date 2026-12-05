# Registre des fournisseurs

## Airtable (`airtable`)

```yaml
id: airtable
nom: Airtable
categorie: base-de-donnees
editeur: "Airtable (siège San Francisco, adresse de l'importateur dans le DPA)"
siege: États-Unis
url: https://www.airtable.com
noeuds:
  n8n: ["n8n-nodes-base.airtable", "n8n-nodes-base.airtableTool", "n8n-nodes-base.airtableTrigger", "@n8n/mcp-registry.airtable"]
  make: ["airtable"]
  domaines: ["api.airtable.com"]
offres_examinees: ["Free / Team / Business", "Enterprise Scale", "Airtable AI"]
dpa:
  disponible: true
  url: https://www.airtable.com/company/dpa
  modalite: "incorporé par référence mais non contraignant tant qu'il n'est pas signé : à exécuter via le formulaire https://airtable.com/dpaform (version du 8 septembre 2026)"
hebergement:
  regions: ["US (par défaut)", "UE – Francfort (sauvegardes Francfort + Irlande)", "Australie"]
  residence_ue_possible: true
  details: "Résidence des données uniquement en Enterprise Scale, réglée par organisation. En région : contenu des bases, pièces jointes, historique, journaux d'audit Enterprise. Restent toujours aux US : métadonnées des bases (noms, descriptions, scripts), noms de workspaces, comptes et authentification (emails, hash, tokens OAuth), métadonnées Enterprise, logs d'analytics/support assainis. Les bases existantes doivent être migrées (avec interruption). Certaines extensions et intégrations tierces ne respectent pas la région."
transferts:
  dpf_certifie: false       # aucune entrée « Airtable » ni « Formagrid » trouvée dans la liste DPF le 2026-12-05
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true   # DPA : CCT UE 2021/914 modules 2 et 3, addendum UK, adaptations suisses
hds:
  certifie: false
  details: "Absent de la liste HDS de l'ANS (consultée le 2026-12-05)."
entrainement_sur_donnees_client:
  par_defaut: false
  details: "Conditions IA : ni Airtable ni ses fournisseurs IA n'utilisent les entrées, sorties ou données client pour entraîner des modèles génératifs. En Business et Enterprise Scale, les fournisseurs ne journalisent ni ne conservent entrées/sorties (métadonnées conservées pour facturation, sécurité, conformité). Choix des fournisseurs IA possible dans l'admin pour ces plans."
certifications: ["SOC 2 Type II", "ISO/IEC 27001:2022", "ISO/IEC 27701:2019", "TX-RAMP Level 2"]
sous_traitants_url: https://www.airtable.com/company/subprocessors
conservation: "Sur résiliation et demande écrite : suppression ou anonymisation des données personnelles, sauf obligation légale ; les sauvegardes suivent le cycle de rétention d'Airtable. Journaux d'audit antérieurs à l'activation de la résidence UE : restent aux US puis purgés après 180 jours."
points_attention:
  - "Pas de DPF : les transferts vers les US reposent sur les CCT seules, ce qui impose une analyse d'impact des transferts (AIT/TIA) de votre côté."
  - "Le DPA n'est pas actif tant que vous ne l'avez pas signé via le formulaire."
  - "Airtable AI : prompts et sorties traités par AWS, Anthropic, Google, OpenAI (Global) et IBM (USA), même avec la résidence UE."
  - "Hors Enterprise Scale, toutes les données sont aux US."
  - "Les noms de bases, descriptions et scripts restent aux US : ne pas y mettre de données personnelles."
recommandations:
  - "Signer le DPA (airtable.com/dpaform) avant tout traitement de données personnelles et conserver la copie."
  - "Réaliser et documenter une AIT pour le transfert US (CCT sans DPF)."
  - "Désactiver Airtable AI sur les bases contenant des données personnelles, ou restreindre les fournisseurs IA dans l'admin."
  - "Dans n8n/Make, utiliser un Personal Access Token limité aux bases et scopes nécessaires (pas de token global)."
  - "Mettre en place une purge (automation ou script) des enregistrements arrivés au terme de leur durée de conservation."
sources:
  - titre: "Airtable – Data Processing Addendum"
    url: https://www.airtable.com/company/dpa
  - titre: "Airtable – Data residency at Airtable"
    url: https://support.airtable.com/docs/data-residency-at-airtable
  - titre: "Airtable – Subprocessors (mis à jour le 1er décembre 2026)"
    url: https://www.airtable.com/company/subprocessors
  - titre: "Airtable – Trust and security"
    url: https://www.airtable.com/company/trust-and-security
  - titre: "Airtable – AI Terms"
    url: https://www.airtable.com/ai-terms
  - titre: "Data Privacy Framework List"
    url: https://www.dataprivacyframework.gov/list
verifie_le: 2026-12-05
fiabilite: verifie
```

## Anthropic (`anthropic`)

```yaml
id: anthropic
nom: Anthropic
categorie: llm
editeur: "Anthropic, PBC (Anthropic Ireland, Limited pour les clients établis dans l'EEE, en Suisse ou au Royaume-Uni)"
siege: États-Unis
url: https://www.anthropic.com
noeuds:
  n8n: ["@n8n/n8n-nodes-langchain.lmChatAnthropic", "@n8n/n8n-nodes-langchain.anthropic", "@n8n/n8n-nodes-langchain.anthropicTool"]
  make: ["anthropic-claude"]
  domaines: ["api.anthropic.com"]
offres_examinees: ["Claude API (Claude Platform)", "Claude Team / Claude Enterprise (Claude for Work)"]
dpa:
  disponible: true
  url: https://www.anthropic.com/legal/data-processing-addendum
  modalite: "Intégré par référence aux Commercial Terms of Service (API et offres commerciales) ; CCT UE (modules 2 et 3, droit irlandais) + addenda UK et Suisse."
hebergement:
  regions: ["US (stockage au repos)", "Inférence : 'global' (toute géographie) par défaut ou 'us'"]
  residence_ue_possible: false
  details: "Claude API : le paramètre inference_geo ne propose que 'global' (par défaut, inférence dans n'importe quelle géographie) ou 'us' ; le 'workspace geo' (stockage au repos) n'existe qu'en 'us'. Pas d'option UE documentée pour l'API directe ni pour Claude Team/Enterprise. Anthropic oriente les besoins de résidence européenne vers Amazon Bedrock, Google Cloud Vertex et Microsoft Foundry (Foundry indiqué « coming soon » pour l'Europe) ; dans ces cas c'est le fournisseur cloud qui est sous-traitant."
transferts:
  dpf_certifie: false
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true
hds:
  certifie: false
  details: "Anthropic n'apparaît pas dans la liste des hébergeurs certifiés HDS de l'ANS (consultée le 2026-12-05). Une configuration HIPAA (BAA) existe pour l'API, mais elle relève du droit américain et ne vaut pas certification HDS."
entrainement_sur_donnees_client:
  par_defaut: false
  details: "Commercial Terms : Anthropic ne peut pas entraîner ses modèles sur le contenu client (entrées et sorties) des services commerciaux. Exception : le feedback explicite (pouce haut/bas) ou une autorisation expresse. Les offres grand public (Free, Pro, Max) suivent d'autres règles, non couvertes ici."
certifications: ["ISO/IEC 27001:2022", "ISO/IEC 42001:2023", "SOC 2 Type I et Type II", "Configuration HIPAA (BAA disponible)"]
sous_traitants_url: https://trust.anthropic.com/subprocessors
conservation: "API : entrées/sorties supprimées automatiquement du backend sous 30 jours, sauf rétention que vous contrôlez (Files API), accord ZDR, violation des politiques d'usage ou obligation légale. Certains modèles (« Covered Models ») exigent une rétention de 30 jours. Contenus signalés par les systèmes de sécurité : jusqu'à 2 ans. Feedback : 5 ans. Claude Team/Enterprise : conversations conservées dans le produit selon la politique de rétention de l'organisation ; suppression du backend sous 30 jours après effacement. Zero Data Retention disponible sur demande pour l'API (pas pour Claude Team/Enterprise, hors Claude Code sur Enterprise)."
points_attention:
  - "Anthropic n'apparaît pas sur la liste DPF (recherche sans résultat le 2026-12-05) : les transferts reposent sur les CCT du DPA."
  - "Pas de résidence UE pour l'API Anthropic en direct : avec inference_geo='global' (défaut), l'inférence peut avoir lieu dans n'importe quelle géographie ; le stockage au repos est aux États-Unis."
  - "Plusieurs fonctionnalités ne sont pas éligibles au ZDR (Files API, Batch, exécution de code, MCP connector, Agent Skills, Managed Agents) et conservent des données selon leur propre politique."
  - "Claude Team/Enterprise (interface claude.ai) n'est pas éligible au ZDR."
  - "Pas de certification HDS."
  - "Via n8n Cloud ou Make, Anthropic peut aussi intervenir comme sous-traitant de l'outil d'automatisation (fonctions IA intégrées) : c'est alors le contrat de l'outil qui s'applique."
recommandations:
  - "Vérifier que l'organisation a bien accepté les Commercial Terms (et donc le DPA) ; ne jamais utiliser un compte Claude grand public pour des données professionnelles."
  - "Si la résidence UE est exigée, passer par Claude sur Amazon Bedrock ou Google Cloud Vertex avec un endpoint européen plutôt que par api.anthropic.com."
  - "Demander le Zero Data Retention pour l'API si les prompts contiennent des données personnelles, et éviter les fonctionnalités non éligibles (Files API, Batch, code execution)."
  - "Ne pas envoyer de données de santé ni d'autres catégories particulières ; minimiser et pseudonymiser avant l'appel."
  - "Pour Claude Team/Enterprise, configurer une durée de rétention des conversations dans les réglages d'organisation (Data and privacy)."
sources:
  - titre: "Anthropic – Commercial Terms of Service (entité contractante, DPA, interdiction d'entraînement)"
    url: https://www.anthropic.com/legal/commercial-terms
  - titre: "Anthropic – Data Processing Addendum"
    url: https://www.anthropic.com/legal/data-processing-addendum
  - titre: "Claude Docs – API and data retention (ZDR, HIPAA, fonctionnalités éligibles)"
    url: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
  - titre: "Claude Docs – Data residency (inference_geo, workspace geo)"
    url: https://platform.claude.com/docs/en/manage-claude/data-residency
  - titre: "Anthropic Privacy Center – Durée de conservation des données des organisations"
    url: https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data
  - titre: "Anthropic Privacy Center – Utilisation des données pour l'entraînement"
    url: https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training
  - titre: "Claude Help Center – Certifications obtenues par Anthropic"
    url: https://support.claude.com/en/articles/10015870-what-certifications-has-anthropic-obtained
  - titre: "Claude – Regional compliance (options Europe via Bedrock / Vertex / Foundry)"
    url: https://claude.com/regional-compliance
  - titre: "Anthropic Trust Center – Subprocessors"
    url: https://trust.anthropic.com/subprocessors
  - titre: "Data Privacy Framework List (recherche « Anthropic » : aucun résultat)"
    url: https://www.dataprivacyframework.gov/list
verifie_le: 2026-12-05
fiabilite: verifie
```

## Brevo (ex-Sendinblue) (`brevo`)

```yaml
id: brevo
nom: Brevo (ex-Sendinblue)
categorie: emailing
editeur: "Brevo SAS (maison mère du groupe Brevo)"
siege: France
url: https://www.brevo.com
noeuds:
  n8n: ["n8n-nodes-base.sendInBlue", "n8n-nodes-base.sendInBlueTool", "n8n-nodes-base.sendInBlueTrigger"]
  make: ["sendinblue"]
  domaines: ["api.brevo.com", "api.sendinblue.com"]
offres_examinees: ["Plans self-service (Free / Starter / Business / Pro)", "Fonctionnalités d'IA"]
dpa:
  disponible: true
  url: https://www.brevo.com/fr/legal/termsofuse/
  modalite: "annexé aux Conditions générales (Annexe « Accord sur le traitement des données ») ; accepté avec les CGV/CGU, version du 1er octobre 2025"
hebergement:
  regions: ["UE : OVH (France)", "UE : Google Cloud Platform (localisation UE)"]
  residence_ue_possible: true
  details: "D'après la liste des sous-traitants annexée au DPA, l'infrastructure principale est OVH (France) et Google Cloud (serveurs UE). Des sous-traitants ont des serveurs ou un accès hors UE : Cloudflare (US/UE), Zendesk (UE/US), Omni (US, tableaux de suivi), et les filiales Brevo Inc. (US) et Brevo CRM Solutions (Inde) pour le support et la maintenance. Les services optionnels (SMS, landing pages, intégrations, IA) ajoutent d'autres flux."
transferts:
  dpf_certifie: true        # concerne Brevo, Inc. (filiale US, « Active » le 2026-12-05) ; l'entité contractante Brevo SAS est française
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true   # CCT citées pour Cloudflare, Zendesk, Integry, Convrrt, Vonage, OpenAI, Anthropic, Brevo CRM Solutions (Inde)...
hds:
  certifie: false
  details: "Absent de la liste HDS de l'ANS (consultée le 2026-12-05). Les CGU (§ 10.4) indiquent que les services ne sont pas conçus pour des données des articles 9 et 10 RGPD et interdisent de les y traiter."
entrainement_sur_donnees_client:
  par_defaut: true
  details: "Les CGU prévoient que Brevo peut utiliser le Contenu et les Données d'utilisation pour enrichir et entraîner ses fonctionnalités d'IA, uniquement pour améliorer les services (lutte contre la fraude, le phishing et le spam, sécurité). Les tableaux de bord IA et la détection fraude/spam ne peuvent pas être désactivés. Les fonctionnalités d'IA génératives passent par OpenAI, Google Gemini et Anthropic (sous-traitants optionnels) ; interdiction d'y mettre des données sensibles."
certifications: ["ISO/IEC 27001:2022"]
sous_traitants_url: https://www.brevo.com/fr/legal/termsofuse/
conservation: "Le client fixe et applique ses durées de conservation (purge à sa charge). Brevo s'engage seulement à supprimer ou anonymiser les données à la fin de la relation contractuelle, après export par le client."
points_attention:
  - "Éditeur français et hébergement UE, mais pas zéro transfert : support et maintenance depuis les US (Brevo Inc.) et l'Inde (Brevo CRM Solutions), CDN Cloudflare, outils US."
  - "Pixels d'ouverture et tracking des liens activés par défaut dans les emails : ils relèvent de l'article 82 de la loi Informatique et Libertés (traceurs) et c'est au client d'informer et de recueillir le consentement quand il le faut."
  - "Fonctions IA : OpenAI (UE/US) et Anthropic (USA) sous CCT, Gemini sous DPF."
  - "Entraînement de l'IA anti-fraude de Brevo sur vos contenus, sans option de désactivation."
  - "Le contenu des emails transactionnels est visible dans les logs ; l'aperçu peut être désactivé dans les paramètres."
recommandations:
  - "Synchroniser les désinscriptions (n8n/Make : nœud Brevo + trigger) avec le CRM source pour ne pas réimporter des personnes opposées."
  - "Désactiver l'aperçu des emails transactionnels dans les logs si les messages contiennent des données personnelles détaillées."
  - "Activer l'anonymisation du tracking ou la mesure agrégée pour les campagnes, sauf consentement explicite au suivi individuel."
  - "Programmer une purge des contacts inactifs (ex. 3 ans sans interaction, durée recommandée par la CNIL pour la prospection)."
  - "N'envoyer aucune donnée de santé ou autre donnée sensible via Brevo, ni dans les fonctions IA."
sources:
  - titre: "Brevo – Conditions générales (CGV/CGU, DPA et liste des sous-traitants en annexe), version du 1er octobre 2025"
    url: https://www.brevo.com/fr/legal/termsofuse/
  - titre: "Brevo – Sécurité et confidentialité des données (serveurs UE, ISO 27001:2022)"
    url: https://www.brevo.com/fr/features/data-security/
  - titre: "Data Privacy Framework List (recherche « Brevo »)"
    url: https://www.dataprivacyframework.gov/list
  - titre: "ANS – Liste des hébergeurs certifiés HDS"
    url: https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies
verifie_le: 2026-12-05
fiabilite: verifie
```

## Calendly (`calendly`)

```yaml
id: calendly
nom: Calendly
categorie: prise-de-rdv
editeur: "Calendly LLC"
siege: États-Unis
url: https://calendly.com
noeuds:
  n8n: ["n8n-nodes-base.calendlyTrigger"]
  make: ["calendly"]
  domaines: ["api.calendly.com"]
offres_examinees: ["Calendly (tous plans)", "Fonctions IA (assistant Callie, Notetaker)"]
dpa:
  disponible: true
  url: https://calendly.com/legal/data-processing-addendum
  modalite: "intégré aux Customer Terms ; le client est réputé avoir signé l'annexe I en acceptant les conditions (DPA en vigueur au 1er juin 2026)"
hebergement:
  regions: ["US"]
  residence_ue_possible: false
  details: "Le DPA indique un traitement aux États-Unis et dans d'autres juridictions. Les sous-traitants d'infrastructure (AWS, Google, Aiven, Cloudflare) sont listés aux US, Redis aux US et en Israël. Aucune option de résidence UE n'apparaît dans les documents consultés."
transferts:
  dpf_certifie: true        # Calendly LLC : EU-US, Swiss-US, UK Extension « Active » le 2026-12-05
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true   # en secours si le DPF est invalidé : CCT module 2 + addendum UK
hds:
  certifie: false
  details: "Absent de la liste HDS de l'ANS (consultée le 2026-12-05). La page sécurité ne mentionne pas HIPAA."
entrainement_sur_donnees_client:
  par_defaut: false
  details: "Calendly déclare ne pas utiliser les données clients pour entraîner des modèles d'IA et interdire cet usage aux fournisseurs IA tiers. OpenAI (US) est sous-traitant pour les fonctions IA, les résumés du Notetaker et la conformité SMS ; Recall.ai (US) traite l'audio et la vidéo du Notetaker."
certifications: ["SOC 2 Type 2", "SOC 3", "ISO/IEC 27001", "CSA STAR (auto-évaluation)", "PCI"]
sous_traitants_url: https://calendly.com/help/calendly-sub-processors-gdpr-ccpa
conservation: "Restitution ou destruction sécurisée à la résiliation ou sur demande, sauf obligation légale ; sinon conservation « aussi longtemps que raisonnablement nécessaire » aux finalités (annexe I du DPA). Pas de durée chiffrée pour les enregistrements du Notetaker."
points_attention:
  - "Hébergement 100 % US : les données des invités (nom, email, réponses aux questions de réservation) partent aux États-Unis sous DPF."
  - "Les questions personnalisées du formulaire de réservation peuvent collecter des données sensibles (motif de consultation médicale, par exemple) : c'est interdit sans base article 9 et un hébergeur adapté."
  - "Le Notetaker enregistre et transcrit des réunions via Recall.ai et OpenAI : il faut informer tous les participants, et souvent obtenir leur accord, avant d'enregistrer."
  - "Le trigger n8n/Make reçoit l'invitee complet (email, réponses) : les logs d'exécution deviennent une copie."
recommandations:
  - "Limiter les questions du formulaire de réservation au strict nécessaire ; pas de champ « motif médical » pour un professionnel de santé."
  - "Mentionner Calendly et le transfert US (DPF) dans l'information des personnes qui réservent."
  - "Désactiver le Notetaker par défaut et prévoir un message d'information aux participants s'il est utilisé."
  - "Dans le workflow n8n/Make, ne transmettre au CRM que les champs utiles et purger l'historique d'exécution."
sources:
  - titre: "Calendly – Data Processing Addendum"
    url: https://calendly.com/legal/data-processing-addendum
  - titre: "Calendly – Sub-processors (mis à jour le 20 août 2026)"
    url: https://calendly.com/help/calendly-sub-processors-gdpr-ccpa
  - titre: "Calendly – Security"
    url: https://calendly.com/security
  - titre: "Data Privacy Framework List (recherche « Calendly »)"
    url: https://www.dataprivacyframework.gov/list
  - titre: "ANS – Liste des hébergeurs certifiés HDS"
    url: https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies
verifie_le: 2026-12-05
fiabilite: verifie
```

## Clever Cloud (`clever-cloud`)

```yaml
id: clever-cloud
nom: Clever Cloud
categorie: autre   # PaaS (déploiement d'applications, bases managées ; utile pour auto-héberger n8n)
editeur: "Clever Cloud SAS"
siege: France
url: https://www.clever.cloud
noeuds:
  n8n: []    # vérifié le 2026-12-05 : pas de nœud officiel (aucun nœud Clever Cloud dans n8n-nodes-base ni page docs.n8n.io) ; appels via le nœud HTTP Request vers api.clever-cloud.com
  make: []   # vérifié le 2026-12-05 : pas d'app officielle Make (recherche dans le catalogue via l'API Make ; make.com/en/integrations/clever-cloud en 404) ; appels via le module HTTP vers api.clever-cloud.com
  domaines: ["api.clever-cloud.com"]
offres_examinees: ["PaaS applications", "Add-ons bases de données", "Région « Gouv » (Cloud Temple)"]
dpa:
  disponible: true
  url: https://www.clever.cloud/general-terms-and-conditions-of-use/clever-cloud-data-processing-agreement/
  modalite: "intégré au contrat formé par l'acceptation des CGU ; prévaut en cas de conflit ; dernière révision V1.6 du 1er septembre 2026"
hebergement:
  regions: ["France – région « Paris Clever Cloud » (Green Data, Telehouse, nLighten, Etix Everywhere)", "France – « Paris Scaleway »", "France – « Gouv » (Cloud Temple, qualifié SecNumCloud, sur demande)", "OVHcloud : France (Nord), Pologne, Canada, Singapour, Australie", "Royaume-Uni (Ionos, Londres)", "Émirats arabes unis (Oracle, Dubaï, sur demande)"]
  residence_ue_possible: true
  details: "Le client choisit la région de chaque application au déploiement. Les régions Canada, Singapour, Australie, Londres et Dubaï sont hors UE. Sous-traitants hors hébergement : Crisp (France), Twilio (US, support téléphonique), Brevo (France), Stripe (Irlande), Pipedrive (US, CRM), Lemlist (France)."
transferts:
  dpf_certifie: false       # sans objet : éditeur français
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true   # le DPA renvoie aux CCT de la Commission (art. 46.2 RGPD) pour les transferts par sous-traitant
hds:
  certifie: true
  details: "« CLEVER CLOUD » : certificat HDS v2.0, activités 1 à 6 (liste ANS consultée le 2026-12-05). Le périmètre exact par datacenter et par service est à vérifier dans les garanties HDS publiées par Clever Cloud (https://www.clever.cloud/fr/hebergement-donnees-de-sante/)."
entrainement_sur_donnees_client:
  par_defaut: false
  details: "Hébergeur PaaS : traitement sur instruction du client selon le DPA (art. 28 RGPD). Aucune réutilisation pour entraînement trouvée."
certifications: ["ISO/IEC 27001:2022", "HDS v2.0 (activités 1-6)"]   # SecNumCloud : « en cours » selon Clever Cloud ; Clever Cloud ne figure pas au catalogue ANSSI du 03/12/2026
sous_traitants_url: https://cdn.clever-cloud.com/uploads/2026/09/clever-clouds-sub-processors.pdf
conservation: "À la fin du contrat, au choix du responsable de traitement : suppression avec certificat, ou restitution puis suppression des copies, sauf obligation légale de conservation."
points_attention:
  - "Clever Cloud lui-même n'est PAS qualifié SecNumCloud : sa page sécurité parle d'une qualification « en cours » ; la zone « Gouv » s'appuie sur Cloud Temple, qualifié."
  - "Plusieurs régions proposées sont hors UE (Londres, Canada, Singapour, Australie, Dubaï) : vérifier la région de chaque application et de chaque add-on."
  - "Support téléphonique via Twilio (US) et CRM Pipedrive (US) : flux limités aux échanges avec le client, à garder en tête si l'on transmet des données au support."
  - "HDS couvre l'hébergeur, pas votre application : journaux, sauvegardes et accès restent sous votre responsabilité."
recommandations:
  - "Déployer n8n et ses bases (PostgreSQL, Redis) dans la région « Paris Clever Cloud » et figer la région dans la configuration."
  - "Pour des données de santé, vérifier que les services utilisés figurent dans les garanties HDS de Clever Cloud et contractualiser en conséquence."
  - "Pour une exigence SecNumCloud, demander explicitement la zone « Gouv » (Cloud Temple) et vérifier la qualification de Cloud Temple dans le catalogue ANSSI."
  - "Ne jamais transmettre de données de patients au support (Crisp, Twilio)."
sources:
  - titre: "Clever Cloud – Data Processing Agreement (V1.6, 1er septembre 2026)"
    url: https://www.clever.cloud/general-terms-and-conditions-of-use/clever-cloud-data-processing-agreement/
  - titre: "Clever Cloud – Sous-traitants (PDF, V1.6)"
    url: https://cdn.clever-cloud.com/uploads/2026/09/clever-clouds-sub-processors.pdf
  - titre: "Clever Cloud – Sécurité (certifications, datacenters)"
    url: https://www.clever.cloud/security/
  - titre: "Clever Cloud – Compliance"
    url: https://www.clever.cloud/compliance/
  - titre: "ANS – Liste des hébergeurs certifiés HDS (CLEVER CLOUD)"
    url: https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies
  - titre: "ANSSI – Catalogue des produits et services qualifiés (03/12/2026)"
    url: https://messervices.cyber.gouv.fr/visas/catalogue-produits-services-profils-de-protection-sites-certifies-qualifies-agrees-anssi.pdf
  - titre: "Make – catalogue des intégrations (pas d'app Clever Cloud, vérifié le 2026-12-05)"
    url: https://www.make.com/en/integrations
  - titre: "n8n – liste des nœuds intégrés (pas de nœud Clever Cloud, vérifié le 2026-12-05)"
    url: https://docs.n8n.io/integrations/builtin/app-nodes/
verifie_le: 2026-12-05
fiabilite: verifie
```

## Google Gemini API / Vertex AI (`google-gemini-api`)

```yaml
id: google-gemini-api
nom: Google Gemini API / Vertex AI
categorie: llm
editeur: "Google LLC"
siege: États-Unis
url: https://ai.google.dev
noeuds:
  n8n: ["@n8n/n8n-nodes-langchain.googleGemini", "@n8n/n8n-nodes-langchain.lmChatGoogleGemini", "@n8n/n8n-nodes-langchain.lmChatGoogleVertex", "@n8n/n8n-nodes-langchain.embeddingsGoogleVertex"]
  make: ["gemini-ai", "google-vertex-ai"]
  domaines: ["generativelanguage.googleapis.com", "aiplatform.googleapis.com", "aiplatform.eu.rep.googleapis.com", "aiplatform.us.rep.googleapis.com"]
offres_examinees: ["Gemini Developer API / Google AI Studio – niveau gratuit (Unpaid Services)", "Gemini Developer API – niveau payant (Paid Services)", "Vertex AI (Gemini Enterprise Agent Platform) sur Google Cloud"]
dpa:
  disponible: true
  url: https://cloud.google.com/terms/data-processing-addendum
  modalite: "Gemini API payante : données traitées selon un Data Processing Addendum (conditions additionnelles de la Gemini API). Vertex AI : Cloud Data Processing Addendum de Google Cloud. Niveau gratuit hors EEE/Suisse/Royaume-Uni : pas de DPA, Google utilise les données pour ses produits."
hebergement:
  regions: ["Vertex AI : endpoints régionaux, multi-régions 'eu' et 'us', ou 'global'", "Gemini Developer API : pas de choix de région documenté"]
  residence_ue_possible: true
  details: "Vertex AI : seul l'endpoint multi-région UE (https://aiplatform.eu.rep.googleapis.com, location 'eu') est décrit comme maintenant le traitement ML dans la frontière UE ; les endpoints régionaux ({region}-aiplatform.googleapis.com) ne garantissent pas à eux seuls le traitement ML en région, et l'endpoint global n'offre aucun contrôle. Gemini Developer API (generativelanguage.googleapis.com) : aucune option de résidence UE ni liste officielle des pays de traitement trouvée sur les pages consultées."
transferts:
  dpf_certifie: true
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true
hds:
  certifie: inconnu
  details: "La liste ANS (consultée le 2026-12-05) mentionne « GOOGLE LLC GCP », activités 1 à 5, V2.0 : Vertex AI fait partie de Google Cloud, mais l'inclusion des services d'IA générative de Vertex dans le périmètre HDS n'a pas été vérifiée. La Gemini Developer API / AI Studio n'est pas un service Google Cloud et n'est pas couverte à notre connaissance."
entrainement_sur_donnees_client:
  par_defaut: variable
  details: "Niveau gratuit (AI Studio, quota gratuit de la Gemini API) : Google utilise prompts et réponses pour fournir, améliorer et développer ses produits ; relecture humaine possible ; Google demande de ne pas y soumettre d'informations personnelles ou confidentielles. EXCEPTION : pour les utilisateurs situés dans l'EEE, en Suisse ou au Royaume-Uni, les conditions des services payants s'appliquent à tous les services, y compris AI Studio et le quota gratuit. Niveau payant : pas d'utilisation pour améliorer les produits ; journalisation limitée dans le temps pour détecter les abus. Vertex AI : aucun entraînement ni fine-tuning sur les données client sans autorisation préalable."
certifications: []   # non vérifiées pour Vertex AI / Gemini API (voir le centre de conformité Google Cloud)
sous_traitants_url: https://cloud.google.com/terms/subprocessors
conservation: "Gemini API payante : prompts et réponses journalisés pour une durée limitée (détection des abus, sécurité, obligations légales). Vertex AI : cache implicite supprimé sous 24 h (désactivable par projet) ; journalisation requête/réponse désactivée par défaut ; prompts potentiellement journalisés pour la surveillance des abus ; Zero Data Retention possible (désactiver le cache, store=false sur l'Interactions API, logging désactivé) ; Grounding with Google Search : requêtes dérivées conservées jusqu'à 3 jours, non désactivable."
points_attention:
  - "Trois régimes très différents : AI Studio/Gemini API gratuit (utilisation des données par Google hors EEE), Gemini API payante (DPA, pas d'amélioration produit), Vertex AI (CDPA Google Cloud, contrôles de résidence et de rétention)."
  - "Les conditions interdisent de rendre une application utilisant la Gemini API accessible à des utilisateurs de l'EEE, de Suisse ou du Royaume-Uni avec autre chose que les services payants."
  - "La Gemini Developer API ne documente pas de résidence UE : pour une exigence de traitement dans l'UE, utiliser Vertex AI avec l'endpoint multi-région 'eu'."
  - "Grounding with Google Search : journaux de requêtes conservés jusqu'à 3 jours, non désactivables (incompatible avec un ZDR strict)."
  - "Google LLC est certifiée DPF (statut actif au 2026-12-05)."
  - "Dans n8n, le nœud Google Gemini Chat Model (clé API AI Studio) et le nœud Google Vertex Chat Model (compte de service GCP) n'ont pas le même régime contractuel."
recommandations:
  - "Ne jamais utiliser une clé du niveau gratuit pour des données personnelles en production ; activer la facturation (Paid Services) ou passer par Vertex AI."
  - "Pour des données de résidents UE, préférer Vertex AI avec location 'eu' et l'endpoint aiplatform.eu.rep.googleapis.com ; éviter l'endpoint global."
  - "Configurer le Zero Data Retention sur Vertex AI : désactiver le cache implicite, laisser la journalisation requête/réponse désactivée, store=false, et éviter Grounding with Google Search (ou utiliser Web Grounding for Enterprise)."
  - "Ne pas envoyer de données de santé tant que le périmètre HDS de Vertex AI n'est pas confirmé par le certificat."
  - "Documenter dans le registre le service exact utilisé (AI Studio, Gemini API payante ou Vertex AI) et le projet Google Cloud associé."
sources:
  - titre: "Gemini API – Additional Terms of Service (Unpaid/Paid Services, règles EEE)"
    url: https://aistudio.google.com/docs/terms
  - titre: "Vertex AI – Generative AI and data governance"
    url: https://docs.cloud.google.com/vertex-ai/generative-ai/docs/data-governance
  - titre: "Vertex AI – Generative AI locations (endpoints régionaux, multi-régions eu/us, global)"
    url: https://docs.cloud.google.com/vertex-ai/generative-ai/docs/learn/locations
  - titre: "Google Cloud – Cloud Data Processing Addendum"
    url: https://cloud.google.com/terms/data-processing-addendum
  - titre: "ANS – Liste des hébergeurs certifiés HDS (GOOGLE LLC GCP, V2.0)"
    url: https://esante.gouv.fr/offres-services/hds/liste-des-hebergeurs-certifies
  - titre: "Data Privacy Framework List (Google LLC : actif)"
    url: https://www.dataprivacyframework.gov/list
verifie_le: 2026-12-05
fiabilite: partiel
```

## Google Workspace (`google-workspace`)

```yaml
id: google-workspace
nom: Google Workspace
categorie: bureautique
editeur: "Google LLC (Google Cloud France SARL comme entité contractante pour une partie des clients français, cf. représentation des garanties HDS)"
siege: États-Unis
url: https://workspace.google.com
noeuds:
  n8n: ["n8n-nodes-base.gmail", "n8n-nodes-base.gmailTrigger", "n8n-nodes-base.gmailTool", "n8n-nodes-base.gmailHitlTool", "n8n-nodes-base.googleSheets", "n8n-nodes-base.googleSheetsTrigger", "n8n-nodes-base.googleDrive", "n8n-nodes-base.googleDriveTrigger", "n8n-nodes-base.googleDocs", "n8n-nodes-base.googleCalendar", "n8n-nodes-base.googleCalendarTrigger", "n8n-nodes-base.googleCalendarTool", "n8n-nodes-base.googleContacts", "n8n-nodes-base.googleContactsTool", "n8n-nodes-base.googleChat"]
  make: ["google-sheets", "google-email", "google-drive", "google-docs", "google-calendar", "google-forms", "google-meet"]
  domaines: ["sheets.googleapis.com", "gmail.googleapis.com", "docs.googleapis.com", "people.googleapis.com", "chat.googleapis.com", "www.googleapis.com"]
offres_examinees: ["Google Workspace (éditions Business, Enterprise, Frontline, Education)", "Gemini dans Google Workspace"]
dpa:
  disponible: true
  url: https://cloud.google.com/terms/data-processing-addendum
  modalite: "Cloud Data Processing Addendum (CDPA), commun à Google Cloud et Google Workspace, intégré au contrat Google ; CCT (4 modules) et « Alternative Transfer Solution » (DPF)."
hebergement:
  regions: ["Mondial (par défaut, « No preference »)", "UE (« Europe », via la politique Data regions)", "US"]
  residence_ue_possible: true
  details: "La politique Data regions permet de fixer le stockage au repos dans l'UE pour la plupart des éditions payantes (Business Standard/Plus, Enterprise Standard/Plus, Frontline, Education Standard/Plus, Enterprise Essentials Plus). La localisation du traitement n'est disponible qu'en Frontline Plus, Enterprise Plus et Enterprise Essentials Plus. Les services couverts sont listés sur une page Google distincte (« Data covered by data regions ») non détaillée ici. Gemini : les réglages de région ne s'appliquent pas aux données de Gemini Notebook."
transferts:
  dpf_certifie: true
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true
hds:
  certifie: true
  details: "La liste ANS (consultée le 2026-12-05) mentionne « GOOGLE LLC WORKSPACE », activités 1 à 5, référentiel V2.0 (certificateur EY CertifyPoint), en plus de « GOOGLE LLC GCP ». L'activité 6 (sauvegarde) n'est pas couverte. Le référentiel HDS v2 impose le stockage des données de santé dans l'EEE. Les éditions et services Workspace inclus dans le périmètre, ainsi que l'inclusion de Gemini, n'ont pas pu être vérifiés : consulter le certificat et le document de représentation des garanties. Gemini Notebook n'est pas couvert par les certifications ISO/SOC selon le Privacy Hub."
entrainement_sur_donnees_client:
  par_defaut: false
  details: "Gemini dans Workspace : pas d'entraînement des modèles sur les données client sans autorisation ou instruction préalable (Service Specific Terms) ; pas de relecture humaine des conversations Gemini. Le feedback volontaire peut être conservé jusqu'à 18 mois (analyse, pas entraînement)."
certifications: ["ISO/IEC 27001", "ISO/IEC 27017", "ISO/IEC 27018", "ISO/IEC 27701", "ISO/IEC 42001", "ISO 9001", "SOC 1 / SOC 2 / SOC 3", "HDS V2.0 (activités 1 à 5)"]
sous_traitants_url: https://workspace.google.com/intl/en/terms/subprocessors.html
conservation: "Rétention pilotée par le client (paramètres et Google Vault). CDPA : après suppression par le client, ou à la fin du contrat (après une période de récupération jusqu'à 30 jours), suppression au plus tard sous 180 jours."
points_attention:
  - "Sans politique Data regions, les données peuvent être stockées dans n'importe quel centre de données Google dans le monde."
  - "La localisation du traitement (et non du seul stockage) n'est disponible qu'en Enterprise Plus, Frontline Plus et Enterprise Essentials Plus."
  - "Google LLC est certifiée DPF (EU-U.S., Swiss-U.S., UK Extension, statut actif au 2026-12-05) ; Google utilise le DPF comme mécanisme de transfert alternatif, avec repli sur les CCT."
  - "La certification HDS existe pour Workspace mais exige un contrat spécifique et une configuration adaptée (responsabilité partagée) ; elle ne couvre pas la sauvegarde (activité 6)."
  - "Un nœud Gmail/Sheets/Drive authentifié par OAuth donne à l'outil d'automatisation un accès large (scopes) aux données de l'utilisateur : n8n/Make deviennent des sous-traitants qui y accèdent."
  - "Les comptes Gmail/Google gratuits (non Workspace) ne bénéficient pas du CDPA."
recommandations:
  - "Activer la politique Data regions « Europe » pour les unités organisationnelles concernées (et la localisation du traitement si l'édition le permet)."
  - "Utiliser des comptes Workspace professionnels (pas de comptes Gmail personnels) dans les credentials n8n/Make."
  - "Restreindre les scopes OAuth au strict nécessaire et utiliser un compte de service dédié par automatisation."
  - "Pour des données de santé, vérifier l'édition couverte par le certificat HDS, signer les clauses HDS et conserver les données dans l'EEE ; ne pas utiliser Gemini Notebook sur ces données."
  - "Configurer des règles de conservation (Vault) pour les feuilles/fichiers alimentés automatiquement par des workflows."
sources:
  - titre: "Google Workspace Admin – Choisir un emplacement géographique pour les données (Data regions)"
    url: https://knowledge.workspace.google.com/admin/compliance/choose-a-geographic-location-for-your-data
  - titre: "Google Workspace – Generative AI in Google Workspace Privacy Hub"
    url: https://knowledge.workspace.google.com/admin/gemini/generative-ai-in-google-workspace-privacy-hub
  - titre: "Google Cloud – Cloud Data Processing Addendum"
    url: https://cloud.google.com/terms/data-processing-addendum
  - titre: "Google – HDS 2.0 Representation of Guarantees (juin 2025)"
    url: https://services.google.com/fh/files/misc/hds2_representation_of_guarantees.pdf
  - titre: "ANS – Liste des hébergeurs certifiés HDS (GOOGLE LLC WORKSPACE, V2.0)"
    url: https://esante.gouv.fr/offres-services/hds/liste-des-hebergeurs-certifies
  - titre: "Data Privacy Framework List (Google LLC : actif)"
    url: https://www.dataprivacyframework.gov/list
verifie_le: 2026-12-05
fiabilite: partiel
```

## HubSpot (`hubspot`)

```yaml
id: hubspot
nom: HubSpot
categorie: crm
editeur: "HubSpot, Inc."
siege: États-Unis
url: https://www.hubspot.com
noeuds:
  n8n: ["n8n-nodes-base.hubspot", "n8n-nodes-base.hubspotTool", "n8n-nodes-base.hubspotTrigger"]
  make: ["hubspotcrm"]
  domaines: ["api.hubapi.com"]
offres_examinees: ["Plateforme CRM (Starter / Professional / Enterprise)", "HubSpot AI (Breeze)"]
dpa:
  disponible: true
  url: https://legal.hubspot.com/dpa
  modalite: "intégré aux Customer Terms of Service (pas de signature séparée) ; version du 16 septembre 2026"
hebergement:
  regions: ["US East (Virginie)", "US West (Oregon)", "Canada (Montréal)", "Australie (Sydney)", "UE (Allemagne)"]
  residence_ue_possible: true
  details: "Infrastructure AWS. Les comptes UE sont hébergés en Allemagne, avec réplication de secours dans la même région. Le datacenter est attribué selon la géolocalisation IP à l'inscription ; migration possible pour les comptes payants (Starter, Pro, Enterprise), pas pour les outils gratuits. Exceptions documentées par HubSpot : données d'analytics/usage transférées aux US, apps tierces et marketplace, partenaires, enrichissement, sous-traitants (dont fournisseurs IA), accès support depuis d'autres pays. Région visible dans Paramètres > Confidentialité et consentement > Hébergement des données."
transferts:
  dpf_certifie: true        # HubSpot, Inc. : EU-US DPF, Swiss-US DPF et UK Extension « Active » (liste DPF consultée le 2026-12-05)
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true   # DPA section 11 : DPF + CCT 2021/914 (modules 1, 2, 3) + addendum UK
hds:
  certifie: false
  details: "HubSpot n'apparaît pas dans la liste des hébergeurs certifiés HDS de l'ANS (413 entrées, consultée le 2026-12-05). La page sécurité ne mentionne ni HIPAA ni données de santé."
entrainement_sur_donnees_client:
  par_defaut: true
  details: "Le réglage « AI Model Training » est activé par défaut : les données client servent à entraîner les modèles propres à HubSpot (certains modèles inter-comptes, ex. détection de spam, prédiction de closing). Désactivation par un Super Admin (Paramètres > IA > Accès), effet uniquement pour l'avenir. Les comptes avec « Sensitive Data » activé sont exclus d'office. Les fournisseurs IA tiers (OpenAI, Google, AWS, Baseten) n'ont pas le droit d'entraîner sur les données ; rétention zéro « lorsque c'est possible »."
certifications: ["SOC 2 Type 2", "SOC 3"]   # HubSpot indique ne pas être lui-même certifié ISO 27001 (seul AWS l'est)
sous_traitants_url: https://legal.hubspot.com/sub-processors-page
conservation: "À la fin du contrat, suppression ou restitution des Customer Data selon les Product Specific Terms ; les sauvegardes sont isolées puis supprimées selon les pratiques de HubSpot ; conservation légale possible (DPA § 3.6)."
points_attention:
  - "Hébergement UE ≠ zéro transfert : analytics/usage partent aux US, et les fonctions IA passent par OpenAI, Google, AWS et Baseten (traitement annoncé en EEE pour les comptes UE, à revérifier sur la page sous-traitants)."
  - "Entraînement des modèles HubSpot sur vos données CRM activé par défaut : à documenter dans le registre ou à désactiver."
  - "Un compte créé depuis une IP hors UE est hébergé aux US ; les comptes gratuits ne peuvent pas migrer."
  - "Les intégrations n8n / Make lisent les contacts via l'API : la donnée transite alors par votre outil d'automatisation, qui devient un sous-traitant de plus."
  - "Pas de certification HDS : ne pas stocker de données de santé (y compris dans des propriétés personnalisées ou des notes)."
recommandations:
  - "Vérifier la région dans Paramètres > Confidentialité et consentement > Hébergement des données avant toute mise en production."
  - "Désactiver « AI Model Training » si les contacts n'ont pas été informés de cette réutilisation, et tracer la décision."
  - "S'abonner aux notifications de changement de sous-traitants (https://legal.hubspot.com/subscribe-subprocessor-updates)."
  - "Dans les workflows n8n/Make, ne récupérer que les propriétés nécessaires (pas de getAll complet) et purger les données d'exécution."
  - "Mentionner HubSpot (et le transfert US encadré par le DPF + CCT) dans la politique de confidentialité et le registre."
sources:
  - titre: "HubSpot – Data Processing Agreement"
    url: https://legal.hubspot.com/dpa
  - titre: "HubSpot – Cloud infrastructure and data hosting FAQ"
    url: https://knowledge.hubspot.com/account-security/hubspot-cloud-infrastructure-and-data-hosting-frequently-asked-questions
  - titre: "HubSpot – AI model training (opt-out)"
    url: https://knowledge.hubspot.com/account-management/hubspot-ai-mode-training
  - titre: "HubSpot – AI cloud infrastructure FAQ"
    url: https://knowledge.hubspot.com/account-security/hubspot-ai-cloud-infrastructure-frequently-asked-questions
  - titre: "HubSpot – Sub-processors"
    url: https://legal.hubspot.com/sub-processors-page
  - titre: "HubSpot – Security"
    url: https://legal.hubspot.com/security
  - titre: "Data Privacy Framework List (recherche « HubSpot »)"
    url: https://www.dataprivacyframework.gov/list
  - titre: "ANS – Liste des hébergeurs certifiés HDS"
    url: https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies
verifie_le: 2026-12-05
fiabilite: verifie
```

## Make (`make`)

```yaml
id: make
nom: Make
categorie: automatisation
editeur: "Celonis, Inc. (Make) – groupe Celonis (société mère Celonis SE, Allemagne)"
siege: États-Unis
url: https://www.make.com
noeuds:
  n8n: []
  make: []
  domaines: ["hook.eu1.make.com", "hook.eu2.make.com", "hook.us1.make.com", "hook.us2.make.com", "eu1.make.com", "eu2.make.com", "us1.make.com", "us2.make.com"]
offres_examinees: ["Make (cloud) – zones eu1, eu2, us1, us2", "Fonctions IA de Make (Make AI Provider, Maia, AI Agents, AI Content Extractor)"]
dpa:
  disponible: true
  url: https://www.celonis.com/legal/terms-and-conditions/make-services
  modalite: "Intégré aux conditions Make : l'usage du service est soumis au DPA (rattaché au DPA de Celonis Inc.), avec liste des sous-traitants, mesures techniques et organisationnelles et clauses contractuelles types publiées."
hebergement:
  regions: ["UE (AWS Irlande – Dublin ; Allemagne – Francfort pour les clients Enterprise)", "US (AWS)"]
  residence_ue_possible: true
  details: "La zone (eu1, eu2, us1, us2) est fixée au niveau de l'organisation et visible dans l'URL (ex. eu1.make.com). La liste des sous-traitants (effective au 12/12/2025) indique un hébergement AWS au choix du client : États-Unis, ou Allemagne (Enterprise) / Irlande (autres offres) ; MongoDB et Supabase suivent la même logique UE/US. La correspondance exacte zone ↔ région AWS (eu1 vs eu2) n'est pas documentée sur les pages consultées. Attention : choisir eu1/eu2 ne garantit pas que les fonctions IA restent dans l'UE (Maia, recherche web et modèles OpenAI du Make AI Provider sont traités aux États-Unis même en zone UE)."
transferts:
  dpf_certifie: true
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true
hds:
  certifie: false
  details: "Ni Make ni Celonis n'apparaissent dans la liste des hébergeurs certifiés HDS de l'ANS (consultée le 2026-12-05)."
entrainement_sur_donnees_client:
  par_defaut: inconnu
  details: "Les pages consultées (aide 'AI providers and data zones', sécurité, confidentialité) ne précisent pas si les données des scénarios servent à entraîner des modèles."
certifications: ["SOC 2 Type II", "SOC 3", "ISO/IEC 27001 (programme de sécurité, selon la page sécurité Make)"]
sous_traitants_url: https://www.celonis.com/legal/terms-and-conditions/make-services
conservation: "Historique des exécutions (scenario history, avec les bundles d'entrée/sortie de chaque module) : la page sécurité de Make indique 30 jours par défaut et une durée étendue possible en Enterprise ; l'aide Make renvoie à la page tarifs, qui ne publie plus de chiffre par plan (consultée le 2026-12-05). Chiffres par plan relevés seulement dans des sources secondaires (forum communautaire Make, mars 2026, citant l'ancien tableau tarifaire) : Free 7 jours, Core 30, Pro 30, Teams 30, Enterprise 60 (non vérifié sur une page officielle). Une page de documentation Celonis « data retention » indiquerait 60 jours pour l'historique des scénarios Make, d'après un résumé de moteur de recherche : accès authentifié, non vérifiée. Logs de webhooks : 3 jours, 30 jours en Enterprise (documentation API Make). Exécutions incomplètes : conservées jusqu'à résolution, dans la limite du quota de stockage (10 Mo par tranche de 10 000 crédits, 2 Go maximum). Suppression des données personnelles possible sur demande, y compris après résiliation."
points_attention:
  - "Celonis Inc. (New York) est certifiée DPF (EU-U.S., Swiss-U.S., UK Extension, statut actif au 2026-12-05) ; les transferts vers des sous-traitants hors pays adéquats reposent sur des CCT."
  - "Même en zone UE, de nombreux sous-traitants sont hébergés aux États-Unis (outils d'engagement client Chameleon, Peaberry, Candu, Rudderstack ; OpenAI, Anthropic, Google, Groq pour l'IA ; E2B pour l'exécution de code) et le support est assuré par des affiliés Celonis dans le monde entier (dont Inde, Japon, Kosovo, Canada)."
  - "Fonctions IA : en zone UE, Maia, Make AI Web Search et tous les modèles OpenAI du Make AI Provider sont traités aux États-Unis ; certains modèles Claude sont servis depuis le Royaume-Uni ou les États-Unis. Avec votre propre connexion (BYOK) OpenAI/Anthropic/Gemini/Mistral, Make ne garantit plus le traitement UE."
  - "L'historique des exécutions (bundles d'entrée/sortie de chaque module) contient les données personnelles traitées : 30 jours par défaut selon la page sécurité, durée variable selon le plan d'après l'aide Make (environ 7 jours en Free et 60 jours en Enterprise selon des sources non officielles). Pour ne pas y conserver les données, activer l'option de scénario « Keep data confidential » (les exécutions restent listées, sans leur contenu)."
  - "Les exécutions incomplètes (option « Store incomplete executions ») conservent les données de l'exécution en échec jusqu'à leur traitement ou suppression manuelle : à purger régulièrement."
  - "Les logs de webhooks (requêtes reçues) sont conservés 3 jours, 30 jours en Enterprise : à inclure dans la durée de conservation documentée."
  - "Make n'est pas certifié HDS : pas de données de santé."
  - "Les identifiants de modules Make dans les exports sont de la forme 'app:module' (ex. 'google-sheets:addRow') ; chaque app tierce utilisée est un sous-traitant distinct à évaluer."
recommandations:
  - "Créer l'organisation dans une zone UE (eu1 ou eu2) dès le départ : vérifier la zone dans l'URL du compte."
  - "Pour l'IA en zone UE, éviter Maia, la recherche web et les modèles OpenAI du Make AI Provider ; préférer les modèles listés par Make comme traités dans l'UE, ou une connexion Microsoft Foundry configurée en région UE."
  - "Activer « Keep data confidential » sur les scénarios qui traitent des données sensibles ou volumineuses de personnes, désactiver « Store incomplete executions » quand la reprise n'est pas indispensable, et indiquer au registre la durée de l'historique applicable à votre plan (à confirmer dans l'interface ou auprès de Make)."
  - "Archiver le DPA, la liste des sous-traitants en vigueur et les TOM dans la documentation de conformité ; surveiller les mises à jour de la liste."
  - "Ne pas faire transiter de données de santé ou de catégories particulières (art. 9 RGPD) par Make."
sources:
  - titre: "Make Help – AI providers and data zones in Make"
    url: https://help.make.com/ai-providers-and-data-zones-in-make
  - titre: "Make – Information Security (AWS, SOC 2, ISO 27001, logs conservés 30 jours par défaut)"
    url: https://www.make.com/en/security
  - titre: "Make Help – Scenario history (durée de conservation selon le plan, renvoi à la page tarifs)"
    url: https://help.make.com/scenario-history
  - titre: "Make Help – Scenario settings (Keep data confidential, Store incomplete executions)"
    url: https://help.make.com/scenario-settings
  - titre: "Make – Pricing (quota d'exécutions incomplètes ; pas de durée d'historique affichée au 2026-12-05)"
    url: https://www.make.com/en/pricing
  - titre: "Make Developer Hub – Hooks > Logs (logs de webhooks : 3 jours, 30 jours en Enterprise)"
    url: https://developers.make.com/api-documentation/api-reference/hooks/logs
  - titre: "Forum communautaire Make (source secondaire) – durées d'historique par plan citées en mars 2026"
    url: https://community.make.com/t/need-to-recover-logs-from-an-execution-dating-back-31-days/104931/5
  - titre: "Celonis Docs – Data retention (accès authentifié, non vérifiée : 60 jours d'historique des scénarios selon un résumé de recherche)"
    url: https://docs.celonis.com/en/data-retention.html
  - titre: "Make – Privacy and GDPR (DPF Celonis Inc., CCT)"
    url: https://www.make.com/en/privacy-and-gdpr
  - titre: "Celonis – Make Services (DPA, liste des sous-traitants novembre 2025, TOM)"
    url: https://www.celonis.com/legal/terms-and-conditions/make-services
  - titre: "Data Privacy Framework List (Celonis Inc : actif)"
    url: https://www.dataprivacyframework.gov/list
  - titre: "ANS – Liste des hébergeurs certifiés HDS"
    url: https://esante.gouv.fr/offres-services/hds/liste-des-hebergeurs-certifies
verifie_le: 2026-12-05
fiabilite: partiel
```

## Microsoft 365 (`microsoft-365`)

```yaml
id: microsoft-365
nom: Microsoft 365
categorie: bureautique
editeur: "Microsoft Corporation (Redmond, États-Unis) – entité contractante selon le canal de licence, à vérifier sur le contrat"
siege: États-Unis
url: https://www.microsoft.com/microsoft-365
noeuds:
  n8n: ["n8n-nodes-base.microsoftOutlook", "n8n-nodes-base.microsoftOutlookHitlTool", "n8n-nodes-base.microsoftExcel", "n8n-nodes-base.microsoftExcelTool", "n8n-nodes-base.microsoftExcelSharePoint", "n8n-nodes-base.microsoftExcelSharePointTool", "n8n-nodes-base.microsoftOneDrive", "n8n-nodes-base.microsoftOneDriveTool", "n8n-nodes-base.microsoftOneDriveTrigger", "n8n-nodes-base.microsoftTeams", "n8n-nodes-base.microsoftTeamsHitlTool", "n8n-nodes-base.microsoftSharePoint", "n8n-nodes-base.microsoftSharePointTool", "n8n-nodes-base.microsoftSharePointTrigger", "n8n-nodes-base.microsoftToDo"]
  make: ["microsoft-email", "microsoft-excel", "microsoft-sharepoint", "microsoft-teams", "onedrive", "microsoft-to-do"]
  domaines: ["graph.microsoft.com", "login.microsoftonline.com", "outlook.office.com", "outlook.office365.com"]
offres_examinees: ["Microsoft 365 (services en ligne commerciaux)", "Microsoft 365 Copilot / Copilot Chat"]
dpa:
  disponible: true
  url: https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA
  modalite: "Microsoft Products and Services Data Protection Addendum (DPA), addendum des Product Terms, applicable aux abonnements souscrits sous ces conditions (dernière version : novembre 2026) ; CCT UE mises à disposition des clients cloud."
hebergement:
  regions: ["UE / AELE (EU Data Boundary)", "Autres géographies Microsoft selon le pays d'inscription du tenant"]
  residence_ue_possible: true
  details: "EU Data Boundary : Microsoft s'engage à stocker et traiter dans l'UE/AELE les Customer Data et les données personnelles pseudonymisées des services en ligne (Microsoft 365, Azure, Dynamics 365, Power Platform), sous réserve de transferts limités documentés. Pour Microsoft 365, sont concernés les tenants dont le pays d'inscription est dans l'UE/AELE ; les clients ayant acheté Multi-Geo n'en bénéficient pas. Copilot est un service EU Data Boundary pour les clients UE, mais les modèles Anthropic proposés comme sous-traitant dans Copilot sont actuellement exclus de l'EU Data Boundary."
transferts:
  dpf_certifie: true
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true
hds:
  certifie: true
  details: "Microsoft Corporation figure sur la liste ANS (consultée le 2026-12-05) : activités 1, 2, 3, 4 et 6, référentiel V2.0, certificateur Schellman. Selon Microsoft Learn, le certificat (émis en octobre 2025) couvre les « Core Online Services » de Microsoft 365 provisionnés depuis les géographies France et UE, Azure (régions EEE listées), Dynamics 365, Intune et Power BI ; il exclut les services en préversion. Un avenant contractuel HDS spécifique doit être conclu via le contact licences Microsoft avant d'héberger des données de santé. L'inclusion de Copilot dans le périmètre HDS n'a pas été vérifiée."
entrainement_sur_donnees_client:
  par_defaut: false
  details: "Microsoft 365 Copilot : les prompts, réponses et données accédées via Microsoft Graph ne servent pas à entraîner les LLM de fondation. Le feedback optionnel peut servir à améliorer Copilot (pas les modèles de fondation) ; il est pilotable par l'admin. Copilot ne fait pas l'objet de la surveillance des abus avec relecture humaine d'Azure OpenAI."
certifications: ["ISO/IEC 27001", "ISO/IEC 27018", "ISO/IEC 42001 (Copilot)", "HDS V2.0", "HIPAA (BAA)"]
sous_traitants_url: https://servicetrust.microsoft.com
conservation: "Fin d'abonnement payant : données conservées 90 jours dans un compte à fonctionnalités limitées, puis supprimées ; au plus tard 180 jours après l'expiration. Suppression active pendant l'abonnement : contenu client supprimé sous 30 jours maximum. Historique Copilot (prompts/réponses) stocké avec les autres contenus Microsoft 365, gérable via Microsoft Purview (stratégies de rétention)."
points_attention:
  - "L'EU Data Boundary ne s'applique qu'aux tenants dont le pays d'inscription est dans l'UE/AELE et sans Multi-Geo ; des transferts limités hors UE subsistent (documentés par Microsoft)."
  - "Les modèles Anthropic activables dans Copilot sont exclus de l'EU Data Boundary : leur activation par l'admin entraîne un traitement hors frontière UE."
  - "La recherche web de Copilot envoie des requêtes générées à Bing Search : régime distinct à vérifier."
  - "Le certificat HDS ne suffit pas : il faut signer les clauses contractuelles HDS spécifiques avec Microsoft, et seuls les services listés sont couverts."
  - "Les connecteurs n8n/Make passent par Microsoft Graph avec des permissions OAuth souvent larges (Mail.ReadWrite, Files.ReadWrite.All…) : l'outil d'automatisation accède alors aux données du tenant."
  - "Azure OpenAI / Microsoft Foundry (nœuds ou modules dédiés) relèvent d'Azure et non de Microsoft 365 : à évaluer séparément."
recommandations:
  - "Vérifier dans le centre d'administration que le pays du tenant est dans l'UE (périmètre EU Data Boundary) et éviter Multi-Geo si la résidence UE est requise."
  - "Laisser désactivés les modèles Anthropic dans Copilot si l'EU Data Boundary est une exigence ; encadrer la recherche web Copilot."
  - "Pour des données de santé, conclure l'avenant HDS avec Microsoft et n'utiliser que les services du périmètre certifié."
  - "Créer une inscription d'application (Entra ID) dédiée par automatisation, avec les permissions Graph minimales ; préférer les permissions déléguées aux permissions applicatives globales."
  - "Définir des stratégies de rétention Purview pour les interactions Copilot et les fichiers alimentés par des workflows."
sources:
  - titre: "Microsoft Learn – What is the EU Data Boundary?"
    url: https://learn.microsoft.com/en-us/privacy/eudb/eu-data-boundary-learn
  - titre: "Microsoft Learn – Data, Privacy, and Security for Microsoft Copilot"
    url: https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy
  - titre: "Microsoft Learn – Health Data Hosting (HDS) France"
    url: https://learn.microsoft.com/en-us/compliance/regulatory/offering-hds-france
  - titre: "Microsoft – Products and Services Data Protection Addendum (DPA)"
    url: https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA
  - titre: "Microsoft Learn – Data retention, deletion, and destruction in Microsoft 365"
    url: https://learn.microsoft.com/en-us/compliance/assurance/assurance-data-retention-deletion-and-destruction-overview
  - titre: "ANS – Liste des hébergeurs certifiés HDS (MICROSOFT CORPORATION, V2.0)"
    url: https://esante.gouv.fr/offres-services/hds/liste-des-hebergeurs-certifies
  - titre: "Data Privacy Framework List (Microsoft Corporation : actif)"
    url: https://www.dataprivacyframework.gov/list
verifie_le: 2026-12-05
fiabilite: partiel
```

## Mistral AI (`mistral`)

```yaml
id: mistral
nom: Mistral AI
categorie: llm
editeur: "Mistral AI SAS (15 rue des Halles, 75001 Paris, RCS Paris 952 418 325)"
siege: France
url: https://mistral.ai
noeuds:
  n8n: ["@n8n/n8n-nodes-langchain.lmChatMistralCloud", "@n8n/n8n-nodes-langchain.embeddingsMistralCloud", "n8n-nodes-base.mistralAi", "n8n-nodes-base.mistralAiTool"]
  make: ["mistral-ai"]
  domaines: ["api.mistral.ai", "api.eu.mistral.ai", "api.us.mistral.ai"]
offres_examinees: ["API (La Plateforme, désormais documentée sous le nom « Studio »)", "Vibe (anciennement Le Chat) – Free, Pro, Team, Enterprise"]
dpa:
  disponible: true
  url: https://legal.mistral.ai/terms/data-processing-addendum
  modalite: "Intégré par référence au contrat (prévaut en cas de conflit) ; Mistral AI est sous-traitant, le client responsable de traitement."
hebergement:
  regions: ["UE / EEE (Azure Suède et Norvège, Google Cloud Pays-Bas et Belgique, Mistral Compute France, CoreWeave EEE)", "US (endpoint api.us.mistral.ai, Google Cloud US)"]
  residence_ue_possible: true
  details: "Trois endpoints API : api.eu.mistral.ai (inférence dans des centres de données UE/AELE), api.us.mistral.ai (US) et api.mistral.ai (global, sans engagement de localisation). Les endpoints régionaux sont facturés 1,1× et ne couvrent ni les Agents, ni le Batch, ni la Files API ; les métadonnées (compte, clés, facturation, analytics) peuvent être traitées hors région. Les transferts limités vers des sous-traitants listés dans le Trust Center restent possibles."
transferts:
  dpf_certifie: false
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true
hds:
  certifie: false
  details: "Mistral AI n'apparaît pas dans la liste des hébergeurs certifiés HDS de l'ANS (consultée le 2026-12-05). Le DPA indique « None » pour les catégories particulières de données."
entrainement_sur_donnees_client:
  par_defaut: variable
  details: "Vibe (ex-Le Chat) Free, Pro et Teams : entrées/sorties utilisées par défaut pour l'entraînement, opt-out possible (Admin > Manage > Vibe > Privacy ; un admin Teams peut désactiver pour toute l'organisation). Vibe Enterprise : exclu par défaut. Studio/API : gratuit = données pouvant servir à l'entraînement ; pay-as-you-go = « contrôle total » du client via le réglage Admin > Privacy > « Data usage for improving our services » (réglage distinct de celui de Vibe). Les modèles Labs et Public Preview ne sont pas couverts par l'opt-out ; le feedback (pouce) vaut autorisation."
certifications: ["SOC 2 Type II (conformité au référentiel déclarée)", "ISO/IEC 27001 / 27701 (conformité déclarée ; rapports sur demande via le Trust Center)"]
sous_traitants_url: https://trust.mistral.ai/subprocessors
conservation: "DPA : données conservées pendant la durée du contrat, rendues inaccessibles 30 jours après la fin. Zero Data Retention disponible sur demande (pay-as-you-go, appels stateless éligibles : chat completions, FIM, embeddings, modération, OCR, transcription…) ; non couverts : Agents, batch, Conversations, Libraries, /v1/files, Vibe."
points_attention:
  - "Éditeur français, donc pas de transfert hors UE par nature ; mais l'endpoint par défaut api.mistral.ai ne garantit pas la localisation de l'inférence, et certains sous-traitants sont hors UE (Google Cloud US, OVH US, fournisseurs mondiaux pour Vibe Code Web)."
  - "Le Chat a été renommé Vibe (article d'aide du 12/08/2026) ; l'URL chat.mistral.ai et les abonnements restent inchangés."
  - "Sur Vibe Free/Pro/Teams, l'entraînement est activé par défaut : risque si des collaborateurs y collent des données personnelles."
  - "Le DPA permet à Mistral d'entraîner ses modèles en tant que responsable de traitement sauf opt-out du client : vérifier le réglage côté API."
  - "Certifications formulées comme « conformité aux référentiels » SOC 2 Type II et ISO 27001/27701 : demander les rapports/certificats pour en vérifier le périmètre."
  - "Pas de certification HDS."
recommandations:
  - "Configurer l'URL de base sur https://api.eu.mistral.ai dans les credentials n8n/Make pour garantir l'inférence dans l'UE/AELE."
  - "Désactiver « Data usage for improving our services » dans Admin > Privacy pour l'API, et l'entraînement Vibe pour toute l'organisation (offre Teams) ou passer en Enterprise."
  - "Demander le Zero Data Retention pour les usages API contenant des données personnelles et n'utiliser que des endpoints éligibles."
  - "Éviter les modèles Labs / Public Preview pour des données personnelles (opt-out inapplicable)."
  - "Ne pas envoyer de données de santé (pas de HDS) ni d'autres catégories particulières."
sources:
  - titre: "Mistral AI – Data Processing Addendum"
    url: https://legal.mistral.ai/terms/data-processing-addendum
  - titre: "Mistral Docs – Regional inference (endpoints EU/US/global)"
    url: https://docs.mistral.ai/inference/regional-inference
  - titre: "Mistral Trust Center – Subprocessors"
    url: https://trust.mistral.ai/subprocessors
  - titre: "Mistral Help – Utilisez-vous mes données pour entraîner vos modèles ?"
    url: https://help.mistral.ai/en/articles/323757-do-you-use-my-user-data-to-train-your-artificial-intelligence-models
  - titre: "Mistral Help – Opt-out de l'entraînement"
    url: https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training
  - titre: "Mistral Docs – Privacy & data controls (Zero Data Retention)"
    url: https://docs.mistral.ai/admin/monitor-comply/privacy-data-controls
  - titre: "Mistral Help – Certifications SOC 2 / ISO 27001"
    url: https://help.mistral.ai/en/articles/323772-do-you-have-soc2-or-iso27001-certification
  - titre: "Mistral Help – Le Chat is now Vibe"
    url: https://help.mistral.ai/en/articles/682992-le-chat-is-now-vibe
  - titre: "ANS – Liste des hébergeurs certifiés HDS"
    url: https://esante.gouv.fr/offres-services/hds/liste-des-hebergeurs-certifies
verifie_le: 2026-12-05
fiabilite: partiel
```

## n8n (`n8n`)

```yaml
id: n8n
nom: n8n
categorie: automatisation
editeur: "n8n GmbH (Berlin, Allemagne) ; affiliés n8n US Inc. et n8n UK Ltd. (support)"
siege: Allemagne
url: https://n8n.io
noeuds:
  n8n: ["n8n-nodes-base.n8n", "n8n-nodes-base.n8nTrigger"]
  make: []
  domaines: ["app.n8n.cloud"]
offres_examinees: ["n8n Cloud (hébergé par n8n)", "n8n auto-hébergé (Community / Enterprise)"]
dpa:
  disponible: true
  url: https://n8n.io/legal/data-processing-agreement/
  modalite: "n8n Cloud : DPA intégré aux conditions de service standard (inclut les clauses contractuelles types) ; version pré-signée à contresigner via DocuSign. Auto-hébergé : pas de DPA nécessaire, n8n n'est ni responsable ni sous-traitant des données des workflows."
hebergement:
  regions: ["UE (Microsoft Azure, Allemagne – Francfort ; Suède listée parmi les lieux de traitement Azure)"]
  residence_ue_possible: true
  details: "n8n Cloud : la page tarifs indique que les données des offres hébergées sont stockées dans l'UE, sur des serveurs à Francfort (Allemagne) ; la page sécurité indique Microsoft Azure dans l'UE ; la liste des sous-traitants mentionne Azure 'EU (e.g., Germany, Sweden)'. Sauvegardes quotidiennes chiffrées répliquées dans une autre région du même pays. Auto-hébergé : la localisation dépend entièrement de l'infrastructure choisie par le client (n8n ne reçoit pas les données des workflows)."
transferts:
  dpf_certifie: false
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true
hds:
  certifie: false
  details: "n8n n'apparaît pas dans la liste des hébergeurs certifiés HDS de l'ANS (consultée le 2026-12-05). En auto-hébergé, c'est l'hébergeur de l'infrastructure (et non n8n) qui doit être certifié HDS si des données de santé sont traitées."
entrainement_sur_donnees_client:
  par_defaut: inconnu
  details: "Non documenté pour les données des workflows sur les pages consultées. Les fonctions IA de n8n Cloud (AI Assistant, etc.) font appel à des sous-traitants IA situés aux États-Unis (OpenAI, Anthropic, LangChain, Daytona, Modal Labs) ; les conditions 'AI Terms' de n8n n'ont pas été analysées."
certifications: ["SOC 2 (audit annuel indépendant, rapport réservé aux clients Enterprise)", "SOC 3 (rapport public)"]
sous_traitants_url: https://n8n.io/legal/sub-processors/
conservation: "n8n Cloud, exécutions (documentation et page tarifs n8n, consultées le 2026-12-05) : Starter 7 jours et 2 500 exécutions sauvegardées au maximum ; Pro 30 jours et 25 000 ; Enterprise rétention illimitée et 50 000. La suppression intervient à la première limite atteinte, en commençant par les exécutions les plus anciennes, et supprime l'enregistrement entier ; si la limite de taille de la base (100 Go par instance) est atteinte, n8n efface seulement les données d'exécution et garde l'enregistrement. Plan Business et essai : aucun chiffre publié (à demander à n8n). Ne pas confondre avec l'historique des versions de workflow (1, 5 et 365 jours et plus selon le plan), qui ne concerne pas les exécutions. Durée de conservation des sauvegardes après suppression : non trouvée. Journaux d'audit conservés au moins 12 mois. Auto-hébergé : à configurer par le client (EXECUTIONS_DATA_MAX_AGE / élagage des exécutions recommandé tous les quelques jours)."
points_attention:
  - "Distinguer les deux modes : en auto-hébergé, n8n GmbH n'est pas sous-traitant des données des workflows (c'est l'exploitant de l'instance qui porte la responsabilité, et son hébergeur qui est sous-traitant) ; sur n8n Cloud, n8n est sous-traitant."
  - "Hébergement UE (Azure Allemagne) pour n8n Cloud, mais plusieurs sous-traitants sont situés aux États-Unis (OpenAI, Anthropic, LangChain, Modal Labs, Daytona, n8n US Inc. pour le support) : transferts hors UE possibles, notamment via les fonctions IA et n8n Gateway."
  - "En auto-hébergé, la télémétrie est activée par défaut : elle envoie à n8n des données d'usage pseudonymisées (IP tronquée, domaines appelés par les nœuds HTTP Request, messages d'erreur pouvant contenir du texte issu du workflow)."
  - "Les données d'exécution (entrées/sorties de chaque nœud) contiennent souvent des données personnelles en clair et sont conservées par défaut : c'est une base de données à part entière à inclure dans le registre."
  - "n8n n'est pas certifié HDS : ne pas faire transiter de données de santé par n8n Cloud."
  - "Chaque nœud tiers (OpenAI, Google, Slack…) est un sous-traitant distinct à évaluer : n8n ne couvre pas la conformité des services appelés."
recommandations:
  - "Pour des données sensibles ou de santé, préférer l'auto-hébergement sur un hébergeur UE (certifié HDS si nécessaire) plutôt que n8n Cloud."
  - "Configurer l'élagage des exécutions (EXECUTIONS_DATA_MAX_AGE, EXECUTIONS_DATA_PRUNE) et désactiver la sauvegarde des exécutions réussies quand elle n'est pas utile."
  - "En auto-hébergé, désactiver la télémétrie : N8N_DIAGNOSTICS_ENABLED=false, N8N_VERSION_NOTIFICATIONS_ENABLED=false, N8N_TEMPLATES_ENABLED=false."
  - "Sur n8n Cloud, signer/archiver le DPA et s'abonner aux changements de la liste des sous-traitants."
  - "Éviter les fonctions IA intégrées de n8n Cloud (AI Assistant) sur des workflows contenant des données personnelles, ou vérifier leurs conditions (AI Terms)."
  - "Utiliser OAuth et la gestion des utilisateurs ; désactiver les nœuds Execute Command / SSH et les community nodes non nécessaires."
sources:
  - titre: "n8n – Security (hébergement Azure UE, SOC 2, chiffrement, rétention)"
    url: https://n8n.io/legal/security/
  - titre: "n8n – Sub-processors"
    url: https://n8n.io/legal/sub-processors/
  - titre: "n8n – Data Processing Agreement"
    url: https://n8n.io/legal/data-processing-agreement/
  - titre: "n8n – Pricing (stockage des données des offres hébergées à Francfort ; rétention et nombre maximal d'exécutions par plan)"
    url: https://n8n.io/pricing/
  - titre: "n8n Docs – Manage your data (n8n Cloud : rétention des exécutions par plan, suppression à la première limite atteinte)"
    url: https://docs.n8n.io/deploy/use-n8n-cloud/configure-cloud/manage-your-data
  - titre: "n8n Docs – Privacy (DPA, rôle en auto-hébergé, télémétrie)"
    url: https://docs.n8n.io/privacy-and-security/privacy.md
  - titre: "n8n Docs – Control telemetry"
    url: https://docs.n8n.io/deploy/host-n8n/configure-n8n/security/control-telemetry.md
  - titre: "Data Privacy Framework List (recherche « n8n » : aucun résultat)"
    url: https://www.dataprivacyframework.gov/list
  - titre: "ANS – Liste des hébergeurs certifiés HDS"
    url: https://esante.gouv.fr/offres-services/hds/liste-des-hebergeurs-certifies
verifie_le: 2026-12-05
fiabilite: partiel
```

## Notion (`notion`)

```yaml
id: notion
nom: Notion
categorie: bureautique
editeur: "Notion Labs, Inc."
siege: États-Unis
url: https://www.notion.com
noeuds:
  n8n: ["n8n-nodes-base.notion", "n8n-nodes-base.notionTool", "n8n-nodes-base.notionTrigger", "@n8n/mcp-registry.notion"]
  make: ["notion"]
  domaines: ["api.notion.com"]
offres_examinees: ["Free / Plus / Business", "Enterprise", "Notion AI"]
dpa:
  disponible: true
  url: https://www.notion.so/Data-Processing-Addendum-361b540101274b1fa7e16b90402b0d99
  modalite: "intégré par référence aux conditions (MSA) ; s'applique dès que Notion traite des données soumises au RGPD pour le client"
hebergement:
  regions: ["US (par défaut)", "UE – Francfort (eu-central-1), secours Irlande (eu-west-1)", "Corée", "Japon"]
  residence_ue_possible: true
  details: "Résidence des données réservée au plan Enterprise (sans surcoût). Couvre au repos : contenu des pages, fichiers, index de recherche, messages/fichiers générés par bots. Exclus : informations de compte et données d'usage, données traitées par les sous-traitants (dont LLM), Notion Calendar, Notion Mail, fonctions bêta, intégrations. Nouveaux workspaces : région par défaut réglable dans Paramètres d'organisation > Data & Compliance > Data Residency ; workspaces existants : migration via l'équipe compte, copies US supprimées 30 jours après."
transferts:
  dpf_certifie: true        # Notion Labs, Inc. : statut « Active – Re-certification under Review » (EU-US, Swiss-US, UK) au 2026-12-05
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true   # le DPA incorpore les CCT UE et UK (page « GDPR at Notion »)
hds:
  certifie: false
  details: "Absent de la liste HDS de l'ANS (consultée le 2026-12-05). Notion propose un BAA HIPAA en Enterprise, ce qui n'équivaut pas à HDS."
entrainement_sur_donnees_client:
  par_defaut: false
  details: "Notion indique ne pas entraîner de modèles sur les données clients et interdire contractuellement l'entraînement à ses fournisseurs IA. Rétention chez les fournisseurs LLM : 30 jours maximum en Free/Plus/Business ; rétention zéro pour la plupart des modèles en Enterprise (les modèles sans rétention zéro sont désactivés par défaut et doivent être activés par l'admin)."
certifications: ["SOC 2", "ISO/IEC 27001", "ISO/IEC 27701", "ISO/IEC 27018", "BSI C5", "ISMAP"]
sous_traitants_url: https://notion.notion.site/Notion-s-List-of-Subprocessors-268fa5bcfa0f46b6bc29436b21676734
conservation: "Workspace supprimé : contenu inaccessible immédiatement puis supprimé des serveurs après 30 jours (page GDPR at Notion)."
points_attention:
  - "Notion AI s'appuie sur de nombreux sous-traitants LLM dont la localisation est « Global » ou « USA » : Anthropic, OpenAI, Google, Baseten, Modal (Global) ; Cerebras, X.AI, Parallel (USA/UK). La résidence UE ne couvre pas ces traitements."
  - "Hors Enterprise, les prompts/réponses peuvent être conservés jusqu'à 30 jours chez le fournisseur LLM."
  - "Statut DPF « re-certification under review » : surveiller qu'il reste actif."
  - "Sans plan Enterprise, tout est hébergé aux US."
  - "Les agents IA de Notion peuvent naviguer sur le web (Browserbase, Exa) et exécuter du code (Vercel) : flux supplémentaires hors UE."
recommandations:
  - "Pour des données personnelles clients, viser Enterprise + résidence UE, ou désactiver Notion AI sur le workspace."
  - "Ne pas utiliser Notion comme base de données de contacts / CRM à partir d'automatisations sans l'inscrire au registre (finalité, durée)."
  - "S'inscrire aux notifications de sous-traitants (email à team@makenotion.com, objet « Subscribe to New Subprocessors ») : délai d'objection de 10 jours."
  - "Dans n8n/Make, utiliser un token d'intégration limité aux seules pages nécessaires."
  - "Ne pas stocker de données de santé (pas HDS)."
sources:
  - titre: "Notion – Data residency"
    url: https://www.notion.com/help/data-residency
  - titre: "Notion – Notion AI security & privacy practices"
    url: https://www.notion.com/help/notion-ai-security-practices
  - titre: "Notion – GDPR at Notion"
    url: https://notion.com/help/gdpr-at-notion
  - titre: "Notion – List of Subprocessors"
    url: https://notion.notion.site/Notion-s-List-of-Subprocessors-268fa5bcfa0f46b6bc29436b21676734
  - titre: "Notion – Security"
    url: https://www.notion.com/security
  - titre: "Data Privacy Framework List (recherche « Notion Labs »)"
    url: https://www.dataprivacyframework.gov/list
verifie_le: 2026-12-05
fiabilite: verifie
```

## OpenAI (`openai`)

```yaml
id: openai
nom: OpenAI
categorie: llm
editeur: "OpenAI OpCo, LLC (OpenAI Ireland Ltd. pour les clients établis dans l'EEE ou en Suisse)"
siege: États-Unis
url: https://openai.com
noeuds:
  n8n: ["@n8n/n8n-nodes-langchain.openAi", "@n8n/n8n-nodes-langchain.lmChatOpenAi", "@n8n/n8n-nodes-langchain.embeddingsOpenAi", "n8n-nodes-base.openAi"]
  make: ["openai-gpt-3"]
  domaines: ["api.openai.com", "eu.api.openai.com"]
offres_examinees: ["API Platform", "ChatGPT Business", "ChatGPT Enterprise / Edu"]
dpa:
  disponible: true
  url: https://openai.com/policies/data-processing-addendum/
  modalite: "DPA à conclure en ligne via le formulaire OpenAI (Ironclad) pour l'API, ChatGPT Business et ChatGPT Enterprise ; contractant OpenAI Ireland Ltd. pour les clients EEE/Suisse."
hebergement:
  regions: ["US (par défaut)", "UE – EEE + Suisse (data residency, projets API et espaces ChatGPT Enterprise/Edu éligibles)", "Autres régions : Royaume-Uni, Japon, Inde, Australie, Canada, Singapour, Corée du Sud, EAU"]
  residence_ue_possible: true
  details: "API : la résidence européenne se choisit à la création d'un projet (« Data and inference residency » = Europe), non modifiable ensuite ; appels via eu.api.openai.com ; éligibilité via l'équipe commerciale. Le contenu est stocké au repos et l'inférence traitée en Europe pour les endpoints éligibles ; /v1/files, /v1/vector_stores et les uploads de fichiers sont stockés mais pas traités dans la région ; les données système (compte, facturation, usage, schémas de structured outputs) peuvent être traitées hors région. ChatGPT Enterprise/Edu : stockage au repos en Europe pour les nouveaux espaces de travail, et inférence en région (US ou Europe) pour les clients éligibles depuis janvier 2026. Pas d'information vérifiée sur une résidence UE pour ChatGPT Business."
transferts:
  dpf_certifie: false
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true
hds:
  certifie: false
  details: "OpenAI n'apparaît pas dans la liste des hébergeurs certifiés HDS de l'ANS (consultée le 2026-12-05). Le DPA indique qu'aucune donnée sensible n'est censée être transmise."
entrainement_sur_donnees_client:
  par_defaut: false
  details: "API, ChatGPT Business, Enterprise et Edu : pas d'entraînement sur les données par défaut (opt-in explicite uniquement, ex. retour de feedback). Les offres grand public (ChatGPT Free/Plus/Pro) relèvent d'autres règles, non couvertes par cette fiche."
certifications: ["SOC 2 Type 2 (API, ChatGPT Business, Enterprise, Edu)"]
sous_traitants_url: https://platform.openai.com/subprocessors
conservation: "API : journaux de surveillance des abus conservés jusqu'à 30 jours (plus si obligation légale). Zero Data Retention (ZDR) et Modified Abuse Monitoring sur approbation d'OpenAI, endpoints éligibles uniquement (ZDR force store=false sur /v1/responses et /v1/chat/completions). L'état applicatif de la Responses API est conservé au moins 30 jours si store=true. Durées de conservation de ChatGPT Business/Enterprise : non vérifiées."
points_attention:
  - "OpenAI OpCo, LLC n'apparaît pas sur la liste DPF (recherche « OpenAI » sans résultat le 2026-12-05) : les transferts hors EEE reposent sur les clauses contractuelles types du DPA."
  - "Par défaut, les données API sont traitées aux États-Unis : la résidence UE n'est pas automatique, elle exige un projet créé en région Europe et l'éligibilité accordée par l'équipe commerciale."
  - "Plusieurs endpoints ne sont pas éligibles au ZDR (Assistants, Threads, Files, Vector stores, Batches, fine-tuning, evals, conversations…) : leurs données sont stockées jusqu'à suppression."
  - "Une clé API utilisée dans n8n/Make relève de l'organisation OpenAI du client : les réglages de résidence et de rétention se font côté OpenAI, pas dans l'outil d'automatisation."
  - "Pas de certification HDS : pas de données de santé françaises soumises à l'obligation HDS."
recommandations:
  - "Conclure le DPA OpenAI (formulaire en ligne) et l'archiver."
  - "Pour des données de résidents UE, créer un projet API en région Europe et appeler eu.api.openai.com (configurer l'URL de base dans le credential n8n/Make)."
  - "Demander le Zero Data Retention si les prompts contiennent des données personnelles, et n'utiliser que des endpoints éligibles (/v1/responses avec store=false, /v1/chat/completions)."
  - "Ne pas envoyer de données de santé ni d'autres catégories particulières ; pseudonymiser ou minimiser les données avant l'appel au modèle."
  - "Ne pas utiliser de compte ChatGPT personnel (Free/Plus) pour des données professionnelles ; réserver ces usages à ChatGPT Business/Enterprise."
  - "Ne pas cliquer sur les boutons de feedback avec des données personnelles : le feedback peut valoir opt-in à l'entraînement."
sources:
  - titre: "OpenAI – Enterprise privacy"
    url: https://openai.com/enterprise-privacy/
  - titre: "OpenAI – Data Processing Addendum"
    url: https://openai.com/policies/data-processing-addendum/
  - titre: "OpenAI API – Data controls in the OpenAI platform (rétention, ZDR)"
    url: https://developers.openai.com/api/docs/guides/your-data
  - titre: "OpenAI API – Data residency"
    url: https://developers.openai.com/api/docs/guides/data-residency
  - titre: "OpenAI – Introducing data residency in Europe (mise à jour janvier 2026)"
    url: https://openai.com/index/introducing-data-residency-in-europe/
  - titre: "Data Privacy Framework List (recherche « OpenAI » : aucun résultat)"
    url: https://www.dataprivacyframework.gov/list
  - titre: "ANS – Liste des hébergeurs certifiés HDS"
    url: https://esante.gouv.fr/offres-services/hds/liste-des-hebergeurs-certifies
verifie_le: 2026-12-05
fiabilite: partiel
```

## OVHcloud (`ovhcloud`)

```yaml
id: ovhcloud
nom: OVHcloud
categorie: autre   # hébergeur IaaS / PaaS (utile pour auto-héberger n8n, bases, LLM)
editeur: "OVH SAS (2 rue Kellermann, 59100 Roubaix)"
siege: France
url: https://www.ovhcloud.com
noeuds:
  n8n: []    # vérifié le 2026-12-05 : pas de nœud officiel (aucun nœud OVH dans n8n-nodes-base ni page docs.n8n.io) ; appels via le nœud HTTP Request vers eu.api.ovh.com
  make: []   # vérifié le 2026-12-05 : pas d'app officielle Make (recherche dans le catalogue via l'API Make ; make.com/en/integrations/ovh et /ovhcloud en 404) ; appels via le module HTTP vers eu.api.ovh.com
  domaines: ["eu.api.ovh.com"]
offres_examinees: ["Public Cloud", "Bare Metal / serveurs dédiés", "Hosted Private Cloud", "Offres SecNumCloud", "Bases de données managées"]
dpa:
  disponible: true
  url: https://contract.eu.ovhapis.com/1.0/pdf/OVH_Data_Protection_Agreement-fr.pdf
  modalite: "« Annexe Traitement de données à caractère personnel » (DPA), partie intégrante du contrat conclu avec OVH SAS ; version du 3 octobre 2025"
hebergement:
  regions: ["France (ex. Gravelines, Roubaix)", "autres pays UE (ex. Pologne, Allemagne)", "hors UE : Royaume-Uni, Canada, Asie-Pacifique (Singapour, Australie), Inde"]
  residence_ue_possible: true
  details: "Le client choisit la localisation du datacenter à la commande et OVHcloud s'interdit de la changer sans son accord (DPA § 6.1). Un accès à distance par OVHcloud ou ses sous-traitants reste possible pour la sécurité et la maintenance (§ 6.2). Sous-traitants intra-groupe : entités UE pour tous les services ; OVH Hébergement Inc (Canada) et OVH Limited (Royaume-Uni) pour tous les services sauf SecNumCloud et Trusted Cloud ; entités Asie-Pacifique et Inde seulement pour les datacenters APAC ou si le contrat le prévoit."
transferts:
  dpf_certifie: false       # sans objet : éditeur français ; transferts vers pays tiers encadrés par CCT
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true   # DPA § 6.5 et annexe : CCT 2021/914 module 3 (sous-traitant vers sous-traitant)
hds:
  certifie: true
  details: "« OVH GROUPE » : certificat HDS v2.0, activités 1 à 6 (liste ANS consultée le 2026-12-05). D'après le document de garanties HDS d'OVHcloud, les offres certifiées incluent serveurs dédiés, Public Cloud (instances, block, file, object, cold storage), Managed Private Cloud, conteneurs managés et bases de données managées. Pas d'accès aux données depuis un pays tiers, sauf Managed Private Cloud (Canada, pays adéquat). Certains sous-traitants de datacenter ont des liens hors EEE."
entrainement_sur_donnees_client:
  par_defaut: false
  details: "Hébergeur : le DPA prévoit un traitement uniquement sur instruction du client (art. 28 RGPD). Aucune réutilisation pour entraînement n'est prévue. Pour les services IA d'OVHcloud (endpoints LLM), vérifier les conditions particulières, non examinées ici."
certifications: ["HDS v2.0 (activités 1-6)", "SecNumCloud 3.2 : Hosted Private Cloud powered by VMware (jusqu'au 29/12/2026)", "SecNumCloud 3.2 : Bare Metal Pod (jusqu'au 24/03/2028)", "SecNumCloud 3.2 : SNC Cloud Platform (jusqu'au 31/07/2029)"]
sous_traitants_url: https://contract.eu.ovhapis.com/1.0/pdf/OVH_Sub_processors-fr.pdf
conservation: "En fin de service, OVHcloud supprime le Contenu dans les conditions prévues au contrat, de façon irréversible : le client doit sauvegarder et récupérer ses données avant (DPA § 10)."
points_attention:
  - "SecNumCloud ne concerne que certaines offres (Bare Metal Pod, SNC Cloud Platform, Hosted Private Cloud VMware) : un VPS ou une instance Public Cloud classique n'est PAS SecNumCloud."
  - "La qualification SecNumCloud de Hosted Private Cloud powered by VMware expire le 29/12/2026 selon le catalogue ANSSI du 03/12/2026 : vérifier son renouvellement."
  - "HDS : seuls les services listés dans le document de garanties sont couverts, et l'hébergement de données de santé suppose un contrat ou une souscription HDS adaptés (à vérifier avec OVHcloud)."
  - "En IaaS, la sécurité de l'OS, de n8n et des bases relève de vous : la certification de l'hébergeur ne couvre pas votre configuration."
  - "Choisir une région hors UE (Canada, US, APAC) expose aux règles de transfert du chapitre V du RGPD."
recommandations:
  - "Pour un n8n auto-hébergé, déployer dans un datacenter France ou UE et le noter dans le registre."
  - "Pour des données de santé, choisir un service présent dans le tableau des garanties HDS et signer les conditions HDS avant toute mise en production."
  - "Pour un besoin SecNumCloud (secteur public, OIV/OSE, données sensibles), retenir explicitement une offre qualifiée et vérifier sa date de validité dans le catalogue ANSSI."
  - "Chiffrer les sauvegardes et organiser leur export avant résiliation (suppression irréversible)."
sources:
  - titre: "OVHcloud – Annexe Traitement de données à caractère personnel (DPA), version du 3 octobre 2025"
    url: https://contract.eu.ovhapis.com/1.0/pdf/OVH_Data_Protection_Agreement-fr.pdf
  - titre: "OVHcloud – Sous-traitants ultérieurs (version du 16 octobre 2025)"
    url: https://contract.eu.ovhapis.com/1.0/pdf/OVH_Sub_processors-fr.pdf
  - titre: "OVHcloud – Contrats"
    url: https://www.ovhcloud.com/fr/terms-and-conditions/contracts/
  - titre: "OVHcloud – Garanties HDS"
    url: https://docs.ovhcloud.com/fr/guides/account-and-service-management/account-information/hds-garanties
  - titre: "ANS – Liste des hébergeurs certifiés HDS (OVH GROUPE)"
    url: https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies
  - titre: "ANSSI – Catalogue des produits et services qualifiés (03/12/2026), section 3.3 SecNumCloud"
    url: https://messervices.cyber.gouv.fr/visas/catalogue-produits-services-profils-de-protection-sites-certifies-qualifies-agrees-anssi.pdf
  - titre: "Make – catalogue des intégrations (pas d'app OVHcloud, vérifié le 2026-12-05)"
    url: https://www.make.com/en/integrations
  - titre: "n8n – liste des nœuds intégrés (pas de nœud OVHcloud, vérifié le 2026-12-05)"
    url: https://docs.n8n.io/integrations/builtin/app-nodes/
verifie_le: 2026-12-05
fiabilite: verifie
```

## Scaleway (`scaleway`)

```yaml
id: scaleway
nom: Scaleway
categorie: autre   # hébergeur IaaS / PaaS, API d'IA générative
editeur: "Scaleway SAS (8 rue de la Ville-l'Évêque, 75008 Paris)"
siege: France
url: https://www.scaleway.com
noeuds:
  n8n: []    # vérifié le 2026-12-05 : pas de nœud officiel (aucun nœud Scaleway dans n8n-nodes-base ni page docs.n8n.io) ; HTTP Request vers api.scaleway.com, ou nœud OpenAI avec URL de base api.scaleway.ai
  make: []   # vérifié le 2026-12-05 : pas d'app officielle Make (recherche dans le catalogue via l'API Make ; make.com/en/integrations/scaleway en 404) ; module HTTP vers api.scaleway.com / api.scaleway.ai
  domaines: ["api.scaleway.com", "api.scaleway.ai"]   # api.scaleway.ai = Generative APIs (compatibles OpenAI)
offres_examinees: ["Instances / Elastic Metal / Dedibox", "Object & Block Storage", "Kapsule (Kubernetes)", "Generative APIs"]
dpa:
  disponible: true
  url: https://www.scaleway.com/en/contracts/
  modalite: "DPA publié sur la page Contrats et intégré aux conditions contractuelles : il s'applique à tous les clients sans négociation"
hebergement:
  regions: ["Paris (fr-par)", "Amsterdam (nl-ams)", "Varsovie (pl-waw)", "Milan"]
  residence_ue_possible: true
  details: "Toutes les régions sont dans l'UE. Datacenters en colocation (liste revue en juillet 2025) : Opcore (France), Digital Realty et Iron Mountain (Pays-Bas), Equinix (Italie, Pays-Bas, Pologne), 3S et Atman (Pologne), atNorth (Suède). Plusieurs colocataires ont un siège US. Localisation précise des modèles Generative APIs : non vérifiée."
transferts:
  dpf_certifie: false       # sans objet : éditeur français
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: inconnu   # le DPA n'a pas été lu en détail
hds:
  certifie: true
  details: "« SCALEWAY » : certificat HDS v2.0, activités 1 à 5 (liste ANS consultée le 2026-12-05). Produits HDS : Instances CPU/GPU, Block et Object Storage, Dedibox, Elastic Metal, VPC, Kapsule, Load Balancer, uniquement dans les datacenters en France. Il faut souscrire un support Business ou Enterprise et signer un contrat HDS spécifique : héberger des données de santé hors de ce processus est interdit."
entrainement_sur_donnees_client:
  par_defaut: false
  details: "Hébergement : traitement sur instruction du client. Generative APIs : selon la documentation, les données ne servent ni à entraîner ni à améliorer les modèles et restent inaccessibles aux créateurs des modèles. Politique « Zero Data Retention » par défaut ; en Serverless, en cas d'erreur ou d'usage abusif, le contenu des requêtes peut être conservé jusqu'à deux semaines pour diagnostic."
certifications: ["HDS v2.0 (activités 1-5)", "SecNumCloud : en cours de qualification (« Scaleway SecNumCloud » IaaS/PaaS, non qualifié au catalogue ANSSI du 03/12/2026)"]
sous_traitants_url: https://www.scaleway.com/en/subprocessorlist/
conservation: "inconnu (le DPA n'a pas été lu en détail)"
points_attention:
  - "Scaleway n'est PAS qualifié SecNumCloud à ce jour : il figure seulement parmi les prestataires « en cours de qualification » sur cyber.gouv.fr."
  - "HDS limité à certains produits, en France, avec contrat HDS et support payant obligatoires."
  - "Par l'autorisation générale du DPA, Scaleway peut ajouter des sous-traitants : surveiller l'historique des changements."
  - "Generative APIs est une alternative UE aux API LLM US, mais ce n'est pas un hébergement HDS (non listé dans les produits HDS)."
recommandations:
  - "Pour un n8n ou une base auto-hébergés, choisir fr-par (ou une autre région UE) et l'indiquer au registre."
  - "Pour des données de santé, signer le contrat HDS et n'utiliser que les produits listés sur la page HDS."
  - "Pour des appels LLM depuis n8n (nœud OpenAI avec base URL personnalisée vers api.scaleway.ai), documenter le choix comme sous-traitant UE et vérifier les conditions particulières IA."
sources:
  - titre: "Scaleway – HDS"
    url: https://www.scaleway.com/en/security-and-compliance/hds/
  - titre: "Scaleway – List of sub-processors"
    url: https://www.scaleway.com/en/subprocessorlist/
  - titre: "Scaleway – Contracts (CGS, DPA, conditions particulières)"
    url: https://www.scaleway.com/en/contracts/
  - titre: "Scaleway – Product availability by region"
    url: https://www.scaleway.com/en/product-availability-by-region/
  - titre: "Scaleway – Generative APIs data privacy"
    url: https://www.scaleway.com/en/docs/generative-apis/security/data-privacy/
  - titre: "ANSSI – Prestataires SecNumCloud (en cours de qualification)"
    url: https://cyber.gouv.fr/offre-de-service/solutions-certifiees-et-qualifiees/services-de-securite-evalue/solutions-en-cours-de-qualification/prestataires-secnumcloud/
  - titre: "ANS – Liste des hébergeurs certifiés HDS (SCALEWAY)"
    url: https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies
  - titre: "Make – catalogue des intégrations (pas d'app Scaleway, vérifié le 2026-12-05)"
    url: https://www.make.com/en/integrations
  - titre: "n8n – liste des nœuds intégrés (pas de nœud Scaleway, vérifié le 2026-12-05)"
    url: https://docs.n8n.io/integrations/builtin/app-nodes/
verifie_le: 2026-12-05
fiabilite: partiel
```

## Slack (`slack`)

```yaml
id: slack
nom: Slack
categorie: autre   # messagerie collaborative
editeur: "Slack Technologies, LLC (groupe Salesforce) ; Slack Technologies Limited (Dublin) pour les workspaces hors États-Unis et Canada"
siege: États-Unis
url: https://slack.com
noeuds:
  n8n: ["n8n-nodes-base.slack", "n8n-nodes-base.slackTool", "n8n-nodes-base.slackTrigger", "n8n-nodes-base.slackHitlTool"]
  make: ["slack"]
  domaines: ["slack.com", "hooks.slack.com"]   # API Web sur https://slack.com/api/... ; webhooks entrants sur hooks.slack.com
offres_examinees: ["Free / Pro", "Business+", "Enterprise Grid", "Slack AI"]
dpa:
  disponible: true
  url: https://slack.com/terms-of-service/data-processing
  modalite: "formulaire à faire signer par une personne habilitée (complète le contrat client) ; la politique de confidentialité renvoie à ce DPA, qui contient les CCT"
hebergement:
  regions: ["US (par défaut)", "UE : Francfort (secours Paris), Paris (secours Francfort), Stockholm (secours Francfort)", "Zurich (secours Francfort)", "autres régions hors Europe"]
  residence_ue_possible: true
  details: "Résidence des données en Business+ et Enterprise, mise en place via l'équipe commerciale. Couvre au repos : messages, canvases, snippets, fichiers, index de recherche, contenus d'apps et de bots, données des apps hébergées sur l'infrastructure Slack. Exclus : profils des membres, appartenance aux workspaces et canaux, données de facturation et d'usage, analytics et logs, identifiants générés. Les données signalées peuvent être stockées aux US. Pour un client existant, seules les nouvelles données vont dans la région ; la migration de l'historique se demande au commercial."
transferts:
  dpf_certifie: true        # Slack Technologies, LLC est une « covered entity » de la certification Salesforce (EU-US, Swiss-US, UK : Active) au 2026-12-05
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true   # la politique de confidentialité cite les CCT de la Commission pour les transferts vers les US et d'autres pays
hds:
  certifie: false
  details: "Slack n'est certifié HDS pour aucune offre. Liste ANS (lettre S, consultée le 2026-12-05) : aucune entrée Slack ; Salesforce, Inc. y figure (« entity-wide », activités 1 à 5, v2.0 ; et « Own from Salesforce », activités 1, 2, 3, 4, 6). Le portail conformité Salesforce (certificat HDS mis à jour le 17/04/2026, période 10/03/2026 au 27/01/2027) liste les services couverts : Agentforce & Einstein, B2C Commerce (Hyperforce), Data 360, Marketing Cloud (plusieurs éditions), MuleSoft, Quip, Salesforce Services (Sales/Service Cloud, Platform, Industries, first party et Hyperforce), Tableau Cloud. Slack n'y figure pas, et la page conformité de Slack ne mentionne pas HDS (seulement HIPAA). Les données de santé françaises ne doivent donc pas être hébergées dans Slack, y compris en Enterprise Grid ou avec résidence UE."
entrainement_sur_donnees_client:
  par_defaut: true
  details: "IA générative : pas d'entraînement sur les données client sans opt-in. ML prédictif (suggestions d'emojis, de canaux, etc.) : les données client (messages, fichiers) alimentent les modèles globaux par défaut. Opt-out par email d'un Owner à feedback@slack.com, objet « Slack Global model opt-out request ». Slack AI utilise des LLM tiers hébergés chez AWS ou appelés par API, sans rétention ni entraînement selon Slack."
certifications: ["ISO/IEC 27001", "ISO/IEC 27017", "ISO/IEC 27018", "ISO/IEC 27701", "ISO/IEC 42001", "SOC 2 Type II", "SOC 3", "CSA STAR", "BSI C5", "FedRAMP Moderate (offres éligibles)"]
sous_traitants_url: https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/misc/salesforce-infrastructure-and-subprocessors.pdf
conservation: "Rétention paramétrable par le client (workspace, canal, messages et fichiers séparément selon le plan). Sans paramétrage, l'historique est conservé. Slack garde certaines « Other Information » après désactivation pour audit, conformité et litiges."
points_attention:
  - "Les modèles prédictifs globaux s'entraînent sur les messages par défaut : il faut un opt-out explicite par email."
  - "Pas de certification HDS (Slack est absent de la liste ANS et du périmètre du certificat HDS de Salesforce) : la conformité HIPAA affichée par Slack ne vaut pas HDS."
  - "Les automatisations qui postent dans Slack (alertes n8n/Make) copient souvent des données personnelles de clients (emails, commandes, tickets) dans un outil hébergé aux US sans résidence UE."
  - "Résidence UE : seulement en Business+ et plus, et les profils membres restent hors région."
  - "Rétention illimitée par défaut : les données des alertes restent indéfiniment."
  - "Le nœud slackHitlTool (validation humaine d'un agent IA) envoie dans Slack les paramètres des actions de l'agent : attention aux données incluses."
recommandations:
  - "Envoyer l'opt-out des modèles globaux (feedback@slack.com) et l'inscrire dans le registre."
  - "Configurer une rétention limitée (ex. 90 jours) sur les canaux qui reçoivent des alertes automatiques."
  - "Dans les messages automatiques, mettre un lien vers l'outil source (CRM, back-office) plutôt que la donnée personnelle elle-même."
  - "Faire signer le DPA (formulaire) et conserver l'exemplaire."
  - "Ne jamais poster de données de santé ou de pièces d'identité dans Slack."
sources:
  - titre: "Slack – Data residency for Slack"
    url: https://slack.com/help/articles/360035633934
  - titre: "Slack – Privacy principles (search, learning and AI)"
    url: https://slack.com/trust/data-management/privacy-principles
  - titre: "Slack – Data Processing Addendum"
    url: https://slack.com/terms-of-service/data-processing
  - titre: "Slack – Privacy policy"
    url: https://slack.com/trust/privacy/privacy-policy
  - titre: "Slack – Compliance certifications"
    url: https://slack.com/trust/compliance
  - titre: "Salesforce – HDS Representation of guarantees"
    url: https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/hds-representation-of-guarantees.pdf
  - titre: "Salesforce Compliance – HDS Certificate (FR), services couverts (Slack absent)"
    url: https://compliance.salesforce.com/en/documents/a005A00000lDhobQAC
  - titre: "ANS – Liste des hébergeurs certifiés HDS (lettre S : pas de Slack)"
    url: https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies
  - titre: "Data Privacy Framework List (Salesforce, covered entities)"
    url: https://www.dataprivacyframework.gov/list
verifie_le: 2026-12-05
fiabilite: partiel
```

## Stripe (`stripe`)

```yaml
id: stripe
nom: Stripe
categorie: paiement
editeur: "Stripe, LLC (US) ; en Europe : Stripe Technology Company Ltd (établissement principal RGPD), Stripe Payment Europe, Limited (contractant), Stripe Technology Europe Ltd (services de paiement régulés) – Irlande"
siege: États-Unis
url: https://stripe.com
noeuds:
  n8n: ["n8n-nodes-base.stripe", "n8n-nodes-base.stripeTool", "n8n-nodes-base.stripeTrigger", "@n8n/mcp-registry.stripe"]
  make: ["stripe"]
  domaines: ["api.stripe.com"]
offres_examinees: ["Payments / Checkout / Billing (compte Stripe standard)"]
dpa:
  disponible: true
  url: https://stripe.com/legal/dpa
  modalite: "intégré par référence au Stripe Services Agreement, pas de signature séparée (version du 28 septembre 2026) ; transferts régis par le Data Transfer Addendum (https://stripe.com/legal/dta)"
hebergement:
  regions: ["US (AWS, Microsoft Azure, Snowflake)", "Inde (localisation imposée par la réglementation indienne)"]
  residence_ue_possible: false
  details: "La liste des prestataires (27 septembre 2026) indique AWS, Azure et Snowflake aux États-Unis pour les données des clients professionnels et des clients finaux. Aucune option de résidence UE n'a été trouvée dans les documents consultés. Le centre de confidentialité précise que les données d'authentification sont stockées globalement."
transferts:
  dpf_certifie: true        # Stripe, LLC : EU-US, Swiss-US, UK Extension « Active » le 2026-12-05 ; le DTA donne priorité au DPF sur les CCT
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true   # CCT EEE modules 1, 2 et 3 + addendum UK (DPA / DTA)
hds:
  certifie: false
  details: "Absent de la liste HDS de l'ANS (consultée le 2026-12-05). Sans objet pour un PSP, mais ne pas faire transiter de données de santé dans les metadata ou descriptions de paiement."
entrainement_sur_donnees_client:
  par_defaut: true
  details: "En tant que responsable de traitement, Stripe entraîne des modèles sur les données de paiement : Radar (fraude), Issuing, modèles de risque, Smart Retries, Adaptive Acceptance, prédiction SEPA, Stripe Identity (avec consentement), et utilise ces données pour identifier des utilisateurs éligibles à d'autres services (ex. Capital), « lorsque la loi le permet »."
certifications: ["PCI DSS Service Provider Level 1", "SOC 1", "SOC 2 Type II", "SOC 3", "APEC CBPR", "APEC PRP"]
sous_traitants_url: https://stripe.com/legal/service-providers
conservation: "Données des utilisateurs professionnels conservées en général 5 ans ou plus après la fin de la relation ou la dernière transaction (obligations LCB-FT/KYC) ; enregistrements d'appels support : 5 ans ; données biométriques : 1 an maximum ou jusqu'au retrait du consentement."
points_attention:
  - "Double casquette : Stripe est sous-traitant pour traiter vos paiements, mais responsable de traitement (parfois conjoint entre entités Stripe) pour la fraude, le KYC/LCB-FT, la conformité, la facturation et l'amélioration de ses produits."
  - "Vous ne pouvez pas obtenir la suppression immédiate des données de transaction : les obligations légales de Stripe priment."
  - "Les metadata, descriptions et champs libres envoyés depuis n8n/Make sont stockés par Stripe aux US : n'y mettez pas de données inutiles ou sensibles."
  - "Le Trigger n8n/Make reçoit des webhooks contenant email, adresse et parfois des éléments de carte (4 derniers chiffres) : les journaux d'exécution deviennent une copie de ces données."
  - "Le statut DPF de Stripe, LLC conditionne le schéma de transfert : en cas de chute du DPF, les CCT prennent le relais (le DTA le prévoit)."
recommandations:
  - "Dans la politique de confidentialité, présenter Stripe à la fois comme prestataire de paiement et comme responsable de traitement indépendant pour la fraude et la conformité, avec un lien vers https://stripe.com/privacy."
  - "Ne jamais faire transiter de numéro de carte complet par n8n/Make : utiliser Checkout, Elements ou Payment Links."
  - "Limiter les metadata Stripe à des identifiants techniques (ex. ID client interne) plutôt qu'à des données nominatives."
  - "Vérifier la signature des webhooks (Stripe-Signature) dans le workflow et purger l'historique d'exécution."
  - "Utiliser des clés API restreintes (restricted keys) dans les credentials n8n/Make."
sources:
  - titre: "Stripe – Data Processing Agreement"
    url: https://stripe.com/legal/dpa
  - titre: "Stripe – Privacy Center"
    url: https://stripe.com/legal/privacy-center
  - titre: "Stripe – Service providers, sub-processors and affiliates"
    url: https://stripe.com/legal/service-providers
  - titre: "Stripe – Data Transfer Addendum"
    url: https://stripe.com/legal/dta
  - titre: "Stripe – Sécurité chez Stripe (certifications)"
    url: https://docs.stripe.com/security
  - titre: "Data Privacy Framework List (recherche « Stripe »)"
    url: https://www.dataprivacyframework.gov/list
verifie_le: 2026-12-05
fiabilite: verifie
```

## Supabase (`supabase`)

```yaml
id: supabase
nom: Supabase
categorie: base-de-donnees
editeur: "Supabase, Inc."
siege: États-Unis
url: https://supabase.com
noeuds:
  n8n: ["n8n-nodes-base.supabase", "n8n-nodes-base.supabaseTool", "@n8n/n8n-nodes-langchain.vectorStoreSupabase", "@n8n/mcp-registry.supabase"]
  make: ["supabase"]
  domaines: ["supabase.co", "api.supabase.com"]   # chaque projet expose <ref>.supabase.co ; api.supabase.com = Management API
offres_examinees: ["Supabase Cloud (Free / Pro / Team / Enterprise)", "Supabase AI Assistant (dashboard)"]
dpa:
  disponible: true
  url: https://supabase.com/legal/dpa
  modalite: "fait partie des conditions d'utilisation : l'acceptation des conditions vaut signature des CCT (§ 12.2) ; pas de date de version affichée sur la page"
hebergement:
  regions: ["UE : Francfort (eu-central-1), Irlande (eu-west-1), Paris (eu-west-3), Stockholm (eu-north-1)", "Hors UE en Europe : Londres (eu-west-2), Zurich (eu-central-2)", "Amériques, Asie, Océanie"]
  residence_ue_possible: true
  details: "Région choisie à la création du projet (infrastructure AWS) et non modifiable ensuite : il faut migrer vers un nouveau projet. Le choix générique « Europe » peut déployer à Londres ou Zurich (hors UE) : choisir une région UE précise. La base est dans la région, mais le support, la supervision, l'analytics et l'assistant IA passent par des sous-traitants US (liste du 12 octobre 2026)."
transferts:
  dpf_certifie: false       # aucune entrée « Supabase » dans la liste DPF le 2026-12-05 ; le DPA ne mentionne pas le DPF
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true   # CCT UE 2021/914 modules 2 ou 3, addenda UK, suisse et turc
hds:
  certifie: false
  details: "Absent de la liste HDS de l'ANS (consultée le 2026-12-05). Supabase propose un BAA HIPAA (Team/Enterprise), ce qui ne vaut pas certification HDS : inutilisable pour héberger des données de santé de patients français."
entrainement_sur_donnees_client:
  par_defaut: false
  details: "Conditions d'utilisation, § 8(b) : Supabase n'utilise pas et ne permet à aucun tiers d'utiliser les Customer Data, les entrées IA (AI Input) ni les sorties IA (AI Output) pour entraîner, affiner ou améliorer un modèle d'IA, sauf consentement écrit préalable du client. Les outils IA (assistant du dashboard) reposent sur des LLM tiers (§ 9(b)) ; OpenAI figure parmi les sous-traitants. Nuance de la politique de confidentialité : Supabase collecte les requêtes et réponses de son outil IA et les utilise pour évaluer les performances du chatbot et améliorer le service ; il n'accède pas au contenu des bases sans consentement. Selon un billet officiel, seul le schéma est envoyé par défaut à l'assistant ; un partage plus large (données, logs) suppose un consentement dans l'organisation."
certifications: ["SOC 2 Type 2", "ISO/IEC 27001", "HIPAA (BAA disponible)"]
sous_traitants_url: https://supabase.com/legal/customer-resources/subprocessor-list
conservation: "Après un événement de suppression : données supprimées sous 30 jours, y compris chez les sous-traitants ; sauvegardes et journaux système conservés jusqu'à 365 jours (DPA § 11.2). Export en libre-service uniquement tant que le compte est actif."
points_attention:
  - "Pas de DPF : transferts US sur CCT seules, AIT à documenter."
  - "Région non modifiable après création : une erreur (ex. « Europe » générique déployée à Londres) oblige à migrer."
  - "Sous-traitants US qui peuvent voir des données : support (HubSpot, Slack, Notion, Front), supervision (Sentry, Braintrust), OpenAI pour l'IA."
  - "Les clés service_role contournent la RLS : dans n8n/Make, une fuite de credentials expose toute la base."
  - "Pas d'entraînement de modèles sur les données client sans accord écrit (conditions § 8(b)), mais les prompts et réponses de l'assistant IA sont conservés et servent à améliorer le chatbot (politique de confidentialité)."
  - "Le nœud Vector Store Supabase stocke des embeddings issus de documents : ce sont aussi des données personnelles s'ils en dérivent."
recommandations:
  - "Créer le projet dans une région UE explicite (eu-west-3 Paris ou eu-central-1 Francfort)."
  - "Activer la RLS sur toutes les tables exposées et utiliser des rôles restreints plutôt que service_role dans les automatisations."
  - "Ne pas coller de données réelles dans l'assistant IA du dashboard ; vérifier son paramètre de partage dans l'organisation."
  - "Documenter l'AIT (transfert US vers Supabase Inc. et ses sous-traitants) et s'abonner aux mises à jour de la liste des sous-traitants."
  - "Pour des données de santé, choisir un hébergeur HDS (voir ovhcloud, scaleway, clever-cloud) et auto-héberger Supabase si besoin."
sources:
  - titre: "Supabase – Data Processing Addendum"
    url: https://supabase.com/legal/dpa
  - titre: "Supabase – Available regions"
    url: https://supabase.com/docs/guides/platform/regions
  - titre: "Supabase – Security"
    url: https://supabase.com/security
  - titre: "Supabase – Subprocessor List (PDF, 12 octobre 2026)"
    url: https://supabase.com/legal/subprocessor-list/October-12-2026.pdf
  - titre: "Supabase – AI Assistant v2 (blog)"
    url: https://supabase.com/blog/supabase-ai-assistant-v2
  - titre: "Supabase – Terms of Service (§ 8(b) : pas d'entraînement sur les Customer Data sans consentement écrit ; § 9(b) : LLM tiers)"
    url: https://supabase.com/terms
  - titre: "Supabase – Privacy Policy (entrées et sorties de l'outil IA)"
    url: https://supabase.com/privacy
  - titre: "ANS – Liste des hébergeurs certifiés HDS"
    url: https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies
verifie_le: 2026-12-05
fiabilite: partiel
```

## Typeform (`typeform`)

```yaml
id: typeform
nom: Typeform
categorie: autre   # formulaires / enquêtes
editeur: "Typeform SL"
siege: Espagne (Barcelone)
url: https://www.typeform.com
noeuds:
  n8n: ["n8n-nodes-base.typeformTrigger"]
  make: ["typeform"]
  domaines: ["api.typeform.com"]
offres_examinees: ["Plans self-service", "Enterprise / Growth Custom (hébergement UE)", "Fonctions IA"]
dpa:
  disponible: true
  url: https://www.typeform.com/legal/enterprise-dpa
  modalite: "DPA Enterprise = annexe 10.1 du MEA, signé avec le contrat (mis à jour le 17 juillet 2026). Pour les plans self-service, le centre d'aide indique qu'aucun DPA séparé n'est à signer : les obligations RGPD figurent à la section 4 de la Privacy Policy. Un DPA sur mesure n'est possible qu'en Enterprise ou Growth Custom."
hebergement:
  regions: ["US – Virginie (par défaut)", "UE (option « EU data hosting »)"]
  residence_ue_possible: true
  details: "Hébergement AWS. Serveurs principaux en Virginie (US). L'hébergement UE n'existe qu'en Enterprise et Growth Custom. Plusieurs sous-traitants optionnels traitent les réponses aux US : OpenAI Ireland (IA, serveurs US), Google Cloud (IA de Research Flow), Alloy (intégrations), FullContact et ScaleStack (enrichissement), Mux (vidéo), LiveKit."
transferts:
  dpf_certifie: false       # aucune entrée « Typeform » dans la liste DPF le 2026-12-05 (éditeur européen) ; transferts vers sous-traitants US sous CCT
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true
hds:
  certifie: false
  details: "Absent de la liste HDS de l'ANS (consultée le 2026-12-05). Typeform indique être audité HIPAA, ce qui ne vaut pas HDS."
entrainement_sur_donnees_client:
  par_defaut: inconnu
  details: "Fournisseurs tiers : la FAQ IA (consultée le 2026-12-05) indique que Typeform n'utilise pas les Customer Data ni les Respondent Data pour entraîner les modèles généralistes des fournisseurs IA tiers ; Typeform peut traiter des données pour surveiller les hallucinations, et ces données ne sont pas partagées avec des tiers pour entraîner ou améliorer leurs modèles. Une version antérieure de la même FAQ (ancienne URL typeform.com/help/a/, connue par extrait de moteur de recherche) était plus large : aucune donnée client n'était utilisée pour entraîner « any model regardless of the model powering the feature ». La formulation actuelle ne vise plus que les modèles généralistes des fournisseurs tiers : ce resserrement est un signal à noter. Smart Insights : Typeform déclare travailler sur une copie privée du modèle, sans entraînement sur les données collectées (affirmation de l'éditeur, connue par extrait). Modèles propres à Typeform : ni la FAQ, ni les AI Services Terms (fournisseurs : Anthropic via Amazon Bedrock, OpenAI, Google Gemini), ni la politique de confidentialité (version du 14 mars 2024) ne disent si Typeform entraîne ses propres modèles : d'où « inconnu ». Les fonctions IA (Typeform AI, FAQ with AI, Clarify with AI, Qualitative Insights, Research Flow) sont des « Optional Features ». Pour trancher : demander une confirmation écrite à gdpr@typeform.com ou la faire inscrire au DPA Enterprise."
certifications: ["SOC 2 Type II", "ISO/IEC 27001:2022", "ISO/IEC 27017:2015", "ISO/IEC 27018:2019", "ISO/IEC 42001", "HIPAA (audit)"]
sous_traitants_url: https://help.typeform.com/hc/en-us/articles/360029617191-What-other-companies-do-we-share-data-with
conservation: "DPA Enterprise : à l'échéance, le client choisit suppression ou restitution ; supprimer le compte entraîne la suppression des données personnelles (§ 8)."
points_attention:
  - "Éditeur européen, mais par défaut les réponses sont hébergées aux US (Virginie) : l'hébergement UE est réservé aux offres Enterprise et Growth Custom."
  - "Les fonctions optionnelles (IA, enrichissement de réponses, vidéo, SMS, intégrations natives) ajoutent des transferts US sous CCT."
  - "L'enrichissement (FullContact, ScaleStack) complète l'email du répondant avec des données démographiques et professionnelles : c'est une collecte indirecte à justifier (base légale, information art. 14)."
  - "Les formulaires collectent souvent plus que nécessaire (champs libres) : risque de données sensibles non prévues."
  - "Fonctions IA optionnelles : les questions et contenus du compte (formulaires, réponses soumises à l'IA) peuvent être exposés à Anthropic (Bedrock), OpenAI ou Google ; pas d'entraînement des modèles tiers selon la FAQ, mais rien d'écrit sur les modèles propres de Typeform."
recommandations:
  - "Pour des formulaires grand public en France, viser l'hébergement UE ou réduire au minimum les données collectées."
  - "Désactiver l'enrichissement et les fonctions IA si elles ne sont pas indispensables."
  - "Ajouter la mention d'information RGPD (finalité, durée, droits, destinataires dont Typeform) directement dans le formulaire."
  - "Dans le webhook n8n/Make (typeformTrigger), ne transmettre que les champs utiles et supprimer les réponses dans Typeform une fois traitées."
  - "Ne pas créer de questionnaires de santé sur Typeform pour des patients français (pas HDS)."
sources:
  - titre: "Typeform – Enterprise Data Processing Agreement"
    url: https://www.typeform.com/legal/enterprise-dpa
  - titre: "Typeform – Do I have to sign a Data Processing Agreement (DPA)?"
    url: https://help.typeform.com/hc/en-us/articles/360060666952
  - titre: "Typeform – What happens to my data?"
    url: https://help.typeform.com/hc/en-us/articles/360029581691
  - titre: "Typeform – What other companies do we share data with? (sous-traitants)"
    url: https://help.typeform.com/hc/en-us/articles/360029617191-What-other-companies-do-we-share-data-with
  - titre: "Typeform – Security at Typeform"
    url: https://help.typeform.com/hc/en-us/articles/360029259552-Security-at-Typeform
  - titre: "Typeform – AI with Typeform FAQ"
    url: https://help.typeform.com/hc/en-us/articles/33777155298708-AI-with-Typeform-FAQ
  - titre: "Typeform – AI with Typeform FAQ, ancienne URL (version antérieure : « any model », connue par extrait de recherche)"
    url: https://typeform.com/help/a/ai-with-typeform-faq-33777155298708
  - titre: "Typeform – Smart Insights (copie privée du modèle, pas d'entraînement ; connue par extrait de recherche)"
    url: https://help.typeform.com/hc/en-us/articles/23542072977172
  - titre: "Typeform – AI Services (conditions des fonctions IA optionnelles, fournisseurs)"
    url: https://www.typeform.com/legal/ai-services
  - titre: "Typeform – Privacy Policy (mise à jour le 14 mars 2024)"
    url: https://www.typeform.com/legal/privacy-policy
  - titre: "ANS – Liste des hébergeurs certifiés HDS"
    url: https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies
verifie_le: 2026-12-05
fiabilite: partiel
```

## Zapier (`zapier`)

```yaml
id: zapier
nom: Zapier
categorie: automatisation
editeur: "Zapier, Inc. (San Francisco, États-Unis)"
siege: États-Unis
url: https://zapier.com
noeuds:
  n8n: []
  make: []
  domaines: ["hooks.zapier.com"]
offres_examinees: ["Zapier (toutes offres, dont Team / Enterprise)", "Fonctions IA de Zapier"]
dpa:
  disponible: true
  url: https://zapier.com/legal/data-processing-addendum
  modalite: "Intégré par référence aux conditions d'utilisation (pas de signature nécessaire) ; copie signée possible via le portail dpa.zapier.app. Zapier ne signe pas les DPA proposés par ses clients."
hebergement:
  regions: ["US (AWS)"]
  residence_ue_possible: false
  details: "Zapier héberge les données (y compris les données personnelles des clients) sur des serveurs AWS aux États-Unis et indique ne pas proposer de stockage limité à l'UE. Les sous-traitants (AWS, Google, Vercel, Heroku, Redis, Databricks…) sont majoritairement situés aux États-Unis."
transferts:
  dpf_certifie: true
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true
hds:
  certifie: false
  details: "Zapier n'apparaît pas dans la liste des hébergeurs certifiés HDS de l'ANS (consultée le 2026-12-05). Le DPA interdit en outre le traitement de « Sensitive Information » (dont les données de santé)."
entrainement_sur_donnees_client:
  par_defaut: variable
  details: "Offres Enterprise : exclues automatiquement de l'utilisation des contenus pour l'entraînement. Autres offres : opt-out possible à tout moment via un formulaire (la formulation implique une utilisation tant que le client ne s'est pas désinscrit). Les sous-traitants IA de Zapier n'ont pas le droit d'entraîner leurs modèles sur les contenus clients ; Zero Data Retention activé chez OpenAI pour les fonctions IA de Zapier. Avec votre propre clé OpenAI, ce sont vos conditions OpenAI qui s'appliquent."
certifications: ["SOC 2 Type II", "SOC 3"]
sous_traitants_url: https://zapier.com/legal/subprocessors
conservation: "Politique standard : un compte conserve entre 29 et 69 jours de contenu et d'historique des Zaps ; les clients Company/Enterprise peuvent fixer une durée personnalisée de 7 à 30 jours."
points_attention:
  - "Aucune résidence des données dans l'UE : tout passe par les États-Unis. Transferts encadrés par la certification DPF de Zapier, Inc. (EU-U.S., Swiss-U.S., UK Extension, statut actif au 2026-12-05) et par les CCT du DPA."
  - "Le DPA déclare le service non conçu pour les données sensibles et interdit d'y faire transiter des catégories particulières (santé, biométrie, opinions, orientation sexuelle, condamnations…)."
  - "Sur les offres non Enterprise, les contenus peuvent servir à l'entraînement des modèles de Zapier tant que l'opt-out n'a pas été exercé."
  - "L'historique des Zaps (données d'entrée/sortie de chaque étape) est conservé jusqu'à 69 jours par défaut."
  - "Liste des sous-traitants mise à jour le 25/11/2026 (effective le 09/12/2026) : nombreux fournisseurs IA (OpenAI, Anthropic, Meta, Microsoft, Fireworks AI, Baseten…)."
recommandations:
  - "Exercer l'opt-out d'entraînement IA (formulaire Zapier) si vous n'êtes pas en offre Enterprise, et le documenter."
  - "Réduire la durée de rétention de l'historique des Zaps (7 à 30 jours) si l'offre le permet."
  - "Ne jamais faire transiter de données de santé ou d'autres catégories particulières (art. 9 RGPD) par Zapier."
  - "Mentionner le transfert vers les États-Unis (base DPF) dans l'information des personnes et le registre des traitements."
  - "Préférer un outil d'automatisation hébergé dans l'UE ou auto-hébergé si la résidence UE est une exigence contractuelle."
sources:
  - titre: "Zapier – Data Privacy Overview (hébergement AWS US, pas de résidence UE, DPF, rétention)"
    url: https://zapier.com/legal/data-privacy
  - titre: "Zapier – Data Processing Addendum"
    url: https://zapier.com/legal/data-processing-addendum
  - titre: "Zapier – Subprocessors"
    url: https://zapier.com/legal/subprocessors
  - titre: "Zapier – AI Automation Platform information (entraînement, opt-out)"
    url: https://zapier.com/legal/automation-platform-information
  - titre: "Data Privacy Framework List (Zapier, Inc. : actif)"
    url: https://www.dataprivacyframework.gov/list
  - titre: "ANS – Liste des hébergeurs certifiés HDS"
    url: https://esante.gouv.fr/offres-services/hds/liste-des-hebergeurs-certifies
verifie_le: 2026-12-05
fiabilite: verifie
```


# Vérifier soi-même un fournisseur : les listes officielles

Les fiches `vendors/*.yaml` sont datées (`verifie_le`). Avant une décision ou un audit, revérifiez les points qui changent souvent : statut DPF, certification HDS, qualification SecNumCloud. Ce document explique où et comment, d'après l'état des sites au **5 décembre 2026**.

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
