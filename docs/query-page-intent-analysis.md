# Milebond — Query-to-Page Intent Analysis

- **Prepared:** 2026-12-11
- **Companion file:** [query-page-intent-mapping.csv](./query-page-intent-mapping.csv)
- **Data windows:** GSC 2026-11-11–2026-12-08; GA4 2026-11-11–2026-12-10
- **Status:** structural analysis. Query-level performance was not available.

---

## 1. Method

1. Read the existing page inventory and Phase 1 audit.
2. Group buyer intent into commercial procurement, supplier/risk, product development/customization and order execution.
3. Map each cluster to the page whose responsibility matches that intent, using the site's existing page roles:
   - service pages = service scope and conversion;
   - solution pages = buyer type and procurement scenario;
   - product category pages = product-category sourcing capability;
   - blog pages = educational intent;
   - case studies = execution evidence.
4. Record the current ranking URL only where the Phase 1 audit or the Phase 2 brief provides evidence.
5. Mark every unknown as unknown. No query volume, CTR, position or landing-page attribution is invented.

---

## 2. Data limitations

| Missing data | Consequence |
|---|---|
| GSC query × page export | Cannot confirm which query maps to which URL |
| GSC landing-page × country export | Cannot confirm which page earns AU/UK/DE impressions |
| GA4 country/landing-page/event export | Cannot connect sessions or leads to countries |
| Keyword volumes | No demand estimates or prioritization by volume |
| CRM lead source fields | Cannot attribute qualified leads to query or page |

The mapping is therefore a **structural intent map**, not a performance diagnosis.

---

## 3. Known signals from the Phase 1 audit and Phase 2 brief

| Signal | Current URL | Interpretation |
|---|---|---|
| Amazon sourcing queries | `/solutions/for-amazon-ecommerce-sellers` and an FBA blog | Commercial solution page plus informational blog; keep the split |
| Supplier verification queries | Verification blog and `/services/supplier-verification-factory-audit` | Blog ranks for informational intent; service page is the commercial destination |
| Wholesale art supplies | `/products/arts-crafts` | Product-category page is the only match; verify whether intent is wholesale or retail |
| Dog toy wholesale | `/products/pet-supplies` | Product-category page is the only match |
| Kitting queries | `/services/kitting-assembly` | Service page is the correct destination |
| Wood/bamboo QC | `/services/quality-control/wood-bamboo-products/` | High-impression checklist; investigate queries before modifying |
| Factory visit checklist PDF | `/downloads/milebond-factory-visit-checklist.pdf` | Download asset earns impressions; needs page-filtered query analysis |

These are the only query-to-page signals with evidence. Other clusters in the CSV are marked `Unknown`.

---

## 4. Structural findings

### 4.1 Clear responsibility separation

- Service, solution, product-category, blog and case-study pages have distinct jobs in the inventory.
- No duplicate page responsibilities were found in Phase 1.
- Supplier verification URLs continue to resolve to `/services/supplier-verification-factory-audit`.

### 4.2 Intent conflicts: only one evidence-backed candidate

Amazon sourcing has both a solution page and an FBA blog. This is a commercial/informational split, not necessarily cannibalization. It becomes a problem only if both rank for the same commercial query and the blog displaces the solution page. That cannot be confirmed without query × page data.

No other cannibalization claim is made.

### 4.3 Missing coverage

| Cluster | Gap | Action |
|---|---|---|
| Importer/wholesaler sourcing (EU/AU) | No dedicated English page beyond the solution page | Keep the solution page; validate queries before creating anything new |
| Germany commercial sourcing | Only a DE homepage and DE kitting page | Diagnose DE queries before translating service pages |
| Australia | No country page | Do not create one; English commercial pages are the entry point |
| Factory visit checklist PDF | Download asset has no HTML landing context | Analyze page-filtered queries before adding a landing page |

### 4.4 Internal-link support

Phase 2 added the approved contextual links:

- A-01: four case studies now link to the service they demonstrate.
- A-02: `compare-yiwu-sourcing-agents` links to Supplier Verification and Product Sourcing.
- A-03: Supplier Verification links to Product Sourcing and QC; the EU compliance guide links to QC and Product Development.

These links support the intended commercial destinations without exact-match anchor stuffing.

---

## 5. Unresolved questions

1. Which queries produce the 124 UK impressions and the 26 Australian impressions?
2. Which landing pages earn the DE, NL and BE impressions?
3. Is the wood/bamboo QC page ranking for category-specific inspection queries or for broader QC queries?
4. Does the factory visit checklist PDF rank for queries that should have an HTML landing page?
5. Are Amazon sourcing impressions commercial or informational, and which URL ranks?
6. Do product-category pages (art supplies, pet supplies) rank for wholesale intent or retail intent?

Each question requires a GSC query × page export. Until then, no page targeting should be changed on assumption.

---

## 6. Recommended next actions

| Priority | Action | Evidence needed |
|---|---|---|
| P1 | Export GSC query × page × country for the 28-day window | GSC API/UI export |
| P1 | Export GA4 landing page × country × event | GA4 exploration/export |
| P2 | Review AU and UK commercial queries and match them to `/services/product-sourcing`, `/solutions/for-wholesalers-importers`, `/services/quality-control/` | GSC query data |
| P2 | Review DE queries and landing pages; decide on a German pilot | GSC DE query/page data |
| P3 | Review wood/bamboo QC and PDF queries | GSC page-filtered queries |

No new pages, redirects or URL consolidation changes are recommended in this cycle.
