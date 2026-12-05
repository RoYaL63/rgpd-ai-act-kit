---
title: Utiliser dans ChatGPT
description: Créer un GPT personnalisé ou un projet ChatGPT avec le pack de connaissance du kit.
sidebar:
  order: 2
---

1. Téléchargez [rgpd-ai-act-chatgpt.zip](/rgpd-ai-act-kit/downloads/rgpd-ai-act-chatgpt.zip) et décompressez-le.
2. **GPT personnalisé** : ChatGPT → Explorer les GPT → Créer → Configurer.
   - **Instructions** : collez le contenu de `gpt/instructions.md`.
   - **Connaissances** : importez les 10 fichiers de `gpt/connaissances/`.
   - **Capacités** : activez la recherche web (pour vérifier la fraîcheur de la base) et l'analyse d'images (pour les captures d'écran).
3. **Ou un Projet** : créez un projet, collez `instructions.md` dans ses instructions et ajoutez les fichiers.

Le comportement est le même que celui du skill Claude : modes brief, build et audit, niveaux de certitude, rapport structuré.

:::note
Les fichiers de connaissance sont regénérés à chaque mise à jour de la base. Remplacez-les quand la page [Veille](/rgpd-ai-act-kit/veille/) annonce une évolution.
:::
