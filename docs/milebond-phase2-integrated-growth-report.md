# Milebond — Phase 2 Integrated Growth Report

- **Prepared:** 2026-12-11 (Asia/Shanghai)
- **Scope:** Europe/Australia market priority, search and page strategy, commercial-page links, F-05/F-06, conversion tracking, AI visibility readiness, technical QA
- **Branch:** `fix/audit-f01-f04`
- **Deployment:** **none** — nothing was pushed to `main`, force-pushed, or deployed

---

## A. Executive summary

### Main business bottleneck

Milebond has a broad, technically sound site and real US search exposure, but the commercial signal is weak where the business actually wins work: Europe and Australia. The site also had two measurable conversion gaps: an untracked homepage quote CTA and an unclear repeat-order AQL standard. Query-level and lead-level evidence is still missing, so the next constraint is measurement, not more pages.

### Why Europe and Australia are prioritized

The owner confirmed that current prospective customers and opportunities come from Europe and Australia, while US impressions have not produced customers. Priority therefore follows commercial evidence, not impression volume. Global positioning and US-oriented content remain intact.

### What was changed

| Area | Change | Commit |
|---|---|---|
| F-01–F-04 | Pricing fee caveat, Amazon client wording, case storage wording, `quote_cta_click` regex | `388529cb` |
| F-06 | QC hub “Repeat Order Inspection Standards” block; 41 category pages distinguish repeat sampling (Major AQL 2.5 / Minor AQL 4.0) from category acceptance (CR 0 / MA 1.5 / MI 4.0) | `813f54d2`, `1303bf2a` |
| Policy | Master Policy §3, change log `CP-2026-12-11-01`, `master-facts.json` aligned | `40291d14` |
| F-05 | Homepage hero primary CTA changed from `mailto:` to `#quote`; email retained as secondary | `14f1716c` |
| A-01 | Contextual service links in 4 case studies | `3599a999` |
| A-02 | `compare-yiwu-sourcing-agents` links to Supplier Verification and Product Sourcing | `4759996b` |
| A-03 | Supplier Verification → Product Sourcing/QC; EU compliance → QC/Product Development | `edc61a25` |
| Analysis | Market opportunity, query-page mapping, GA4 audit, AI visibility baseline | `081ef89f` |

### What remains blocked

- GSC query × page and landing-page × country exports (not available).
- GA4 property access, Enhanced Measurement settings, Key Event configuration and DebugView validation.
- AI platform access (ChatGPT, Gemini, Perplexity, Copilot).
- CRM or lead-source attribution.
- 390×844 mobile viewport validation (tool limitation; 376px width was tested with no overflow).

### Expected impact and limitations

The changes remove two conversion ambiguities and connect proof pages to the service chain. They make the homepage CTA measurable and the AQL standards consistent. They do **not** prove traffic, ranking or lead growth; those require the measurement access listed above and post-deployment observation.

---

## B. Market opportunity

Full analysis: [market-opportunity-europe-australia.md](./market-opportunity-europe-australia.md)

| Country | Impressions | Clicks | CTR | Avg. position | Priority |
|---|---:|---:|---:|---:|---|
| Australia | 26 | 3 | 11.54% | 21.77 | P1 — strongest commercial signal, small sample |
| United Kingdom | 124 | 1 | 0.81% | 37.61 | P1 — validate queries |
| Germany | 16 | 0 | 0.00% | Not supplied | P2 — diagnose |
| Netherlands | 7 | 0 | 0.00% | Not supplied | P3 — watch |
| Belgium | 6 | 0 | 0.00% | Not supplied | P3 — watch |
| United States | 1,699 | 2 | 0.12% | 38.66 | Observation only |

Evidence confidence is low for every country because the window is 28 days and the samples are small. The priority order is a business decision supported by directional search signals, not a demand forecast.

US finding: exposure is substantial relative to Europe but has not produced customers. The audit could not determine whether US impressions are informational, product-category or low-ranking commercial queries without a query-level export; no cause is claimed.

---

## C. Search and page strategy

Full mapping: [query-page-intent-analysis.md](./query-page-intent-analysis.md) and [query-page-intent-mapping.csv](./query-page-intent-mapping.csv)

### Mapping approach

Each cluster was assigned to the page whose role matches the intent: service pages for scope and conversion, solution pages for buyer type, product-category pages for product sourcing capability, blog pages for education, case studies for evidence.

### Intent conflicts

Only one evidence-backed candidate exists: Amazon sourcing has a solution page and an FBA blog. This is a commercial/informational split, not proven cannibalization. No other cannibalization claim is made.

### Pages improved

- `/` — hero CTA now opens the on-page quote form.
- 4 case studies — contextual links to Product Sourcing, QC, or Supplier Verification.
- `/blog/compare-yiwu-sourcing-agents` — links to Supplier Verification and Product Sourcing.
- `/services/supplier-verification-factory-audit` — links to Product Sourcing and QC.
- `/services/eu-compliance-guide` — links to QC and Product Development.
- `/services/quality-control/` and 41 category pages — AQL wording clarified; values unchanged.

### Pages deliberately left unchanged

| Page group | Reason |
|---|---|
| Homepage H1 and positioning | Already correct; business priority does not change the global positioning |
| Product, solution and other service pages | No specific evidence-backed gap in this cycle; avoid generic rewrites |
| PDP AQL tables | Business confirmed they are correct |
| Category ICQ values (CR 0 / MA 1.5 / MI 4.0) | Owner confirmed the tightening is intentional; only wording changed |
| Sitemap | No new public URLs created |
| Navigation, design, brand colors | No evidence requiring a design change |
| German pages | Only a DE homepage and DE kitting page; no query evidence to justify expansion |

---

## D. Implementation log

| File / URL | Exact change | Reason | Commit | Verification |
|---|---|---|---|---|
| `services/sourcing-fees-pricing.html` | Added complex/large-order fee caveat | Match homepage fee policy | `388529cb` | Source check; policy check |
| `services/amazon-brand-management.html` | “40+ brands scaled to repeat orders” → “40+ Amazon brand clients supported” | Avoid unverified scale claim | `388529cb` | Source check |
| `case-studies/glass-salt-pepper-shakers/index.html` | Removed “at no charge”; storage quoted per project | Avoid free-storage promise | `388529cb` | Source check |
| `assets/analytics.js` | `quote_cta_click` matches `#quote`, `/#quote`, query variants, absolute homepage URL | Complete CTA tracking | `388529cb` | Regex test; syntax check |
| `services/quality-control/index.html` | Hero tag, scope note, new “Repeat Order Inspection Standards” block | Clarify repeat AQL | `813f54d2` | Source check |
| 41 `services/quality-control/*/index.html` | Hero note, sampling paragraph, FAQ card, FAQPage JSON-LD clarified | Separate sampling level from category acceptance | `1303bf2a` | Template count check; fact check |
| `docs/commercial-policy-master.md`, change log, `docs/i18n/master-facts.json` | Recorded Major AQL 2.5 / Minor AQL 4.0 and category acceptance | Policy governance | `40291d14` | Fact check; JSON parse |
| `index.html` | Hero CTA `mailto:` → `#quote`; email link retained | Measurable, lower-friction lead path | `14f1716c` | Browser desktop PASS |
| 4 case studies | One contextual service link each | Connect proof to commercial path | `3599a999` | Source/link check |
| `blog/compare-yiwu-sourcing-agents/index.html` | Links to Supplier Verification and Product Sourcing | Connect comparison intent to services | `4759996b` | Source check |
| `services/supplier-verification-factory-audit.html` | Links to Product Sourcing and QC | Complete service chain | `edc61a25` | Source check |
| `services/eu-compliance-guide.html` | Links to QC and Product Development | Complete service chain | `edc61a25` | Source check |
| 5 analysis documents | Market, query mapping, GA4 audit, AI baseline | Evidence and measurement structure | `081ef89f` | Review |

No deployment, no push, no force-push, no merge to main.

---

## E. Conversion tracking

Full audit: [ga4-conversion-audit.md](./ga4-conversion-audit.md)

- `generate_lead` fires only after `res.ok && body.ok` (`quote-form.js` L227–L235).
- `form_submit_start` fires before the request (`quote-form.js` L197–L203).
- `quote_cta_click` now covers `#quote` and `/#quote` (`analytics.js` L104).
- Homepage hero CTA now produces a quote-form path instead of `email_click`.
- Fallback leads (`lead_fallback`) are not counted as `generate_lead`; reconcile with FormSubmit.
- `form_start` may duplicate GA4 Enhanced Measurement; not changed without evidence.
- `file_download` has no custom handler; GA4 may collect it automatically.
- Key Event status is **unverified**; the earlier summary showed zero, which is not proof of failure.
- Property `561869490` ↔ measurement ID `G-K14PJKDC9H` is **unverified**.
- DebugView validation was **not performed**.
- Country/landing-page/lead attribution is **not implemented**; GA4 can report geography and landing pages, but no CRM link exists.

---

## F. AI visibility

Full baseline: [ai-visibility-baseline.md](./ai-visibility-baseline.md)

- No ChatGPT, Gemini, Perplexity or Copilot test was performed. No mention, recommendation or citation result is claimed.
- Readiness is strong: AI crawler access, Organization schema, Service schema, FAQPage and explicit commercial facts.
- Partial: case evidence, Person author schema, third-party citations, claim safety.
- A 15-prompt EU/AU buyer set and recording template are ready for a tester with platform access.
- The Phase 1 organic proxy (one query) is not an AI measurement and is not used as one.

---

## G. Technical QA

| Check | Result |
|---|---|
| `node scripts/check-facts.mjs` | 0 errors, 8 pre-existing historical/competitor warnings |
| `node scripts/check-snippets.js` | Passed |
| `git diff --check` | Passed |
| JSON-LD blocks parsed | 401, all valid |
| Modified local pages | All returned HTTP 200 on a temporary local server |
| Production link destinations | 5 service URLs returned HTTP 200 |
| Homepage hero CTA (desktop) | PASS — button links to `#quote`, click lands on form, email link present, no console errors |
| Mobile width | 376px tested: no horizontal overflow; 390×844 viewport not available in the tool |
| AQL wording | 41 pages × 4 occurrences + hub; values unchanged |
| Analytics syntax | `node --check assets/analytics.js` passed |
| Unrelated files committed | None; audit report, inventory CSV and screenshots remain untracked |
| Deployment | None |

Git state: branch `fix/audit-f01-f04`, local commits on top of `origin/main` (`30990e7d`), not pushed. The remote has no `fix/audit-f01-f04` branch, and the local upstream is `origin/main`; a bare `git push` would target main. This is why no push was attempted.

---

## H. Remaining priorities

| Priority | Task | Evidence needed |
|---|---|---|
| P1 | Export GSC query × page × country (AU, UK, DE, NL, BE) | GSC access |
| P1 | Confirm GA4 property mapping and Key Event status; run DebugView | GA4 admin access |
| P1 | Reconcile `lead_fallback` submissions with FormSubmit records | FormSubmit/CRM access |
| P2 | Review AU/UK commercial queries and map them to the intended service pages | Query export |
| P2 | Add country/landing-page fields to lead records if technically supported | Form/CRM design |
| P2 | Diagnose DE queries before any German service-page pilot | GSC DE data |
| P3 | Run the AI visibility prompt set | Platform access |
| P3 | Investigate wood/bamboo QC and factory-visit PDF queries | Page-filtered GSC data |
| P3 | Review case-study evidence links and Person author schema | Business evidence and approval |

No page creation, translation or URL consolidation is recommended before P1 measurement is available.

---

## I. Growth scorecard baseline

### Confirmed from available data

| Metric | Baseline | Source |
|---|---|---|
| AU organic clicks (28 days) | 3 | GSC country totals |
| AU organic impressions (28 days) | 26 | GSC country totals |
| UK organic clicks (28 days) | 1 | GSC country totals |
| UK organic impressions (28 days) | 124 | GSC country totals |
| DE organic impressions (28 days) | 16 | GSC country totals |
| NL organic impressions (28 days) | 7 | GSC country totals |
| BE organic impressions (28 days) | 6 | GSC country totals |
| US organic impressions (28 days) | 1,699 | GSC country totals |
| Site-wide non-China sessions (GA4, earlier summary) | 405 | Phase 1 analysis |
| `generate_lead` (earlier summary) | 6 | Phase 1 analysis; country split unavailable |

### Not measurable in this cycle

| Metric | Why |
|---|---|
| Qualified European B2B leads | No lead-source or qualification data |
| Qualified Australian B2B leads | No lead-source or qualification data |
| Target-country non-brand commercial impressions | No query/page export; brand vs non-brand not separable |
| Target-country commercial clicks by landing page | No landing-page × country export |
| Commercial landing-page engagement | No GA4 export |
| Successful lead submissions by country | No country split; fallback path not linked to success |
| Qualified lead rate | No qualification data |
| Quote opportunities | No CRM stage data |
| AI recommendation rate | No platform access |
| Official website citation rate | No platform access |

No targets are invented. The next baseline update requires the P1 measurement access above.
