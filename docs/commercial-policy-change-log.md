# Milebond — Commercial Policy Change Log

This log records owner-approved commercial policy changes.
Rules and approval requirements are defined in [`commercial-policy-change-control.md`](./commercial-policy-change-control.md).

| Change ID | Date | Previous policy | Approved policy | Reason | Affected pages | Owner approval reference | Implementation status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CP-2026-12-08-01 | 2026-12-08 | Conflicting sitewide statements: 3–8% / 3–4% fee references, USD 100 minimum, universal carton MOQ, 20-day free storage, inconsistent QC wording | Full Sourcing 8% below USD 5,000; 6% from USD 5,000 to USD 25,000 inclusive; 4% above USD 25,000; minimum USD 80/order. Order Management USD 50/order, flat, not per SKU or supplier. OEM / Private Label 8%–10%. Scenario-based MOQ: stock depends on stock and supplier conditions; logo generally around 100 units; some textile stock may be available from one piece; OEM depends on product, tooling, materials and process. QC: first production order 100%; repeat orders AQL 2.5; QC report with every managed order; special testing quoted separately. Warehousing: charges depend on duration, occupied space and additional operations; no universal 20-day, 15-day or unlimited free-storage promise. | Owner-directed global commercial policy enforcement to remove conflicting claims and lock one authoritative policy. | Sitewide: homepage, pricing, FAQ, all-services, how-it-works, service pages, product pages, solutions, blog commercial claims, translations, metadata, JSON-LD | Owner instructions: “P0 — GLOBAL COMMERCIAL POLICY ENFORCEMENT” (2026-12-08) and “P0.2 — TARGETED REMEDIATION & COMMERCIAL POLICY CHANGE LOCK” (2026-12-08) | Implemented. Core pages and targeted pages verified against production HTML. P0.2 clarifications awaiting independent owner review. |
| CP-2026-12-11-01 | 2026-12-11 | Repeat orders: AQL 2.5 sampling inspection. The Master Policy did not record Minor AQL 4.0 or the category defect-class acceptance limit, and QC page wording conflated the sampling level with CR 0 / MA 1.5 / MI 4.0 acceptance. | Repeat orders: Major AQL 2.5 / Minor AQL 4.0 sampling inspection. Category ICQ criteria apply a tighter defect-class acceptance of CR 0 / MA 1.5 / MI 4.0; this is an acceptance limit, not the repeat-order sampling level. AQL sampling does not mean zero defects. | Owner confirmed the category-level tightening is intentional and approved clarifying the sampling level versus the acceptance limit on the QC pages. | /services/quality-control/ and all 41 /services/quality-control/*/ category ICQ pages (hero note, sampling paragraph, FAQ card, FAQPage JSON-LD); PDP AQL tables unchanged | Owner instruction: “保留 1.5，澄清文案” (2026-12-11), following the confirmed repeat-order standards Major AQL 2.5 / Minor AQL 4.0 | Implemented locally in 813f54d2 (QC hub) and 1303bf2a (41 category pages). Not pushed or deployed; production still shows the previous wording. |

## Pending policy changes

None.

## Reviewed non-policy references

The following occurrences are historical, competitor or industry references. They are not Milebond current policy and must not be converted into current policy without owner approval:

- Competitor fee references in `blog/compare-yiwu-sourcing-agents/`.
- Third-party FX fee reference in `blog/diy-vs-agent-vs-sourcing-service-cost-comparison/`.
- Industry fee benchmark ranges in `blog/transparent-sourcing-service-fee-benchmark/`.
- Industry minimum-fee reference in `blog/how-to-buy-from-1688-without-agent/`.
- Historical transaction figures in case studies and historical blog examples.

## Remediation records (no policy change)

These records document enforcement of the existing approved policy. They are not new policy approvals.

| Record | Date | Scope | Result |
| --- | --- | --- | --- |
| REM-2026-12-08-01 | 2026-12-08 | Final P0 commercial consistency remediation: private-label blog, two related blog articles, blog index, Amazon brand management metadata/QC wording, private-label OEM QC wording, all-products QC wording | Conflicting claims removed or qualified; policy values unchanged. Awaiting independent review and deployment approval. See `docs/commercial-remediation-report.md`. |
