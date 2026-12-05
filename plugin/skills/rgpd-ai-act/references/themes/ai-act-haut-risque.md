---
titre: AI Act – Systèmes d'IA à haut risque (art. 6, annexe III, obligations)
slug: ai-act-haut-risque
domaine: ai-act
mis_a_jour: 2026-12-05
articles: ["AI Act art. 3.52", "AI Act art. 6", "AI Act annexe III", "AI Act annexe VIII section B", "AI Act cons. 53", "AI Act cons. 56", "AI Act cons. 57", "AI Act art. 8-17", "AI Act art. 26", "AI Act art. 27", "AI Act art. 43", "AI Act art. 49", "AI Act art. 72-73", "AI Act art. 86", "AI Act art. 111.2", "AI Act art. 113 c)", "Règl. (UE) 2026/1744 art. 1er points 8-13, 26, 39-40", "RGPD art. 4.4", "RGPD art. 22"]
sources:
  - titre: "AI Act consolidé au 27.7.2026"
    url: https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02024R1689-20260727
  - titre: "Commission – Projet de lignes directrices sur la classification des systèmes à haut risque (19.5.2026)"
    url: https://digital-strategy.ec.europa.eu/en/library/draft-guidelines-high-risk
  - titre: "AI Act Service Desk – Lignes directrices haut risque (statut, explorateur)"
    url: https://ai-act-service-desk.ec.europa.eu/en/guidelines-classification-high-risk-ai-systems
  - titre: "AI Act Service Desk – Annexe III point 3 (éducation), exemples du projet"
    url: https://ai-act-service-desk.ec.europa.eu/en/education-and-vocational-training
  - titre: "AI Act Service Desk – Annexe III point 4 (emploi), exemples du projet"
    url: https://ai-act-service-desk.ec.europa.eu/en/employment-0
  - titre: "Règlement (UE) 2026/1744 (omnibus IA)"
    url: https://eur-lex.europa.eu/eli/reg/2026/1744/oj/fra
---

# AI Act – Systèmes d'IA à haut risque

## L'essentiel

- Deux voies : **art. 6.1** (IA composant de sécurité d'un produit de l'annexe I soumis à évaluation par un tiers – jouets, machines, dispositifs médicaux…) et **art. 6.2** (cas d'usage listés à l'**annexe III**). Pour nos publics, c'est **l'annexe III** qui compte.
- Domaines annexe III les plus fréquents en automatisation : **emploi/RH** (tri de CV, classement, évaluation, attribution de tâches, suivi des performances), **éducation/formation** (admission, **évaluation des acquis / notation**, orientation de niveau, surveillance d'examens), **services essentiels** (**solvabilité/score de crédit** de particuliers, tarification assurance vie/santé, prestations sociales, tri des appels d'urgence).
- **Dérogation art. 6.3** : un système annexe III n'est pas haut risque s'il n'a pas d'incidence significative sur la décision et remplit **une** des 4 conditions (tâche procédurale étroite, amélioration d'un travail humain déjà fait, détection d'écarts sans remplacer l'évaluation humaine, tâche préparatoire). **Jamais** si le système fait du **profilage** de personnes physiques. Le fournisseur **documente** et **enregistre** (enregistrement simplifié par l'omnibus).
- **Admission en formation (annexe III, 3 a)** : un score de candidature, un tri automatique des dossiers ou un chatbot qui écarte des candidats est très probablement à haut risque, y compris dans un **organisme de formation privé, un CFA ou une école privée** (le texte ne distingue pas public et privé). Un résumé neutre, une vérification de pièces ou une prise de rendez-vous relèvent plutôt de la dérogation 6.3 ou sont hors champ. En alternance, le CFA **admet** (3 a), l'entreprise **recrute** (4 a).
- **Date d'application : 2 décembre 2027** (annexe III) et **2 août 2028** (annexe I), suite à l'omnibus IA. Rien n'est supprimé : à préparer dès 2026.
- **Fournisseur** : système de gestion des risques, données, documentation technique, journaux, notice, contrôle humain, robustesse, QMS, évaluation de conformité (contrôle interne pour l'annexe III points 2 à 8), déclaration UE, marquage CE, enregistrement, surveillance post-commercialisation, incidents graves.
- **Déployeur** : usage conforme à la notice, **contrôle humain compétent**, données d'entrée pertinentes, **journaux ≥ 6 mois**, **information des salariés** et **des personnes concernées**, AIPD RGPD, et **FRIA** (art. 27) pour les organismes publics, entités privées fournissant un service public, et le crédit/l'assurance.

## Ce que disent les textes

`TEXTE` – **Art. 6.2** : les systèmes visés à l'**annexe III** sont à haut risque. **Art. 6.3** : par dérogation, un système annexe III n'est pas à haut risque s'il ne présente pas de risque important de préjudice, « y compris en n'ayant pas d'incidence significative sur le résultat de la prise de décision », lorsqu'**une** des conditions est remplie : a) tâche procédurale étroite ; b) amélioration du résultat d'une activité humaine préalablement réalisée ; c) détection de constantes ou d'écarts sans se substituer à l'évaluation humaine ni l'influencer sans examen humain approprié ; d) tâche préparatoire. **« Nonobstant le premier alinéa, un système d'IA visé à l'annexe III est toujours considéré comme étant à haut risque lorsqu'il effectue un profilage de personnes physiques. »**

`TEXTE` – **Art. 6.4** : le fournisseur qui estime son système non haut risque **documente son évaluation** avant la mise sur le marché, est soumis à l'**enregistrement** (art. 49.2) et fournit la documentation sur demande. L'omnibus a **allégé le contenu** de cet enregistrement (annexe VIII, section B, points 7 et 9 supprimés) sans le supprimer.

`TEXTE` – **Annexe III (extraits)** :
- **3. Éducation et formation professionnelle** : a) accès, admission, affectation ; b) **évaluer les acquis d'apprentissage**, y compris pour orienter le processus d'apprentissage ; c) évaluer le niveau d'enseignement approprié ; d) surveiller et détecter des comportements interdits lors d'examens – « à tous les niveaux ».
- **4. Emploi** : a) recrutement ou sélection, « en particulier pour publier des offres d'emploi ciblées, analyser et filtrer les candidatures et évaluer les candidats » ; b) décisions sur les conditions de travail, promotion, licenciement, **attribution de tâches** sur la base du comportement ou de traits personnels, **suivi et évaluation des performances**.
- **5. Services essentiels** : a) éligibilité aux prestations publiques ; b) **solvabilité / note de crédit** des personnes physiques (sauf détection de fraude) ; c) évaluation des risques et tarification **assurance vie et santé** ; d) tri des appels d'urgence.
- Autres : 1 biométrie, 2 infrastructures critiques, 6 répression, 7 migration, 8 justice et processus démocratiques.

`TEXTE` – **Obligations du fournisseur** : exigences art. 8 à 15 (gestion des risques art. 9 ; données et gouvernance art. 10 ; documentation technique art. 11 / annexe IV ; **enregistrement automatique des événements** art. 12 ; transparence et **notice d'utilisation** art. 13 ; **contrôle humain** art. 14 ; exactitude, robustesse, cybersécurité art. 15) ; obligations art. 16 (dont QMS art. 17, conservation documents art. 18, journaux art. 19, mesures correctives art. 20, coopération art. 21, évaluation de conformité art. 43, déclaration UE art. 47, marquage CE art. 48, enregistrement art. 49) ; surveillance après commercialisation (art. 72) ; signalement des incidents graves (art. 73).

`TEXTE` – **Allègements omnibus** : documentation technique **simplifiée** pour PME et petites entreprises à moyenne capitalisation via un formulaire de la Commission (art. 11.1) ; QMS **proportionné** à la taille (art. 17.2) et simplifiable pour les PME sans entreprises liées (art. 63.1) ; art. 10.5 remplacé par l'**art. 4 bis** (données sensibles pour corriger les biais).

`TEXTE` – **Obligations du déployeur (art. 26)** : mesures pour utiliser le système **conformément à la notice** ; **contrôle humain** confié à des personnes compétentes, formées, ayant l'autorité ; données d'entrée pertinentes et représentatives s'il les contrôle ; surveillance du fonctionnement, information du fournisseur et suspension en cas de risque ; **conservation des journaux au moins six mois** ; **information des représentants du personnel et des salariés** avant usage au travail (26.7) ; information des personnes physiques faisant l'objet de décisions (26.11) ; utilisation des informations du fournisseur pour l'**AIPD** RGPD (26.9).

`TEXTE` – **Art. 27 (FRIA)** : avant déploiement, analyse d'impact sur les droits fondamentaux par les **organismes de droit public**, les **entités privées fournissant des services publics**, et les déployeurs de systèmes annexe III **5 b) et c)** (crédit, assurance vie/santé). Contenu : processus, durée/fréquence, personnes concernées, risques, contrôle humain, mesures en cas de matérialisation. Notification à l'autorité de surveillance. Omnibus : possibilité de **renvoyer à l'AIPD** (27.4) et **questionnaire type** du Bureau de l'IA (27.5).

`TEXTE` – **Art. 86** : toute personne faisant l'objet d'une décision fondée sur la sortie d'un système annexe III produisant des effets juridiques ou l'affectant significativement peut obtenir du déployeur des **explications claires et pertinentes** sur le rôle du système.

`TEXTE` – **Art. 113 c)** : application au **2 décembre 2027** (annexe III) / **2 août 2028** (annexe I). **Art. 111.2** : systèmes mis sur le marché avant cette date concernés seulement en cas d'importante modification de conception (autorités publiques : 2 août 2030 au plus tard).

### Focus : admission en formation (annexe III, point 3 a)

`TEXTE` – **Annexe III, 3 a)** : sont à haut risque les « systèmes d'IA destinés à être utilisés pour déterminer l'accès, l'admission ou l'affectation de personnes physiques à des établissements d'enseignement et de formation professionnelle, à tous les niveaux ». Le libellé ne vise ni un statut (public ou privé) ni un mode de financement. À comparer avec le point 5 a), qui vise expressément les systèmes utilisés « par les autorités publiques ou en leur nom » : quand le texte veut limiter au secteur public, il le dit.

`TEXTE` – **Considérant 56** : sont visés les systèmes utilisés « pour déterminer l'accès ou l'admission, pour affecter des personnes à des établissements ou programmes d'enseignement et de formation professionnelle à tous les niveaux », car ils peuvent déterminer le parcours éducatif et professionnel d'une personne et sa capacité à assurer sa subsistance.

`TEXTE` – **Les trois autres cas du point 3**, à ne pas confondre avec 3 a) : 3 b) **évaluer les acquis d'apprentissage** (y compris pour orienter le processus d'apprentissage) ; 3 c) évaluer le **niveau d'enseignement approprié** qu'une personne recevra ou pourra atteindre ; 3 d) surveiller et détecter les comportements interdits pendant les **examens**.

`TEXTE` – **Point 4 a)** (emploi) : recrutement ou sélection, « en particulier pour publier des offres d'emploi ciblées, analyser et filtrer les candidatures et évaluer les candidats ». Le **considérant 57** justifie ce classement par l'incidence sur les perspectives de carrière et les moyens de subsistance.

`TEXTE` – **Art. 6.3, conditions de la dérogation** (une seule suffit, mais le système ne doit pas présenter de risque important, « y compris en n'ayant pas d'incidence significative sur le résultat de la prise de décision ») :
- a) **tâche procédurale étroite**. Le considérant 53 cite : transformer des données non structurées en données structurées, classer des documents entrants par catégories, détecter les doublons parmi un grand nombre de demandes ;
- b) **amélioration du résultat d'une activité humaine préalablement réalisée** (ex. du considérant 53 : améliorer la rédaction d'un document) ;
- c) **détection de constantes ou d'écarts** par rapport à des décisions antérieures, sans se substituer à l'évaluation humaine ni l'influencer sans examen humain approprié (ex. du considérant 53 : vérifier a posteriori la cohérence de la notation d'un enseignant) ;
- d) **tâche préparatoire** à une évaluation pertinente pour l'annexe III. Le considérant 53 cite l'indexation, la recherche, le traitement de texte et de la parole, le fait de relier des données à d'autres sources, la traduction de documents ; la probabilité que la sortie présente un risque pour l'évaluation postérieure doit être « très faible ».

`TEXTE` – **Clause de profilage (art. 6.3, dernier alinéa)** : « Nonobstant le premier alinéa, un système d'IA visé à l'annexe III est toujours considéré comme étant à haut risque lorsqu'il effectue un profilage de personnes physiques. » Le profilage est défini par renvoi au RGPD (AI Act art. 3.52 → RGPD art. 4.4) : tout traitement automatisé qui **évalue des aspects personnels** d'une personne (rendement, situation économique, santé, préférences, intérêts, fiabilité, comportement…). Un score de motivation, d'adéquation ou de « potentiel » d'un candidat est une évaluation d'aspects personnels.

`TEXTE` – **Art. 6.4** : le fournisseur qui conclut qu'un système de l'annexe III n'est pas à haut risque **documente son évaluation avant** la mise sur le marché ou la mise en service, et la fournit aux autorités sur demande. **Art. 49.2** : il s'enregistre et enregistre ce système dans la base de données de l'UE (art. 71), avec les informations de l'**annexe VIII, section B** : identité du fournisseur, dénomination du système, destination, **la ou les conditions de l'art. 6.3 invoquées**, statut (points 7 et 9 supprimés par l'omnibus).

`TEXTE` – **Date** : art. 6 (dont 6.3 et 6.4) et exigences haut risque applicables au **2 décembre 2027** pour l'annexe III (art. 113 c) i), tel que modifié par le règlement 2026/1744 ; voir fiche `ai-act-calendrier`). L'art. 49 relève du chapitre III, section 5, que l'art. 113 c) ne vise pas ; mais l'enregistrement de l'art. 49.2 suppose l'évaluation de l'art. 6.3. `INTERPRÉTATION` : en pratique, l'obligation d'enregistrement n'a d'objet qu'à partir du 2 décembre 2027 (lecture retenue par la fiche calendrier).

## Doctrine (CNIL, EDPB, CJUE)

`DOCTRINE` – **Projet de lignes directrices de la Commission (19 mai 2026)** – statut : **projet**, consultation close le 23 juillet 2026, adoption annoncée « d'ici fin 2026 » ; version finale **non publiée à notre connaissance au 2026-12-05** (l'échéance légale de l'art. 6.5 était le 2 février 2026). Vérification du 2026-12-05 : la page du Service Desk présente toujours le texte comme un projet soumis à consultation « avant son adoption formelle », et aucune annonce d'adoption n'a été trouvée sur le site de la Commission. Ces exemples ne sont donc **pas définitifs** et ne lient pas les juges. Exemples tirés du projet :
- **Éducation (3 a), admission et affectation** : *dans le champ* = systèmes d'admission automatisés qui examinent dossiers, relevés de notes et résultats de tests pour **déterminer l'éligibilité** ; affectation des élèves dans les écoles publiques ; outil d'une agence régionale pour l'emploi qui **apparie des candidats à des programmes d'apprentissage** ; évaluation automatisée de l'éligibilité à une bourse ; *hors champ* = plateforme qui recommande des formations à un élève pour sa propre décision ; **chatbot d'information sur les admissions** qui donne des indications générales sans influencer la décision ; *dérogation 6.3 possible* = aide au traitement des candidatures (**indexation, recherche, traduction, extraction de données**, 6.3 d), revue a posteriori des décisions d'admission (6.3 c), organisation des dossiers qui les **catégorise et signale les doublons** sans décider (6.3 a). Le projet précise que la dérogation est exclue pour les outils d'affectation parce que leur évaluation **constitue un profilage**, et qu'elle n'est possible pour l'admission que si le système ne fait pas de profilage. La fiche ne traite pas expressément des établissements privés.
- **Éducation (3 b)** : *dans le champ* = systèmes de notation/feedback proposant des notes qui **comptent dans l'évaluation finale**, assistants personnalisés dont les sorties servent aux notes de fin de période ; *hors champ* = applis d'apprentissage autonome, outils de prononciation utilisés par l'apprenant seul ; *dérogation 6.3 possible* = contrôle qualité d'un sujet d'examen, calculatrice de moyenne, analyse a posteriori des pratiques de notation.
- **Éducation (3 d)** : *dans le champ* = proctoring IA d'examens certifiants, détection de triche en temps réel ; *hors champ* = détection de plagiat sur devoirs non surveillés ; *dérogation* = outil qui aide un surveillant humain à confirmer un soupçon.
- **Emploi (4 a)** : *dans le champ* = matching et **classement de candidats**, sourcing, **notation des réponses des candidats**, ciblage d'offres d'emploi, présélection d'apprentis (le Service Desk précise que le recrutement d'apprentis s'inscrit dans une relation de travail formelle, donc en 4 a, sans dérogation 6.3) ; *hors champ* = détection de formulations discriminatoires dans une annonce, outils utilisés par le candidat pour adapter son CV ; *dérogation* = vérification de diplômes dans un registre officiel, **organisation des CV dans une base consultable**, **planification d'entretiens**, envoi d'accusés de réception.
- **Emploi (4 b)** : *dans le champ* = attribution de missions selon la performance, désactivation de comptes de travailleurs, fixation algorithmique de la rémunération.
- **Profilage** : la dérogation art. 6.3 ne peut jamais s'appliquer quand l'évaluation constitue un profilage (ex. ciblage d'offres d'emploi, vérifications d'antécédents).

`DOCTRINE` – La **CNIL** (Q/R RIA) rappelle que le RGPD s'applique pleinement aux traitements réalisés par ces systèmes, y compris avant le 2 décembre 2027 : l'**AIPD** (RGPD art. 35) est très probablement requise pour le tri de CV ou l'évaluation d'élèves (évaluation systématique, personnes vulnérables, décision ayant des effets).

## Interprétation et zones grises

`INTERPRÉTATION` – **Correction de copies par LLM** : si la note produite (ou proposée puis validée rapidement) **entre dans l'évaluation** (bulletin, certification, diplôme, CCF) → **annexe III 3 b**. Un humain qui « valide » sans réel réexamen ne fait pas tomber la qualification. Un feedback formatif non noté, utilisé par l'apprenant seul, est en principe hors champ.

`ZONE GRISE` – **Pré-tri de CV « préparatoire »** : un LLM qui résume les CV sans les classer peut relever de la dérogation 6.3 d) ; dès qu'il **classe**, **note**, **écarte** ou met en avant des profils, il influence la décision et fait du profilage → haut risque. La frontière « résumé neutre » / « résumé orienté par des critères d'adéquation » n'est pas tranchée.

`INTERPRÉTATION` – **Organismes de formation privés, CFA, écoles privées** : le point 3 ne distingue ni public et privé, ni formation initiale et continue, et vise « tous les niveaux ». Un organisme de formation (certifié Qualiopi ou non), un CFA ou une école privée hors contrat qui utilise l'IA pour admettre, refuser ou affecter des candidats est donc, selon toute vraisemblance, dans le champ. Un organisme qui note des évaluations certifiantes via IA relève de 3 b. Pour un quiz d'auto-positionnement non certifiant, la qualification dépend de l'usage des résultats (3 c si orientation vers un niveau).

`ZONE GRISE` – **Notion d'« établissement »** : un formateur indépendant, une plateforme e-learning ouverte à tous sans sélection ou une formation interne réservée aux salariés d'une entreprise sont-ils des « établissements d'enseignement et de formation professionnelle » ? Lecture 1 : oui, le critère est l'activité de formation, pas la structure. Lecture 2 : non, le terme suppose une structure qui délivre un enseignement à des apprenants qu'elle admet. Sans sélection à l'entrée, la question de 3 a) ne se pose de toute façon pas. Pour la formation interne, la sélection des salariés peut relever de 4 b (conditions de travail, promotion).

`INTERPRÉTATION` – **Admission en formation : classement des cas d'usage** (lecture du texte, du considérant 53 et du projet de lignes directrices ; à revoir quand la version finale sera publiée) :

| Cas d'usage | Qualification probable | Pourquoi |
|---|---|---|
| **Score de candidature** (LLM qui note un dossier, une lettre de motivation ou un entretien vidéo, de 0 à 100 ou en A/B/C) | **Haut risque 3 a** | Évalue des aspects personnels = **profilage** → dérogation 6.3 exclue, même si un humain valide ensuite |
| **Tri automatique des dossiers** (« retenu / à revoir / refusé », classement, top N) | **Haut risque 3 a** | Détermine l'accès ou oriente fortement la décision ; profilage |
| **Chatbot qui filtre les candidats** (questions de motivation ou de profil, puis « éligible / non éligible », ou envoi du seul lien d'inscription aux « bons » profils) | **Haut risque 3 a** | Il ne se contente pas d'informer : il ferme l'accès à une partie des candidats |
| **Affectation automatique** à un groupe, une session, un parcours ou un niveau selon le profil | **Haut risque 3 a** (affectation), voire 3 c | Le projet exclut la dérogation pour l'affectation (profilage) |
| **Appariement candidat / entreprise** par un CFA (proposer tel candidat à telle entreprise) | **Haut risque 3 a et 4 a** | Exemple « apprentissage » du projet en 3 a ; présélection d'apprentis en 4 a |
| **Chatbot qui vérifie un prérequis objectif** (« avez-vous le bac ou un titre de niveau 4 ? ») et bloque l'inscription | `ZONE GRISE` | 6.3 a) envisageable si le critère est purement formel et réglementaire ; haut risque s'il apprécie l'expérience ou la motivation |
| **Résumé neutre d'une candidature** (même gabarit pour tous, sans appréciation, sans ordre, dossier complet consultable) | **Dérogation 6.3 d)** envisageable | Tâche préparatoire (extraction, traitement de texte) ; voir la zone grise « résumé neutre / résumé orienté » ci-dessus |
| **Vérification de pièces** (complétude du dossier, pièce manquante, lisibilité, doublons) | **Dérogation 6.3 a)** envisageable | Tâche procédurale étroite (cons. 53 : catégoriser, détecter les doublons) |
| **Prise de rendez-vous** pour un entretien ou un test d'admission | Hors champ ou 6.3 a) | Ne détermine pas l'accès |
| **Chatbot d'information** (dates, tarifs, financement, prérequis affichés) | Hors champ de l'annexe III | Mais **art. 50.1** (informer qu'on parle à une IA) |
| **Contrôle a posteriori** de la cohérence des décisions d'admission | **Dérogation 6.3 c)** envisageable | Intervient après la décision humaine, sans la remplacer |

Dans tous les cas « dérogation envisageable », le fournisseur doit **documenter l'évaluation (art. 6.4)** et **enregistrer le système (art. 49.2)**. Un organisme de formation qui construit lui-même son workflow (n8n, Make, script maison) et l'utilise sous son nom est en principe **fournisseur** (art. 3.3) **et** déployeur : c'est à lui de documenter. S'il achète un logiciel d'admission, il vérifie que l'éditeur a fait cette évaluation et cet enregistrement.

`INTERPRÉTATION` – **3 a) ou 3 b) ?** Le moment et l'effet comptent. Un **test de positionnement à l'entrée** corrigé par IA qui conditionne l'admission relève de 3 a ; s'il sert à placer dans un groupe de niveau, de 3 a (affectation) ou 3 c ; une évaluation **pendant ou en fin de formation** relève de 3 b. Un même outil peut cumuler plusieurs points : il faut qualifier chaque usage.

`INTERPRÉTATION` – **Alternance : le CFA admet, l'entreprise recrute.** L'admission du jeune dans la formation par le CFA relève de 3 a. Le choix de l'apprenti par l'entreprise, qui conclut un contrat de travail, relève de 4 a (recrutement), comme le confirme le projet de lignes directrices. Un CFA qui présélectionne des candidats pour le compte d'entreprises partenaires, ou qui publie des offres ciblées, peut donc être concerné par les deux points. Les obligations techniques sont les mêmes. Côté entreprise, l'employeur déployeur doit en outre informer les représentants des travailleurs et les travailleurs concernés avant d'utiliser un système à haut risque « sur le lieu de travail » (art. 26.7 ; son application à un outil de recrutement qui vise des candidats extérieurs reste à confirmer), et le droit du travail (non-discrimination à l'embauche) s'ajoute.

`ZONE GRISE` – **FRIA (art. 27) pour un CFA ou un organisme de formation privé** : l'art. 27 vise les « entités privées fournissant des services publics ». Lecture 1 : un organisme financé par des fonds publics ou mutualisés (CPF, OPCO, régions) pour une mission d'intérêt général peut être concerné. Lecture 2 : seul un organisme chargé d'une mission de service public par un acte public l'est. Point **à vérifier** quand les lignes directrices ou la doctrine française se prononceront.

`INTERPRÉTATION` – **Avant le 2 décembre 2027, le RGPD s'applique déjà** : un refus d'admission décidé par un système automatisé sans intervention humaine réelle tombe en principe sous l'**art. 22 RGPD** (décision produisant des effets juridiques ou affectant de manière significative). Voir la fiche `decision-automatisee-profilage`.

`INTERPRÉTATION` – **Scoring de leads** : non listé à l'annexe III (sauf s'il évalue la **solvabilité de particuliers** → 5 b). Reste soumis au RGPD (profilage, art. 21-22).

`INTERPRÉTATION` – **Régime transitoire art. 111.2** : peu exploitable pour des systèmes LLM mis à jour fréquemment (changement de modèle ou de prompt = risque d'« importante modification »).

## Concrètement pour un dev / une automatisation

| Automatisation | Qualification probable | À faire |
|---|---|---|
| n8n : Gmail → extraction CV → LLM note 0-100 → Google Sheet trié | **Haut risque** (4 a, profilage) | Fournisseur + déployeur : dossier complet d'ici le 2.12.2027 ; AIPD dès maintenant ; contrôle humain réel |
| LLM qui extrait nom, diplôme, années d'expérience vers l'ATS, sans score | Dérogation 6.3 a) **envisageable** | Documenter l'évaluation 6.4, enregistrer (art. 49.2), interdire tout tri automatique |
| Typeform / formulaire de candidature → LLM note la motivation → `IF` score < 60 → e-mail de refus automatique (organisme de formation, CFA, école privée) | **Haut risque** (3 a, profilage) + **art. 22 RGPD** dès maintenant | Supprimer le refus automatique ; revue humaine réelle de chaque dossier ; AIPD ; dossier fournisseur d'ici le 2.12.2027 |
| LLM qui produit une fiche de synthèse identique pour chaque candidat (parcours, diplômes, pièces fournies), sans avis ni classement | Dérogation 6.3 d) **envisageable** | Documenter (6.4), enregistrer (49.2), interdire dans le prompt tout avis ou score, garder le dossier complet accessible |
| Workflow qui vérifie que les pièces obligatoires sont présentes et relance le candidat | Dérogation 6.3 a) **envisageable** | Documenter (6.4), enregistrer (49.2) ; pas de refus automatique sur un motif autre que formel |
| Chatbot d'information sur la formation + bouton de prise de rendez-vous | Hors champ annexe III | Art. 50.1 (informer de l'interaction avec une IA) ; RGPD |
| CFA : agent IA qui propose à chaque entreprise partenaire les 5 « meilleurs » candidats apprentis | **Haut risque** (3 a et 4 a) | Idem score ; information des candidats ; l'entreprise est déployeur pour son recrutement |
| Correction de copies par LLM, note reportée au bulletin | **Haut risque** (3 b) | Contrôle humain réel, journaux, information des élèves/parents, AIPD |
| Feedback rédactionnel IA non noté pour l'apprenant | Hors champ probable | Art. 50.1 si interaction, art. 4, RGPD |
| Proctoring webcam d'examen certifiant | **Haut risque** (3 d) + **interdit** si inférence d'émotions | Supprimer toute analyse émotionnelle |
| Agent qui attribue les tickets aux salariés selon leurs performances passées | **Haut risque** (4 b) | Info CSE (26.7), contrôle humain, journaux |
| Score de solvabilité de particuliers pour paiement fractionné | **Haut risque** (5 b) + **FRIA** | FRIA + AIPD, explication (art. 86) |
| Scoring de leads B2B | Pas haut risque | RGPD (information, opposition) |

- Conception « haut risque ready » dès 2026 : journalisation horodatée des entrées/sorties et de la version du modèle et du prompt ; écran de revue humaine avec possibilité de **désaccord motivé** ; seuils et critères documentés ; tests de biais par groupe ; notice d'utilisation ; procédure d'incident.
- Fournisseur LLM tiers : prévoir l'**accord écrit** art. 25.4 (informations, accès technique) et vérifier que les CGU n'interdisent pas l'usage haut risque.

## Signaux d'alerte à repérer dans un audit

- Prompts ou nœuds contenant : « note ce CV », « score de 0 à 100 », « classe les candidats », « retiens les 10 meilleurs », « attribue une note sur 20 », « évalue le niveau », « détecte la triche », « solvabilité », « risque de défaut ».
- Branchements conditionnels (`IF`, `Switch`, `Filter`) qui **rejettent automatiquement** un candidat, un élève ou un emprunteur sur la base d'une sortie LLM.
- Absence de journalisation des sorties et de la version du modèle/prompt.
- Revue humaine absente ou purement formelle (validation en masse, pas de champ de désaccord).
- Aucune documentation d'évaluation art. 6.3/6.4 alors que le cas d'usage touche l'annexe III.
- Aucune information des candidats/élèves ni du CSE ; aucune AIPD.
- Planning de conformité calé sur « août 2026 » (obsolète) ou « 2028 » pour l'annexe III (faux).
- Admission en formation : prompts ou champs du type « évalue la motivation », « score d'admissibilité », « profil adapté à la formation », « candidat prioritaire », « éligible / non éligible » ; e-mail de refus envoyé sans action humaine ; chatbot de candidature qui n'envoie le lien d'inscription qu'à certains profils.
- Argument « nous sommes un organisme privé, l'AI Act ne nous concerne pas » ou « c'est seulement de la pré-sélection » sans évaluation 6.3 documentée.
- Résumé de candidature « neutre » dont le prompt demande les « points forts », les « points faibles » ou une « recommandation » (ce n'est plus neutre).

## Questions à poser pour trancher

1. Le cas d'usage figure-t-il dans un point de l'**annexe III** (lire le libellé exact) ?
2. La sortie **influence-t-elle** une décision sur une personne (sélection, note, accès, prix) ? Existe-t-il un **profilage** ?
3. L'une des conditions de l'art. 6.3 est-elle **réellement** remplie, et l'évaluation est-elle documentée ?
4. Qui est **fournisseur** (a construit le système) et qui est **déployeur** ? L'organisation est-elle publique, chargée d'un service public, ou dans le crédit/l'assurance (FRIA) ?
5. Quand le système a-t-il été (ou sera-t-il) mis en service, et est-il modifié fréquemment ?
6. L'organisation est-elle une PME ou une petite entreprise à moyenne capitalisation (allègements documentaires) ?
7. Admission en formation : la sortie du système peut-elle, seule ou presque, **écarter un candidat, le classer ou l'affecter** ? Si oui, 3 a. Si elle ne fait qu'organiser, extraire ou planifier, quelle condition de l'art. 6.3 est invoquée et où est la documentation (6.4) ?
8. Alternance : qui utilise l'outil, le CFA (admission, 3 a) ou l'entreprise (recrutement, 4 a), ou les deux ?

## Sources

- AI Act consolidé (art. 3, 6, 8-17, 26, 27, 49, 86, 111, 113, annexes III et VIII, considérants 53, 56, 57) : https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02024R1689-20260727 (textes repris dans `knowledge/ai-act/`)
- Règlement (UE) 2026/1744 : https://eur-lex.europa.eu/eli/reg/2026/1744/oj/fra
- Commission, projet de lignes directrices haut risque : https://digital-strategy.ec.europa.eu/en/library/draft-guidelines-high-risk
- AI Act Service Desk, lignes directrices et explorateur : https://ai-act-service-desk.ec.europa.eu/en/guidelines-classification-high-risk-ai-systems
- Service Desk, éducation (exemples 3 a à 3 d, consulté le 2026-12-05) : https://ai-act-service-desk.ec.europa.eu/en/education-and-vocational-training
- Service Desk, emploi (dont recrutement d'apprentis, consulté le 2026-12-05) : https://ai-act-service-desk.ec.europa.eu/en/employment-0
- Fiche `ai-act-calendrier` (date du 2 décembre 2027) ; fiche `decision-automatisee-profilage` (RGPD art. 22)
- CNIL, Q/R RIA : https://www.cnil.fr/fr/entree-en-vigueur-du-reglement-europeen-sur-lia-les-premieres-questions-reponses-de-la-cnil

*Ce kit n'est pas un avis juridique.*
