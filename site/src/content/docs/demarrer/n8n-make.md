---
title: Dans n8n, Make ou un autre agent
description: Utiliser le kit comme prompt système d'un agent, et nettoyer les workflows avant de les faire auditer.
sidebar:
  order: 3
---

## Faire auditer un workflow

1. Exportez le workflow (n8n : menu ⋯ → *Download* ; Make : ⋯ → *Export Blueprint*).
2. Passez-le dans le [sanitizer](/rgpd-ai-act-kit/outils/sanitizer/) : il retire secrets, credentials, webhooks et données réelles, et affiche un premier inventaire RGPD (services, DPA, région, HDS).
3. Utilisez le bouton **Copier un prompt d'audit** et collez-le dans Claude ou ChatGPT, avec le skill installé.

## Un agent « conformité » dans vos automatisations

Le fichier [`gpt/prompt-systeme-autonome.md`](https://github.com/RoYaL63/rgpd-ai-act-kit/blob/main/gpt/prompt-systeme-autonome.md) contient les instructions du kit et les fiches essentielles, condensées. Utilisez-le comme **message système** :

- n8n : nœud *AI Agent* ou *Basic LLM Chain*, champ *System Message* ;
- Make : module OpenAI, Anthropic ou Mistral, message `system` ;
- toute API LLM.

Pour une analyse complète, l'agent peut récupérer à la demande les fiches publiées sur ce site (outil HTTP vers `https://royal63.github.io/rgpd-ai-act-kit/themes/<fiche>/`) ou les fichiers Markdown du dépôt.

:::caution
Un agent qui reçoit des workflows ou des formulaires reçoit aussi des données personnelles : appliquez-lui les mêmes règles (fournisseur avec DPA, résidence UE, pas d'entraînement, purge des exécutions). Voir [Automatisation : bonnes pratiques](/rgpd-ai-act-kit/themes/automatisation-bonnes-pratiques/).
:::
