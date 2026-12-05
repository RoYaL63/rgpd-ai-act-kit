---
title: Installer dans Claude
description: Installer le skill rgpd-ai-act dans Claude Code, Claude Desktop ou claude.ai.
sidebar:
  order: 1
---

## Claude Code (recommandé : mises à jour automatiques)

Dans Claude Code :

```text
/plugin marketplace add RoYaL63/rgpd-ai-act-kit
/plugin install rgpd-ai-act@otterwise
```

Le skill se déclenche tout seul dès que vous parlez de RGPD, d'AI Act, de consentement, de données de santé, de DPA, ou que vous donnez à auditer un workflow n8n ou Make. Pour le mettre à jour : `/plugin marketplace update otterwise`.

## Claude Desktop et claude.ai

1. Téléchargez [rgpd-ai-act-skill.zip](/rgpd-ai-act-kit/downloads/rgpd-ai-act-skill.zip).
2. Dans Claude : **Paramètres**, section **Skills** (ou **Capacités** selon la version), puis importez le zip.
3. Activez-le, ainsi que la **recherche web** : le skill s'en sert pour vérifier que sa base est à jour.

Pensez à réimporter le zip de temps en temps : la page [Veille](/rgpd-ai-act-kit/veille/) indique la date de la dernière mise à jour.

## Exemples de demandes

- « Voici mon export n8n (nettoyé), audite-le RGPD et AI Act. Contexte : école de formation, formulaire d'admission. »
- « Je veux construire un agent qui répond aux e-mails des candidats avec Claude et HubSpot. Fais-moi le brief privacy by design. »
- « Cette capture de bannière cookies est-elle conforme ? »
- « Un consentement tacite par e-mail, ça marche pour de la prospection B2B ? »
- « Mistral a-t-il un DPA et un hébergement en France ? »
- « Mon chatbot de site doit-il dire qu'il est une IA ? Depuis quand ? »
