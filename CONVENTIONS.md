# Conventions de rédaction de la base de connaissance

Ce dépôt est **la source de vérité** unique. Le skill Claude, le pack ChatGPT et le site sont générés à partir de `knowledge/`.

## Principes

1. **Français**, clair, pour des développeurs d'applications et d'automatisations (n8n, Make, Zapier, API LLM). Pas de jargon juridique inutile, mais des références exactes.
2. **Toujours sourcer** : article précis (ex. « RGPD, art. 6.1.f », « AI Act, art. 50.1 », « considérant 32 »), lien vers la source officielle (EUR-Lex, Légifrance, CNIL, EDPB, Commission européenne).
3. **Degré de certitude** explicite, avec ces quatre niveaux et uniquement ceux-là :
   - `TEXTE` : le texte est clair et ne laisse pas de marge.
   - `DOCTRINE` : position officielle CNIL / EDPB / Commission / jurisprudence CJUE ou Conseil d'État.
   - `INTERPRÉTATION` : lecture raisonnable et argumentée, non tranchée officiellement.
   - `ZONE GRISE` : plusieurs lectures défendables ; les présenter toutes.
4. **Ne pas forcer** : si ça dépend du contexte, le dire et lister les questions qui permettent de trancher.
5. **Pas de copie** des contenus CNIL, EDPB ou sites tiers au-delà de courtes citations entre guillemets : on **résume** et on **lie**. Les textes de loi (EUR-Lex, Légifrance) peuvent être cités.
6. **Dater** chaque fichier (`mis_a_jour`) et chaque fait susceptible d'évoluer.
7. Ce kit **n'est pas un avis juridique**.

## Fiches thématiques (`knowledge/themes/*.md`)

```markdown
---
titre: Consentement
slug: consentement
domaine: rgpd            # rgpd | ai-act | droit-fr | transverse
mis_a_jour: 2026-12-05
articles: ["RGPD art. 4.11", "RGPD art. 7", "RGPD cons. 32", "RGPD cons. 42-43"]
sources:
  - titre: "CNIL – Le consentement"
    url: https://www.cnil.fr/...
---

# Consentement

## L'essentiel
(5 à 8 puces maximum)

## Ce que disent les textes
(articles cités, avec le niveau `TEXTE`)

## Doctrine (CNIL, EDPB, CJUE)
(niveau `DOCTRINE`, résumé + lien)

## Interprétation et zones grises
(niveaux `INTERPRÉTATION` / `ZONE GRISE`)

## Concrètement pour un dev / une automatisation
(exemples n8n, Make, formulaires, LLM ; ce qui est conforme / non conforme)

## Signaux d'alerte à repérer dans un audit
(liste de motifs que l'agent doit détecter : case pré-cochée, « en continuant vous acceptez », etc.)

## Questions à poser pour trancher

## Sources
```

## Fiches outils (`knowledge/vendors/<id>.yaml`)

```yaml
id: openai
nom: OpenAI
categorie: llm   # llm | automatisation | crm | emailing | base-de-donnees | bureautique | paiement | prise-de-rdv | stockage | autre
editeur: "OpenAI OpCo, LLC (OpenAI Ireland Ltd pour les clients EEE)"
siege: États-Unis
url: https://openai.com
noeuds:            # identifiants de nœuds/modules dans les exports, pour la détection automatique
  n8n: ["@n8n/n8n-nodes-langchain.openAi", "@n8n/n8n-nodes-langchain.lmChatOpenAi", "n8n-nodes-base.openAi"]
  make: ["openai-gpt-3"]
  domaines: ["api.openai.com"]   # domaines appelés (nœuds HTTP Request)
offres_examinees: ["API", "ChatGPT Enterprise / Team"]
dpa:
  disponible: true          # true | false | inconnu
  url: https://...
  modalite: "intégré aux conditions / à signer en ligne / sur demande"
hebergement:
  regions: ["US", "UE (data residency, offres éligibles)"]
  residence_ue_possible: true
  details: "..."
transferts:
  dpf_certifie: true        # true | false | inconnu
  dpf_source: https://www.dataprivacyframework.gov/list
  clauses_contractuelles_types: true
hds:
  certifie: false           # true | false | inconnu
  details: "..."
entrainement_sur_donnees_client:
  par_defaut: false         # true | false | variable | inconnu
  details: "..."
certifications: ["SOC 2 Type II", "ISO/IEC 27001"]
sous_traitants_url: https://...
conservation: "..."
points_attention:
  - "..."
recommandations:
  - "..."
sources:
  - titre: "..."
    url: https://...
verifie_le: 2026-12-05
fiabilite: verifie        # verifie | partiel | a_verifier
```

Règle : si une information n'a pas pu être vérifiée sur une page officielle de l'éditeur (ou une liste officielle : DPF, liste HDS de l'ANS), mettre `inconnu` et `fiabilite: partiel` ou `a_verifier`. **Ne jamais inventer.**
