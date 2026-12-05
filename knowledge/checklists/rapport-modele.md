---
titre: Modèle de rapport de conformité
mis_a_jour: 2026-12-05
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
