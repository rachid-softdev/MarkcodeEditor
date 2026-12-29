# Mass prospecting — 2026-12-29

- Baseline compagnies: 25000
- Après run: 30000
- **Nouveaux prospects: 5000** (insérés: 5000)
- Sources: {'crm_union_verified': 1004, 'crm_union:PromptBearer': 2522, 'directory_discovery': 326, 'crm_union:AI-Career-Agent': 994, 'directory_local': 47, 'crm_union:AIAgentPlatform': 16, 'new_companies_bing_burst': 1, 'crm_union:DataPresent': 2, 'crm_union:AIFoodPlatform': 12, 'crm_union:Kindify': 9, 'crm_union:DemoFlow': 11, 'crm_union:Conformeo': 9, 'crm_union:IA_Stylist': 4, 'crm_union:Datallem': 3, 'crm_union:Folia': 5, 'crm_union:AutoSaasBuilder': 5, 'new_companies_burst2': 1, 'directory_seo_annuaires': 2, 'new_companies_65k': 3, 'directory_webstratege': 2, 'crm_union:OptionA': 1, 'crm_union:CorrectAI': 5, 'directory_expert': 3, 'crm_union:AIVideoClipping': 5, 'new_companies_49k': 1, 'crm_union:EchoRoom': 3, 'new_companies_61k': 2, 'crm_union:fitforge': 2}
- Qualification heuristique: {'scored': 4720, 'qualified': 4705, 'dropped': 295, 'errors': 0}
- Enrichissement: {'enriched': 0, 'contacts_added': 0, 'emails_verified': 0, 'errors': 0}
- Statuts CRM totaux: {'qualified': 27839, 'rejected': 2161}
- Contacts totaux: 0
- Snapshot: `prospects_mass_2026-12-29.csv` (5000 lignes)

Pipeline: pool annuaires partagé (+ Bing ICP en appoint) → qualification heuristique → enrichissement site (VERIFY_EMAILS=false). DRY_RUN inchangé: aucun email envoyé.
