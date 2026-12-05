# Registre des fournisseurs

Correspondance pour l'audit automatique : types de nœuds n8n, préfixes de modules Make, domaines d'API. Fiabilité : `verifie` (sources officielles consultées), `partiel`, `a_verifier`. Toujours rappeler la date de vérification.

| Outil | Catégorie | DPA | Résidence UE possible | DPF | HDS | Entraînement sur vos données (par défaut) | Vérifié le | Fiabilité |
|---|---|---|---|---|---|---|---|---|
| [Airtable](airtable.yaml) | base-de-donnees | oui | oui | non | non | non | 2026-12-05 | verifie |
| [Anthropic](anthropic.yaml) | llm | oui | non | non | non | non | 2026-12-05 | verifie |
| [Brevo (ex-Sendinblue)](brevo.yaml) | emailing | oui | oui | oui | non | oui | 2026-12-05 | verifie |
| [Calendly](calendly.yaml) | prise-de-rdv | oui | non | oui | non | non | 2026-12-05 | verifie |
| [Clever Cloud](clever-cloud.yaml) | autre | oui | oui | non | oui | non | 2026-12-05 | verifie |
| [Google Gemini API / Vertex AI](google-gemini-api.yaml) | llm | oui | oui | oui | ? | variable | 2026-12-05 | partiel |
| [Google Workspace](google-workspace.yaml) | bureautique | oui | oui | oui | oui | non | 2026-12-05 | partiel |
| [HubSpot](hubspot.yaml) | crm | oui | oui | oui | non | oui | 2026-12-05 | verifie |
| [Make](make.yaml) | automatisation | oui | oui | oui | non | ? | 2026-12-05 | partiel |
| [Microsoft 365](microsoft-365.yaml) | bureautique | oui | oui | oui | oui | non | 2026-12-05 | partiel |
| [Mistral AI](mistral.yaml) | llm | oui | oui | non | non | variable | 2026-12-05 | partiel |
| [n8n](n8n.yaml) | automatisation | oui | oui | non | non | ? | 2026-12-05 | partiel |
| [Notion](notion.yaml) | bureautique | oui | oui | oui | non | non | 2026-12-05 | verifie |
| [OpenAI](openai.yaml) | llm | oui | oui | non | non | non | 2026-12-05 | partiel |
| [OVHcloud](ovhcloud.yaml) | autre | oui | oui | non | oui | non | 2026-12-05 | verifie |
| [Scaleway](scaleway.yaml) | autre | oui | oui | non | oui | non | 2026-12-05 | partiel |
| [Slack](slack.yaml) | autre | oui | oui | oui | non | oui | 2026-12-05 | partiel |
| [Stripe](stripe.yaml) | paiement | oui | non | oui | non | oui | 2026-12-05 | verifie |
| [Supabase](supabase.yaml) | base-de-donnees | oui | oui | non | non | non | 2026-12-05 | partiel |
| [Typeform](typeform.yaml) | autre | oui | oui | non | non | ? | 2026-12-05 | partiel |
| [Zapier](zapier.yaml) | automatisation | oui | non | oui | non | variable | 2026-12-05 | verifie |

## Détection

| Outil | n8n | Make | Domaines |
|---|---|---|---|
| airtable | `n8n-nodes-base.airtable` `n8n-nodes-base.airtableTool` `n8n-nodes-base.airtableTrigger` `@n8n/mcp-registry.airtable` | `airtable` | api.airtable.com |
| anthropic | `@n8n/n8n-nodes-langchain.lmChatAnthropic` `@n8n/n8n-nodes-langchain.anthropic` `@n8n/n8n-nodes-langchain.anthropicTool` | `anthropic-claude` | api.anthropic.com |
| brevo | `n8n-nodes-base.sendInBlue` `n8n-nodes-base.sendInBlueTool` `n8n-nodes-base.sendInBlueTrigger` | `sendinblue` | api.brevo.com api.sendinblue.com |
| calendly | `n8n-nodes-base.calendlyTrigger` | `calendly` | api.calendly.com |
| clever-cloud |  |  | api.clever-cloud.com |
| google-gemini-api | `@n8n/n8n-nodes-langchain.googleGemini` `@n8n/n8n-nodes-langchain.lmChatGoogleGemini` `@n8n/n8n-nodes-langchain.lmChatGoogleVertex` `@n8n/n8n-nodes-langchain.embeddingsGoogleVertex` | `gemini-ai` `google-vertex-ai` | generativelanguage.googleapis.com aiplatform.googleapis.com aiplatform.eu.rep.googleapis.com aiplatform.us.rep.googleapis.com |
| google-workspace | `n8n-nodes-base.gmail` `n8n-nodes-base.gmailTrigger` `n8n-nodes-base.gmailTool` `n8n-nodes-base.gmailHitlTool` `n8n-nodes-base.googleSheets` `n8n-nodes-base.googleSheetsTrigger` `n8n-nodes-base.googleDrive` `n8n-nodes-base.googleDriveTrigger` `n8n-nodes-base.googleDocs` `n8n-nodes-base.googleCalendar` `n8n-nodes-base.googleCalendarTrigger` `n8n-nodes-base.googleCalendarTool` `n8n-nodes-base.googleContacts` `n8n-nodes-base.googleContactsTool` `n8n-nodes-base.googleChat` | `google-sheets` `google-email` `google-drive` `google-docs` `google-calendar` `google-forms` `google-meet` | sheets.googleapis.com gmail.googleapis.com docs.googleapis.com people.googleapis.com chat.googleapis.com www.googleapis.com |
| hubspot | `n8n-nodes-base.hubspot` `n8n-nodes-base.hubspotTool` `n8n-nodes-base.hubspotTrigger` | `hubspotcrm` | api.hubapi.com |
| make |  |  | hook.eu1.make.com hook.eu2.make.com hook.us1.make.com hook.us2.make.com eu1.make.com eu2.make.com us1.make.com us2.make.com |
| microsoft-365 | `n8n-nodes-base.microsoftOutlook` `n8n-nodes-base.microsoftOutlookHitlTool` `n8n-nodes-base.microsoftExcel` `n8n-nodes-base.microsoftExcelTool` `n8n-nodes-base.microsoftExcelSharePoint` `n8n-nodes-base.microsoftExcelSharePointTool` `n8n-nodes-base.microsoftOneDrive` `n8n-nodes-base.microsoftOneDriveTool` `n8n-nodes-base.microsoftOneDriveTrigger` `n8n-nodes-base.microsoftTeams` `n8n-nodes-base.microsoftTeamsHitlTool` `n8n-nodes-base.microsoftSharePoint` `n8n-nodes-base.microsoftSharePointTool` `n8n-nodes-base.microsoftSharePointTrigger` `n8n-nodes-base.microsoftToDo` | `microsoft-email` `microsoft-excel` `microsoft-sharepoint` `microsoft-teams` `onedrive` `microsoft-to-do` | graph.microsoft.com login.microsoftonline.com outlook.office.com outlook.office365.com |
| mistral | `@n8n/n8n-nodes-langchain.lmChatMistralCloud` `@n8n/n8n-nodes-langchain.embeddingsMistralCloud` `n8n-nodes-base.mistralAi` `n8n-nodes-base.mistralAiTool` | `mistral-ai` | api.mistral.ai api.eu.mistral.ai api.us.mistral.ai |
| n8n | `n8n-nodes-base.n8n` `n8n-nodes-base.n8nTrigger` |  | app.n8n.cloud |
| notion | `n8n-nodes-base.notion` `n8n-nodes-base.notionTool` `n8n-nodes-base.notionTrigger` `@n8n/mcp-registry.notion` | `notion` | api.notion.com |
| openai | `@n8n/n8n-nodes-langchain.openAi` `@n8n/n8n-nodes-langchain.lmChatOpenAi` `@n8n/n8n-nodes-langchain.embeddingsOpenAi` `n8n-nodes-base.openAi` | `openai-gpt-3` | api.openai.com eu.api.openai.com |
| ovhcloud |  |  | eu.api.ovh.com |
| scaleway |  |  | api.scaleway.com api.scaleway.ai |
| slack | `n8n-nodes-base.slack` `n8n-nodes-base.slackTool` `n8n-nodes-base.slackTrigger` `n8n-nodes-base.slackHitlTool` | `slack` | slack.com hooks.slack.com |
| stripe | `n8n-nodes-base.stripe` `n8n-nodes-base.stripeTool` `n8n-nodes-base.stripeTrigger` `@n8n/mcp-registry.stripe` | `stripe` | api.stripe.com |
| supabase | `n8n-nodes-base.supabase` `n8n-nodes-base.supabaseTool` `@n8n/n8n-nodes-langchain.vectorStoreSupabase` `@n8n/mcp-registry.supabase` | `supabase` | supabase.co api.supabase.com |
| typeform | `n8n-nodes-base.typeformTrigger` | `typeform` | api.typeform.com |
| zapier |  |  | hooks.zapier.com |
