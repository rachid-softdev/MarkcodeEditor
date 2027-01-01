# Mass Prospecting Report - Global10 (2026-12-26) - MarkcodeEditor

## Run Global10 fresh TLD pools

- Run ID: `global10_2026-12-26`
- Mode: `DRY_RUN=true` - no emails sent, no contacts/drafts added, no enrichment, no email verification.
- Source: shared Global10 strictly validated fresh agency set (DomainsProject country/TLD pools; strict DNS + HTTP 2xx real-HTML validation, homepage context audit, residual + manual false-positive purge, valid ISO2 countries, unique final host aliases).
- Snapshot: `prospects_mass_2026-12-26_global10.csv` (5558 unique domains, contact-free: blank `contact_email`, no email or phone patterns in text fields).
- CRM import: 5558 new companies imported; contacts 0 -> 0; drafts 0 -> 0; sent drafts 0.
- Pre-import CRM companies: 75000; post-import CRM companies: 80558 (5558 new; external concurrent delta 0).
- Pre-import checks: zero overlap with live CRM, all prior project snapshots, and project text history.

### Final import sources

- domainsproject_br_global10: 1290
- domainsproject_uk_exp_global10: 1149
- domainsproject_de_global10: 660
- domainsproject_nl_exp_global10: 341
- domainsproject_co_global10: 332
- domainsproject_au_exp_global10: 234
- domainsproject_ro_global10: 165
- domainsproject_ca_exp_global10: 156
- domainsproject_it_exp_global10: 154
- domainsproject_mx_global10: 128
- domainsproject_ar_global10: 117
- domainsproject_hu_global10: 114
- domainsproject_cl_global10: 111
- domainsproject_tr_global10: 88
- domainsproject_cz_global10: 87
- domainsproject_vn_global10: 65
- domainsproject_ch_exp_global10: 58
- domainsproject_us_exp_global10: 46
- domainsproject_it_global10: 44
- domainsproject_id_global10: 41
- domainsproject_at_exp_global10: 39
- domainsproject_be_exp_global10: 37
- domainsproject_se_exp_global10: 34
- domainsproject_pl_global10: 26
- domainsproject_dk_exp_global10: 21
- domainsproject_sk_global10: 21

### Controls

- Imported countries represented: 55 (valid ISO2 only; no UN/blank).
- Snapshot rows embed strict DNS + HTTP validation metadata in CRM discovered events (run_id `global10_2026-12-26`).
- All snapshot rows are unique, contact-free (`contact_email` blank), and absent from all prior project snapshots and project text history.
- No contacts, drafts, enrichment, email verification or sends were performed.
