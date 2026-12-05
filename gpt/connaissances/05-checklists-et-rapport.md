# Checklists d'audit et modèle de rapport

# Audit d'une page web / d'une capture

## A. Si tu peux récupérer le HTML (URL)

Limite à dire à l'utilisateur : un simple téléchargement du HTML ne montre **pas** ce qui se passe après exécution du JavaScript ni les cookies réellement déposés. Pour une preuve, il faut un navigateur (outils de développement → Application → Cookies, onglet Réseau) **avant** toute interaction avec la bannière.

1. **Traceurs chargés d'office** : chercher dans le HTML les scripts listés dans `traceurs-connus.md` (gtag/GA4, Google Tag Manager, Meta Pixel `fbq`, LinkedIn Insight, TikTok, Hotjar, Clarity, HubSpot `hs-scripts`, Intercom, Crisp, YouTube non `nocookie`, Google Maps, polices Google…).
   - Sont-ils chargés **sans condition** ou **conditionnés** par une CMP (Axeptio, Didomi, Cookiebot, OneTrust, Tarteaucitron, Complianz, CookieYes…) ? Indices : `type="text/plain"` + `data-cookieconsent`, attributs `data-category`, Consent Mode `gtag('consent','default',{…denied})`.
   - Consent Mode v2 en mode « avancé » envoie des pings sans cookie avant consentement : **ZONE GRISE** à signaler.
2. **Bannière** (`themes/cookies-traceurs.md`) : bouton **Refuser** aussi visible et accessible qu'Accepter au premier niveau, ou « Continuer sans accepter » ; pas de cases pré-cochées ; finalités listées ; lien pour retirer son choix à tout moment.
3. **Formulaires** :
   - champs demandés vs finalité (minimisation) ; champs **sensibles** (santé, handicap, religion…) ou **NIR** ;
   - **mentions d'information** à proximité (art. 13 : identité du responsable, finalités, base légale, destinataires, durée, droits, transferts, contact DPO) ou lien vers la politique ;
   - cases de consentement : **non pré-cochées**, distinctes par finalité (newsletter ≠ partenaires), pas de consentement couplé à l'envoi du formulaire ;
   - formulaire envoyé à un service tiers (action vers Typeform, HubSpot, webhook Make/n8n) ;
   - âge : si public mineur, art. 8 RGPD / 15 ans en France.
4. **Politique de confidentialité** : complète au regard de l'art. 13 ; cohérente avec ce que la page fait réellement (traceurs, outils).
5. **Chatbot / assistant IA** : l'utilisateur est-il informé qu'il parle à une IA (AI Act art. 50.1) ? Le widget dépose-t-il des cookies ? Les conversations partent-elles vers un LLM hors UE ? Avertissement de ne pas saisir de données sensibles ?
6. **Contenus générés par IA** publiés (images, vidéos réalistes, textes d'information) : marquage / mention (art. 50.2 et 50.4).
7. Hors RGPD mais utile : mentions légales LCEN (éditeur, hébergeur), accessibilité.

## B. Sur une capture d'écran

On ne voit que ce qui est affiché. Contrôler visuellement : bannière (équilibre Accepter/Refuser, cases pré-cochées), formulaire (champs, cases, mentions, astérisques), bandeau de chatbot (mention IA), dark patterns (couleurs, formulations culpabilisantes, « en continuant vous acceptez »). Dire clairement ce qui **ne peut pas** être vérifié sur une capture (traceurs, transferts, conservation).

## C. Motifs de non-conformité fréquents (avec niveau)

| Constat | Niveau | Référence |
|---|---|---|
| Case de consentement pré-cochée | TEXTE | cons. 32 ; CJUE C-673/17 Planet49 |
| « En poursuivant votre navigation, vous acceptez les cookies » | TEXTE / DOCTRINE | art. 4.11 ; lignes directrices CNIL 2020 |
| Pas de bouton Refuser au premier niveau alors qu'Accepter y est | DOCTRINE | recommandation CNIL 2020, sanctions CNIL |
| Traceurs publicitaires chargés avant tout choix | TEXTE | art. 82 loi Informatique et Libertés |
| Newsletter imposée pour télécharger un livre blanc | ZONE GRISE / DOCTRINE | art. 7.4 ; position CNIL sur les « cookie walls » et contreparties |
| Champ « Avez-vous un handicap ? » sans justification ni information | INTERPRÉTATION | art. 9, 5.1.c |
| Chatbot sans mention « vous échangez avec une IA » | TEXTE (si applicable à la date) | AI Act art. 50.1 |


---

# Audit d'un workflow d'automatisation

À appliquer sur un export JSON n8n, un blueprint Make, une capture de scénario ou une description.

## 0. Avant tout : l'export est-il propre ?

- [ ] L'export contient-il des **secrets** (clés API, `Authorization`, tokens, mots de passe) ? → prévenir l'utilisateur, recommander de **révoquer** ces clés si l'export a circulé, et de passer par le sanitizer (site du kit ou `npx rgpd-kit sanitize`).
- [ ] n8n : `pinData` non vide = **données réelles** dans l'export. Make : `metadata.restore` contient souvent des libellés de comptes (e-mails).
- [ ] Ne jamais recopier dans le rapport une donnée personnelle trouvée dans l'export : la désigner (« un e-mail en dur dans le nœud X »).

## 1. Inventaire

Pour chaque nœud ou module : nom, type, **service** (voir `vendors/INDEX.md` → colonnes n8n / Make / domaines), action (lecture, écriture, envoi), déclencheur ou non.

- n8n : `nodes[].type` (ex. `n8n-nodes-base.hubspot`, `@n8n/n8n-nodes-langchain.lmChatOpenAi`), `credentials`, `parameters.url` des `httpRequest`.
- Make : `flow[].module` (`app:action`, ex. `hubspotcrm:createContact`), routes imbriquées (`routes[].flow`), `onerror`.
- Nœuds HTTP génériques : identifier le service par le domaine appelé.
- Nœuds Code / Function : lire le code, il peut appeler des API ou journaliser des données.
- **Connexions** : vérifier `connections` (n8n) ou les routes (Make). Des nœuds orphelins ou désactivés signalent un export incomplet : le dire, et s'appuyer sur la description de l'utilisateur.
- **Noms des credentials et connexions** (« OpenAI compte perso », une adresse e-mail) : ce sont des indices sur **qui possède les comptes** (l'agence ou le client), donc sur les rôles RGPD (art. 28) et AI Act (fournisseur ou déployeur). Ne pas recopier les adresses.
- **Domaine HTTP inconnu du registre** : ne rien affirmer sur ce service. Le signaler ❓, demander son identité, et donner la méthode de vérification (DPA, région, sous-traitants, liste DPF : `vendors/_listes-officielles.md`). S'interroger d'abord sur la nécessité de l'appel (minimisation).

## 2. Cartographie des flux de données

Construire le tableau : **source → transformation → destination**, avec pour chaque flux :

| Étape | Service | Données | Pays / région | Rôle du service | DPA ? |
|---|---|---|---|---|---|

Questions :
- **Texte libre** (message, commentaire, transcription) : des données sensibles peuvent y être fournies **spontanément** (santé, handicap, grossesse, religion…). Leur réception n'est pas fautive, mais les **traiter** (stocker, envoyer à un LLM, publier dans Slack) suppose une exception de l'art. 9.2. Recommander : champs fermés, avertissement sous le champ, canal dédié (ex. référent handicap), filtre ou pseudonymisation avant les tiers.
- Quelles **catégories** de données transitent ? Repérer les champs (`email`, `phone`, `nom`, `adresse`, `date_naissance`, `message` libre…). Un champ de **texte libre** peut contenir n'importe quoi, y compris des données de santé : à signaler.
- Y a-t-il des **données sensibles** (art. 9 : santé, origine, opinions, religion, syndicat, génétique, biométrie, vie ou orientation sexuelle) ? des données d'infraction (art. 10) ? un **NIR** ? des **mineurs** ?
- Où sont **stockées** les données, y compris de façon involontaire :
  - historique d'exécutions n8n (`saveDataSuccessExecution`, `saveDataErrorExecution`, purge `EXECUTIONS_DATA_PRUNE` / `EXECUTIONS_DATA_MAX_AGE`) ;
  - historique Make (option « Data is confidential », exécutions incomplètes / DLQ) ;
  - data stores, Google Sheets « de log », canaux Slack d'erreur, e-mails d'alerte ;
  - mémoire d'agent, bases vectorielles (RAG), journaux du fournisseur LLM.
- Y a-t-il un **transfert hors UE** (service américain, région US, sous-traitants) ? → `themes/transferts-hors-ue.md`.

## 3. Contrôles RGPD

| Contrôle | Référence | Fiche |
|---|---|---|
| Finalité déterminée et explicite ; pas de réutilisation incompatible | art. 5.1.b, 6.4 | bases-legales |
| Base légale identifiée pour chaque finalité | art. 6 | bases-legales |
| Si consentement : libre, spécifique, éclairé, univoque, prouvable, retirable ; jamais tacite | art. 4.11, 7, cons. 32 | consentement |
| Données sensibles : exception de l'art. 9.2 applicable ? HDS si santé hébergée pour un tiers | art. 9 ; CSP L.1111-8 | donnees-sensibles, donnees-sante-hds |
| Minimisation : seules les données nécessaires vont à chaque service (surtout au LLM) | art. 5.1.c, 25 | minimisation-pseudonymisation, llm-et-donnees-personnelles |
| Information des personnes (formulaire, mentions) | art. 12-14 | information-transparence |
| Chaque service est sous DPA (art. 28) ; sous-traitants ultérieurs connus | art. 28 | sous-traitance-dpa |
| Transferts encadrés (adéquation / DPF / CCT) | chap. V | transferts-hors-ue |
| Durées de conservation définies et appliquées (purge) | art. 5.1.e | conservation |
| Sécurité : secrets dans le gestionnaire de credentials, webhooks authentifiés, accès restreints, chiffrement | art. 32 | securite-violations |
| Droits des personnes : peut-on retrouver et supprimer une personne dans **tous** les outils du flux ? | art. 15-21 | droits-des-personnes |
| Décision produisant des effets juridiques ou significatifs prise **uniquement** par la machine ? | art. 22 | decision-automatisee-profilage |
| AIPD nécessaire ? | art. 35 + liste CNIL | aipd |
| Inscription au registre | art. 30 | registre-des-traitements |
| Prospection : B2B / B2C, consentement e-mail/SMS | CPCE L.34-5 | prospection-commerciale |
| Enrichissement de contacts (Kaspr, Dropcontact…) : base légale, information art. 14 | art. 6.1.f, 14 | enrichissement-de-contacts |

## 4. Contrôles AI Act (si un modèle d'IA intervient)

1. Est-ce un **système d'IA** au sens de l'art. 3.1 ? (un appel LLM intégré à une chaîne qui produit des sorties influençant des décisions ou des contenus : en général oui)
2. **Rôle** de l'utilisateur et de son client : fournisseur (art. 3.3, art. 25) ou déployeur (art. 3.4) ? → `themes/ai-act-qualification.md`
3. **Pratique interdite** ? (art. 5) → `themes/ai-act-pratiques-interdites.md`
4. **Haut risque** ? (art. 6 + annexe III : recrutement, éducation/évaluation, crédit, accès aux services essentiels…) → `themes/ai-act-haut-risque.md`
5. **Transparence** (art. 50) : chatbot qui parle à des personnes, contenus générés publiés, deepfakes → `themes/ai-act-transparence.md`
6. **Maîtrise de l'IA** (art. 4) des personnes qui utilisent le système → `themes/ai-act-maitrise-ia.md`
7. Calendrier : l'obligation est-elle **déjà applicable** à la date du jour ? → `themes/ai-act-calendrier.md`

## 5. Recommandations types

- Pseudonymiser ou retirer les champs inutiles **avant** le nœud LLM (nœud Set/Edit Fields, Code).
- Choisir une offre avec **DPA**, **résidence UE**, **sans entraînement** sur les données, rétention minimale (voir fiche du fournisseur).
- n8n : `saveDataSuccessExecution: none` pour les flux qui traitent des données personnelles, purge des exécutions, pas de `pinData` réel, workflow d'erreur qui n'envoie pas le contenu.
- Make : activer « Data is confidential », désactiver le stockage des exécutions incomplètes si non nécessaire, zone `eu1`/`eu2`.
- Webhooks : authentification (header secret, basic auth, signature HMAC), ne jamais publier l'URL.
- Prévoir un sous-workflow « droit à l'effacement » qui supprime la personne dans chaque outil.
- Documenter le traitement (fiche registre) et l'information des personnes.


---

# Modèle de rapport

Utiliser cette structure pour tout audit. Rester factuel, citer les articles, ne pas dramatiser ni minimiser.

```markdown
# Analyse RGPD / AI Act — <objet analysé>

> Base de connaissance à jour au <date de VEILLE.md> · <résultat de la vérification de fraîcheur>
> Analyse indicative, ne constitue pas un avis juridique.

## Synthèse
<3 à 5 phrases : ce qui est fait, le niveau de risque global (faible / modéré / élevé / critique), les 3 priorités>

| # | Point | Verdict | Certitude | Référence |
|---|---|---|---|---|
| 1 | Consentement newsletter | ❌ Non conforme | TEXTE | RGPD art. 4.11, cons. 32 |
| 2 | Envoi du message libre à OpenAI | ⚠️ Risque | INTERPRÉTATION | art. 5.1.c, 28, 44 |
| 3 | Mention « assistant IA » | ✅ Conforme | TEXTE | AI Act art. 50.1 |
| 4 | Durée de conservation des leads | ❓ À clarifier | — | art. 5.1.e |

## Ce qui a été analysé (et ce qui ne l'a pas été)
<périmètre, limites : capture = pas de vue sur les traceurs, etc.>

## Cartographie des données (si workflow)
| Étape | Service | Données | Région | DPA | Remarque |

## Détail des points
### 1. <titre>
- **Constat** : …
- **Pourquoi** : <texte + citation courte de l'article, niveau de certitude>
- **Interprétation** (si applicable) : <lectures possibles, laquelle est retenue et pourquoi>
- **Solution** : <concrète, avec alternative si possible>
- **Effort** : faible / moyen / élevé

## Qualification AI Act (si IA)
- Système d'IA : oui/non — pourquoi
- Rôle : fournisseur / déployeur — pourquoi
- Catégorie : interdit / haut risque / transparence / risque minimal
- Obligations applicables **à ce jour** et à venir (dates)

## À faire
- [ ] Priorité 1 : …
- [ ] Priorité 2 : …

## Questions ouvertes
<ce qu'il faut savoir pour trancher les points ❓>

## Sources
<articles et pages consultés>
```

Échelle des verdicts : ✅ Conforme · ❌ Non conforme (manquement clair) · ⚠️ Risque (probablement problématique ou dépend d'éléments manquants) · ❓ À clarifier (information manquante) · ℹ️ Bonne pratique (non obligatoire).


---

# Traceurs et scripts tiers courants

Signatures à rechercher dans le HTML ou l'onglet Réseau. « Exemptable » = peut, sous conditions strictes, être déposé sans consentement (art. 82 loi Informatique et Libertés ; liste et conditions CNIL). Dans le doute : consentement requis.

| Service | Signatures | Finalité | Exemptable ? |
|---|---|---|---|
| Google Analytics 4 | `googletagmanager.com/gtag/js?id=G-`, `gtag(`, `_ga` | Mesure d'audience | Non en configuration standard (transferts, finalités propres à Google) |
| Google Tag Manager | `googletagmanager.com/gtm.js?id=GTM-` | Conteneur | Dépend des balises chargées |
| Google Ads / DoubleClick | `googleadservices.com`, `doubleclick.net`, `AW-` | Publicité | Non |
| Meta Pixel | `connect.facebook.net/…/fbevents.js`, `fbq(` | Publicité | Non |
| LinkedIn Insight | `snap.licdn.com/li.lms-analytics/insight.min.js`, `_linkedin_partner_id` | Publicité | Non |
| TikTok Pixel | `analytics.tiktok.com` | Publicité | Non |
| X / Twitter | `static.ads-twitter.com` | Publicité | Non |
| Hotjar | `static.hotjar.com` | Analyse comportementale | Non |
| Microsoft Clarity | `clarity.ms` | Analyse comportementale | Non |
| HubSpot | `js.hs-scripts.com`, `js.hs-analytics.net`, `hubspotutk` | Suivi marketing | Non |
| Matomo | `matomo.js`, `piwik.js` | Mesure d'audience | Oui si configuré selon la CNIL (IP anonymisée, pas de recoupement…) |
| AT Internet / Piano Analytics | `piano.io`, `xiti.com` | Mesure d'audience | Possible (configuration exemptée) |
| Plausible, Fathom, Simple Analytics | `plausible.io/js`, `cdn.usefathom.com` | Mesure d'audience sans cookie | Souvent hors champ du consentement ; vérifier les transferts |
| YouTube | `youtube.com/embed` (vs `youtube-nocookie.com`) | Vidéo + publicité | Non (préférer nocookie + chargement au clic) |
| Vimeo | `player.vimeo.com` (`dnt=1` limite le suivi) | Vidéo | Selon configuration |
| Google Maps | `maps.googleapis.com`, `google.com/maps/embed` | Carte | Non (chargement au clic recommandé) |
| Google Fonts (distant) | `fonts.googleapis.com` | Police | Pas un cookie, mais transfert d'IP (décision LG Munich 2022) ; préférer l'auto-hébergement |
| reCAPTCHA | `google.com/recaptcha` | Sécurité | ZONE GRISE (finalité sécurité, mais collecte large par Google) |
| Intercom | `widget.intercom.io` | Chat | Strictement nécessaire seulement si l'utilisateur ouvre le chat ; sinon consentement |
| Crisp | `client.crisp.chat` | Chat | Idem |
| Calendly | `assets.calendly.com` | Prise de RDV | Au clic |
| Stripe.js | `js.stripe.com` | Paiement / antifraude | Nécessaire au paiement sur les pages concernées |
| CMP | `axeptio`, `didomi`, `cookiebot`, `onetrust`, `tarteaucitron`, `complianz`, `cookieyes`, `iubenda` | Gestion du consentement | — |


---
