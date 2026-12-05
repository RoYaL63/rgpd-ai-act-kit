---
titre: Traceurs et scripts tiers courants (signatures à rechercher)
mis_a_jour: 2026-12-05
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
