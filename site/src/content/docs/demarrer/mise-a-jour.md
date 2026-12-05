---
title: Mises à jour et contributions
description: Comment la base reste à jour, et comment proposer une correction.
sidebar:
  order: 4
---

## Mise à jour automatique

- **Textes** : chaque lundi, une GitHub Action interroge l'Office des publications de l'UE (Cellar) pour savoir si une nouvelle version consolidée ou un rectificatif du RGPD ou de l'AI Act a été publié. Si c'est le cas, elle régénère les articles et ouvre une *pull request* à relire.
- **Actualités** : la même Action relève les nouveautés des flux de la CNIL et de l'EDPB et ouvre une *issue* récapitulative quand une évolution peut toucher une fiche.
- **Fraîcheur dans le skill** : à chaque analyse, le skill lit [`veille.json`](/rgpd-ai-act-kit/veille.json) et vous prévient si sa base est en retard.

## Source unique

Tout part du dossier `knowledge/` du dépôt : fiches thématiques, registre des fournisseurs (YAML), checklists, textes officiels. Le script `scripts/build.mjs` en dérive le skill Claude, le pack ChatGPT et ce site.

## Contribuer

- Une erreur, un outil à ajouter, une décision CNIL récente : ouvrez une [issue](https://github.com/RoYaL63/rgpd-ai-act-kit/issues) ou une *pull request*.
- Les conventions de rédaction (niveaux de certitude, sources, gabarits) sont dans [`CONVENTIONS.md`](https://github.com/RoYaL63/rgpd-ai-act-kit/blob/main/CONVENTIONS.md).
