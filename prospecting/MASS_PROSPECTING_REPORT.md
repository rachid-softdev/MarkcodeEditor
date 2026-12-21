# Mass prospecting — 2026-12-21

- Baseline compagnies: 37500
- Après run: 42500
- **Nouveaux prospects: 5000** (insérés: 5000)
- Sources: {'crm_union_verified': 4975, 'directory_fepsem': 1, 'new_companies_61k': 3, 'directory_pros_visibilite': 1, 'new_companies_65k': 14, 'new_companies_burst2': 2, 'directory_seranking': 1, 'new_companies_bing_burst': 2, 'new_companies_59k': 1}
- Qualification heuristique: {'scored': 9086, 'qualified': 116, 'dropped': 9384, 'errors': 0}
- Enrichissement: {'enriched': 0, 'contacts_added': 0, 'emails_verified': 0, 'errors': 0}
- Statuts CRM totaux: {'qualified': 839, 'rejected': 41661}
- Contacts totaux: 0
- Snapshot: `prospects_mass_2026-12-21.csv` (5000 lignes)

Pipeline: pool annuaires partagé (+ Bing ICP en appoint) → qualification heuristique → enrichissement site (VERIFY_EMAILS=false). DRY_RUN inchangé: aucun email envoyé.
