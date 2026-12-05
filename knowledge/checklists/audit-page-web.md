---
titre: Checklist d'audit d'une page web ou d'une capture d'écran
mis_a_jour: 2026-12-05
---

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
