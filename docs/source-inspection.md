# LOHYRA source inspection — Batch 02

## Screen ID Register V1.1
- Workbook sheets: Screen ID Register, Module Summary, Read Me, Document Notes.
- 132 IDs across 11 modules.
- 26 title cells are placeholders in the source register (PRO-01–PRO-16 and INV-01–INV-10); the master design handoff provides grouped provider responsibilities and investor responsibilities.
- Workbook marks INV-01–INV-10 pending screen-by-screen approval, while the 26 Nov 2026 Master Website Design Handoff marks all 132 IDs design-approved. The project record also states CHAT 00 approved investor screens. This source-status conflict is preserved, not silently rewritten.
- Traceability JSON preserves each ID and original register status. Implemented frontend mappings are explicitly limited to the first public/discovery batch.

## Reference ZIP: bestjob.framer.website-html
- Static Framer-export style package with `index.html`, `styles.css`, image assets and font files (84 archive entries).
- Visual themes found in CSS: dark teal `#192c2e`, teal `#368886`, deep teal `#004643`, mint `#e6f1f0`, lime `#c5e99f`; typography includes Reddit Sans and Hanken Grotesk.
- Homepage pattern: large hero/search, category cards, feature/benefit blocks, job/service cards, process steps, team and closing CTA.
- Adapted only the visual ideas (teal/mint palette, generous cards, clear hero and category navigation). Job portal copy, job listings, stats, team identities, testimonials and non-LOHYRA features were not reused.
- The supplied ZIP is a visual reference, not an approved product architecture.

## Master Website Design Handoff V1.0
- 132 IDs and 11 modules; public search filters include category, locality, price, availability, experience and skills; comparison maximum two.
- Public website responsibilities PUB-01–PUB-08 are on pages 7–8; provider/hirer responsibilities pages 8–9; global rules pages 4–6.
- Exact additional localities, service-specific field schema, some edge-case policies and final design-system details remain pending. This batch uses Kukatpally only and clearly labelled fictional sample cards.
- Current CHAT 00 directives supersede legacy registration/login/favourites implementation expectations: Demo Mode Only; no favourites; no public account registration or password login.
