# Mass Prospecting Report - Consolidated (2027-01-01) - MarkcodeEditor

## Consolidation complète des prospects

- Run ID: `consolidated_2027-01-01`
- Mode: `DRY_RUN=true` - aucun email envoyé, aucun contact/draft ajouté.
- Snapshot consolidé: `prospects_mass_2027-01-01_consolidated.csv` (144294 domaines uniques, `contact_email` vide).
- Entreprises CRM avant restauration historique: 80558
- Domaines restaurés depuis l'historique git: 58736
- Ajouts d'autres runs après restauration: 5000
- Total consolidé dans le CRM: 144294
- Contacts: 0; drafts: 0; événements: 94294
- Source: union de tous les snapshots commités dans l'historique du projet + données CRM existantes (y compris les 5 558 prospects Global10 validés).
- Contrôles: domaines uniques, `contact_email` vide, contacts/drafts inchangés.

### Statuts

- new: 65000
- qualified: 36236
- discovered: 24676
- rejected: 18382

### Sources principales

- crm_union:PromptBearer: 48833
- crm_union_verified: 25086
- crm_pb_fresh: 25011
- directory_discovery: 21576
- crm_union:AI-Career-Agent: 13262
- directory_local: 1324
- domainsproject_br_global10: 1290
- domainsproject_uk_exp_global10: 1149
- domainsproject_de_global10: 660
- new_companies_49k: 346
- domainsproject_nl_exp_global10: 341
- domainsproject_co_global10: 332
