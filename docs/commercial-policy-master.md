# Milebond — Master Commercial Policy

Status: authoritative for every public page, language version, FAQ, metadata and structured-data block.
Last updated: 2026-12-11.
Owner: Business owner.

This document is the single source of truth for Milebond's current standard commercial policies.
When any page, translation, FAQ answer, JSON-LD block or metadata conflicts with this document, the page is wrong and must be corrected. Historical case studies may record the prices of a completed past transaction, but those figures must be labelled as historical and must not be presented as current standard pricing.

Shared machine-readable configuration: `data/pricing-policy.json` (fees, QC, warehousing, MOQ).
Standardised copy blocks: `content/pricing-copy.json`.
Internal fact registry: `docs/i18n/master-facts.json`.

---

## 1. Fee policy

### 1.1 Full Sourcing

| FOB product value | Rate |
| --- | --- |
| Below USD 5,000 | 8% |
| USD 5,000 to USD 25,000 inclusive | 6% |
| Above USD 25,000 | 4% |

- Minimum service charge: **USD 80 per order** (not USD 100).
- Boundary conditions: exactly USD 5,000 is in the 6% tier; exactly USD 25,000 is in the 6% tier; above USD 25,000 is in the 4% tier.
- The fee is calculated **per order**, not per SKU or per supplier.
- The commission base is FOB product value. International freight, duties, destination taxes, DDP third-party costs, third-party laboratory testing and other separately listed non-product costs are excluded.

### 1.2 Order Management

- Standard Managed Order fee: **USD 50 per order**.
- Do not charge USD 50 per SKU or per supplier.
- Do not describe this service using a 3–4% or 3–8% commission model.
- Complex or unusually large projects may require a separate quotation, agreed in writing before work starts.

### 1.3 OEM / Private Label

- Current commission range: **8%–10%** of FOB product value.
- Outdated OEM references of 3–8% must not be published.
- OEM customization does not share one MOQ for every product.
- Tooling, mould development, samples, logo setup and special testing are quoted separately according to project requirements.

### 1.4 Additional services

Factory audits, samples, warehousing, kitting and assembly, special inspection, DDP freight and other additional requirements are quoted separately according to actual project scope. Published audit fee: USD 200 in Zhejiang, USD 300 in Guangdong.

### 1.5 Claims that must not be published

- A flat 3–8% sourcing fee.
- A 3–4% general Order Management fee.
- A USD 100 Full Sourcing minimum charge.
- Any current pricing description that conflicts with the values above.

Historical case studies that describe an actual past transaction may keep their historical figures only when the page clearly labels them as historical. They must not be read as the current standard policy.

### 1.6 Business proof and numerical claims

Approved company facts:

- Warehouse: **1,000+ sqm** in the Yiwu–Jinhua area.
- Amazon brands served: **40+ cumulatively**, always described as cumulative brands served, never as active clients or as a ranking.
- Team supply-chain experience: **10+ years**, never described as the age of the company.

Do not publish any of the following unless the owner has approved a verifiable source:

- A 50+ brand count.
- An 800 sqm warehouse.
- Invented repeat-order quantities or percentages (for example an “8,731 repeat-order products / 72%” statistic).
- Invented inspection pass rates, first-pass rates or zero-defect rates.
- Unsupported cost-saving percentages, rating changes, return-rate reductions or other customer outcomes.

A historical customer case may contain project-specific facts, but those facts must be clearly labelled as historical/project-specific and must not become a general commercial guarantee. Aggregate statistics may not be inferred from a single case.

### 1.7 Inspection-stage wording

Incoming inspection, during-production inspection, assembly inspection, final inspection and loading supervision are operational stages, not automatic inclusions in every order. Published descriptions must state that the applicable stages are agreed per project. A fixed “three-stage” or “six-step” label must not be used to imply that every managed order automatically receives every possible inspection stage.

---

## 2. MOQ policy

MOQ must always be tied to the applicable purchasing scenario.

### 2.1 In-stock products

MOQ depends on available inventory and supplier selling conditions. Do not promise that every product can be purchased from one carton or one piece.

### 2.2 Logo customization

- General reference: approximately 100 units.
- Actual MOQ depends on product type, printing method, material and supplier.
- Textile products may sometimes be sourced from one piece where stock and supplier conditions permit.

### 2.3 OEM / custom product development

MOQ depends on tooling, materials, production processes, factory requirements and product complexity. No universal OEM MOQ may be published.

### 2.4 Bundle sets / kitting

Distinguish four separate quantities:

1. Purchasing MOQ for individual components.
2. Logo customization MOQ.
3. Assembly and packaging requirements.
4. Final set MOQ.

A component's low MOQ must not be presented as the guaranteed MOQ of the final customized set.

### 2.5 Prohibited universal claims

- All products start from one carton.
- All custom products start from 100 pieces.
- Every bundle set has the same MOQ.

---

## 3. QC policy

- First production order: **100% inspection**.
- Repeat orders: **Major AQL 2.5 / Minor AQL 4.0 sampling inspection**.
- Category ICQ criteria apply a **tighter defect-class acceptance** of CR 0 / MA 1.5 / MI 4.0. This is the acceptance limit for the category, not the repeat-order sampling level.
- A QC report is included with every managed order.
- Specialized laboratory testing, certification testing and additional inspection requirements are quoted separately where applicable.
- AQL sampling does not mean zero defects.
- Repeat orders do not automatically receive 100% inspection.
- Not every product receives every possible test.
- Generic three-stage QC descriptions must not contradict the inspection policy above.
- Incoming inspection, assembly inspection and final pre-shipment inspection are not interchangeable.

Kitting and assembly pages must explain incoming component inspection, BOM-based assembly and final product/packaging inspection within the actual service scope.

---

## 4. Warehousing policy

1. No universal fixed number of free storage days may be promised.
2. Warehousing fees are determined by storage time, occupied space and additional operations.
3. A 15-day free-storage statement may be used only as a clearly qualified operational proof point for a specific project, never as a universal contractual guarantee.
4. The former 20-calendar-day promise must not be published.
5. Free consolidation storage must never be presented as unlimited free warehousing.
6. Temporary consolidation storage and long-term storage must be clearly distinguished.
7. No new free-storage guarantees may be created.

---

## 5. Page responsibilities

Do not turn every page into a copy of the Pricing page.

- Pricing (`/services/sourcing-fees-pricing`): authoritative fee explanation and payment conditions.
- Product Sourcing: product sourcing, stock purchasing, supplier quotations and customization MOQ.
- Order Management: supplier coordination, procurement execution and the USD 50 per-order fee.
- Private Label / OEM: product customization, development, tooling and the 8%–10% commission.
- Quality Control: inspection standards and reporting.
- Warehousing & Shipping: storage conditions, duration and additional operations.
- Kitting & Assembly: multi-supplier coordination, incoming inspection, BOM assembly and packaging.
- FAQ: concise answers consistent with this policy.
- How It Works: operational process, linking to the relevant policy pages.

Each page keeps its own customer problem, scope, search intent and conversion objective.

---

## 6. URL and index rules

- The canonical pricing page is `/services/sourcing-fees-pricing`. `/pricing` is a 301 alias to it.
- Retired or merged URLs are 301-redirected in `_redirects` and must not appear in `sitemap.xml`.
- No redirected, removed or noindexed URL may remain in the XML sitemap.
- `noindex` must not be used as a substitute for correcting inaccurate content.
- Historical case studies stay published when they have independent value, but their transaction figures must be labelled as historical.

---

## 7. Conflict prevention hierarchy

1. `docs/commercial-policy-master.md` (this file).
2. `data/pricing-policy.json` and `content/pricing-copy.json`.
3. Individual page content and translations.
4. Historical pages and historical case records.

Changes to this policy require explicit owner approval under `docs/commercial-policy-change-control.md`.
Approved changes are recorded in `docs/commercial-policy-change-log.md`.

Rules:

- The Master Policy takes precedence for current standard commercial policies.
- Update the conflicting page, its translations, metadata, FAQ and structured data together.
- Do not preserve an outdated statement merely because it is already online.
- Do not invent exceptions or new commercial policies.
- Do not silently change this policy based on a single customer case or a new page draft.
- If a change needs an owner decision, keep the existing confirmed policy, do not publish the disputed alternative, and record the open item in the implementation report.
- Every new commercial claim must be checked against this document before publication.

---

## 8. Validation

Run:

```bash
node scripts/check-facts.mjs
```

The checker reports file and line for outdated commercial claims, flags whether a match is a current claim or a historical/competitor reference, and verifies the shared policy values, sitemap entries and translation coverage.

Automated coverage includes:

- Order Management never carries a current percentage fee.
- Full Sourcing always uses 8% / 6% / 4% with a USD 80 per-order minimum.
- OEM / Private Label always uses 8%–10%.
- No universal one-carton, first-carton or single-carton MOQ guarantee exists in published copy.
- No universal 20-day free-storage guarantee exists in published copy.
- First-order QC is 100%; repeat orders use Major AQL 2.5 / Minor AQL 4.0 sampling; category ICQ criteria apply a tighter CR 0 / MA 1.5 / MI 4.0 acceptance limit; every managed order includes a QC report; AQL sampling is not described as zero defects.
- Invented aggregate statistics, first-pass rates, one-month free-storage promises, 800 sqm warehouse claims and 50+ brand counts are blocked sitewide.
- A universal six-step / six-stage QC promise is blocked; inspection stages must be scoped per project.
- Every published page has exactly one canonical declaration.
- Every JSON-LD block parses and retains `@context` / `@type`.
- Canonical tags, redirects and sitemap entries remain consistent.
