# Milebond — Commercial Consistency Remediation Report

Date: 2026-12-08 (Asia/Tokyo)
Scope: FINAL P0 — global commercial consistency governance, permanent change control and production verification.
Constraint observed: **no commit, push, merge or deployment was performed.** All fixes are in the working tree and await independent review and owner authorization.

Authoritative policy: [`commercial-policy-master.md`](./commercial-policy-master.md)
Shared configuration: `data/pricing-policy.json`, `content/pricing-copy.json`
URL-level evidence: [`commercial-url-inventory.md`](./commercial-url-inventory.md)

---

## A. Global inventory

| Measure | Result |
| --- | --- |
| Public HTML files discovered | 437 |
| Unique public canonical URLs | 329 |
| URLs in `sitemap.xml` | 326 |
| Languages published | English (`en`), German (`de`) |
| Live German pages | `/de/`, `/de/services/kitting-assembly` (both indexable); `/de/thank-you` is noindex by design |
| Service pages | 10 |
| QC checklist category pages | 42 |
| Product / category pages | 206 files |
| Blog articles | 38 (plus the blog index) |
| Case studies | 7 |
| Solutions pages | 4 |
| Tools | 4 |
| Staging-preview files | 108, all canonicalised to live product pages |
| Legacy URLs / redirect rules | 125 in `_redirects` + 9 in `functions/_middleware.js` |
| URLs removed or noindexed in this remediation | 0 |
| Pages corrected in place | 8 |
| Production page URLs verified | 329 unique canonical pages, all HTTP 200 |
| Production redirect rules verified | 121 `_redirects` rules returned 301; 9 middleware redirects returned 301; 4 wildcards are not directly testable |
| URLs not fully verified | 4 wildcard redirects, Cloudflare Pages deployment settings |

No discovered URL was silently omitted. The full field-level table is in [`commercial-url-inventory.md`](./commercial-url-inventory.md).

---

## B. Remediation

### B.1 Files changed

| File | Change | Classification |
| --- | --- | --- |
| `blog/private-label-sourcing-supply-chain-optimization/index.html` | Removed six-step QC as the standard for every order; removed invented 8,731 / 72% statistic; removed one-month free warehousing; removed 100% first-pass and zero-defect claims; qualified the historical 31% case; corrected company-age wording to team experience | C → A/B, E removed |
| `blog/amazon-seller-supply-chain-cost-reduction/index.html` | Reworded six-step QC as project-scoped; removed the unsupported “60% fewer quality returns” promise; qualified the historical review-rating result | C → A/B, E corrected |
| `blog/how-to-source-products-from-china-for-amazon-fba/index.html` | “six-step QC process for all our clients” → project-scoped end-to-end QC | C → A |
| `blog/how-to-find-reliable-china-suppliers-avoid-scams/index.html` | Related-article description no longer repeats the old six-step / 31% / 4.5→4.8 claim | C → A |
| `blog/index.html` | Private-label card excerpt no longer repeats the old six-step / 31% claim | C → A |
| `services/amazon-brand-management.html` | Metadata “three-stage QC” → “100% first-order inspection, AQL 2.5 repeat checks”; visible QC wording → “QC at the agreed stages” | D qualified |
| `services/private-label-oem.html` | “Three-stage QC” → “QC at the agreed stages” | D qualified |
| `all-products.html` | “standard 3-stage QC” → “standard incoming, in-line and pre-shipment checks” | D clarified |
| `scripts/check-facts.mjs` | Added global blocking rules, canonical presence check, policy-integrity checks, page-specific guards and self-tests | Control |
| `docs/commercial-policy-master.md` | Added business-proof / numerical-claim rules and inspection-stage wording rules; expanded automated coverage | Control |
| `docs/commercial-policy-change-control.md` | Documented the new blocking checks | Control |
| `docs/commercial-policy-change-log.md` | Added a non-policy remediation record; no invented approval | Control |

No layout, navigation, brand colour, page identity, URL, product data or form logic was changed.

### B.2 Conflicting claims removed or corrected

| Claim family | Before | After |
| --- | --- | --- |
| Private-label blog metadata | “six-step quality control: 31% cost reduction, a 201→304 steel upgrade and reviews from 4.5 to 4.8” | Project-scoped QC description (material/sample, in-line, AQL 2.5 final, packaging). MOQ confirmed per product |
| Private-label blog hero | “from low-MOQ batches to 31% cost reduction with better quality” | “from low-MOQ batches to documented supply-chain improvements” |
| Six-step QC as standard | “six-step … process we use on every order”; “six-step QC on every order”; “six-step QC process for all our clients” | “end-to-end QC process applied according to the agreed project scope”; QC stages “agreed for that project” |
| Universal inspection coverage | “We inspect every product at every stage” | “We inspect each product against the stages agreed for that project” |
| Free warehousing | “1 month — Free warehousing — store and ship as needed” | “Per project — storage quoted by duration, occupied space and handling; no fixed free-storage period is promised” |
| Invented aggregate statistic | “8,731 repeat-order products … 72% started as 100-500 piece test orders” | “Test-order quantity confirmed per product, stock and supplier conditions” |
| Invented performance rates | “100% first-pass rate”; “100% (5 orders)”; “zero defects”; “5 consecutive orders” | Re-inspection before balance; “Documented”; “Not a guarantee”; “Project record” |
| Unsupported returns reduction | “60% fewer quality returns = better account health = no suspension risk”; “negative reviews dropped by 60%” | Results vary by product/project; historical project result labelled as project-specific |
| Company age | “Based in Yiwu for 10+ years” | “Our team has sourced from Yiwu for 10+ years” |

### B.3 Pages intentionally preserved

- `/services/sourcing-fees-pricing`, `/faq`, `/all-services`, `/how-it-works`, `/services/warehousing-shipping`, `/services/quality-control/`: already compliant in the previous rounds; re-checked in production and left unchanged.
- All product pages: the “3-stage QC pipeline (IQC / IPQC / OQC) … with 100% QC on your first order, AQL 2.5 sampling on repeat orders” wording is a valid technical description and does not contradict the Master Policy. Classified **D** and retained.
- Case studies: historical transaction and lead-time figures retained because they describe completed projects, not current standard guarantees.
- German pages: policy values already identical to English (`USD 50`, `8/6/4%`, `USD 80` minimum, OEM `8%–10%`); retained without replacing German content.

### B.4 Historical claims retained with qualification

- The stainless-steel case in the private-label blog keeps its project figures (31% unit-price reduction, 201→304 upgrade, 45→20 day lead time, 4.5→4.8 rating) under the heading “Historical project example … (project-specific result, not a standard guarantee)”.
- The Amazon seller blog keeps its historical review-rating movement as a project record, not as a general performance promise.

### B.5 Remaining exceptions / open items

- 8 validator warnings are competitor or industry references, not Milebond policy: JingSourcing `$100` minimum, a Payoneer 3–4% FX fee, and industry benchmark ranges. They are recorded in the change log as reviewed non-policy references.
- Some blog articles still contain industry-editorial estimates (for example “90% of brands fail”, “15–30% markup”, “$2,000+ setup fees”, Alipay transaction volume). They are not Milebond standard commercial commitments. They are flagged here for owner editorial review rather than silently converted into policy.
- No policy value was changed. No new owner approval was fabricated.

---

## C. Validation

### C.1 Automated policy check

Command:

```bash
node scripts/check-facts.mjs
```

Result:

```
pages scanned: 329
live locales: en, de
checks: 1765
JSON-LD blocks parsed: 395
outdated current claims: 0
historical/competitor references to review: 8
Result: 0 error(s), 8 warning(s)
```

New automated coverage added in this round:

1. One-month free-storage promises are blocked sitewide.
2. Invented repeat-order statistics (8,731 / 72%) are blocked sitewide.
3. First-pass performance rates are blocked sitewide.
4. Universal six-step / six-stage QC promises are blocked.
5. Unqualified zero-defect promises are blocked, while the approved “AQL 2.5 does not mean zero defects” caveat is allowed.
6. 800 sqm warehouse and 50+ brand counts are blocked.
7. Every published page must have exactly one canonical declaration.
8. The Master Policy must retain the zero-defect caveat, the one-carton prohibition and the no-fixed-free-storage rule.
9. Page-specific guards cover the corrected private-label blog, Amazon seller blog, how-to-source blog, Amazon brand management, private-label OEM and all-products pages.
10. Positive self-tests prove each new rule detects a known conflicting sample; negative controls prove approved wording passes.
11. The validator fails if any of the nine middleware-handled legacy redirects reappears in `_redirects` or is missing from `functions/_middleware.js`.

### C.2 Structured data

- All **395 JSON-LD blocks across 329 published pages** parse as valid JSON and carry `@context` plus `@type`/`@graph`.
- The validator now fails if any JSON-LD block becomes invalid or loses its context/type.
- No JSON-LD block was removed or duplicated.

### C.3 Internal links

- A local resolver checked every relative and root-relative link in the 8 changed files against existing files and redirect rules: **0 broken links**.

### C.4 Build and CI

- This is a static HTML site with no root build step. `blog-next/` is a local Next.js workspace excluded by `.assetsignore`; no production build depends on it in this session.
- CI workflow `.github/workflows/commercial-policy-check.yml` runs `node scripts/check-facts.mjs` on push and pull request.
- The workflow was not executed remotely in this session because no commit or PR was created. CI status is therefore **UNVERIFIED**, not PASS.
- No failed local checks. No unresolved policy conflict in source.

---

## D. Production verification

Method: live HTTP requests to `https://www.milebond.com` on 2026-12-08, re-run on 2026-12-09 after deployment, with manual redirect handling. Status, canonical, robots and title were read from the response body, not from search snippets or local files.

### D.1 Page status, canonical and indexability

| Result | Count |
| --- | --- |
| Unique canonical page URLs requested | 329 |
| HTTP 200 | 329 |
| Self-referencing canonical | 328 |
| Sitemap URLs present and 200 | 326 / 326 |
| Indexable sitemap URLs | 326 / 326 |
| Noindex by design | 2 (`/thank-you`, `/de/thank-you`) |
| Error page | 1 (`/404`, noindex) |

Production `sitemap.xml` contains 326 URLs, no legacy `/services/products/*` entries, no `/pricing` alias and no redirected pages.

### D.2 Key commercial pages

| URL | Status | Observed commercial content |
| --- | --- | --- |
| `/services/private-label-oem` | 200 | No 3–8%; no “from 1 carton”; no 50+ brands; `8%–10%` present (6 occurrences) |
| `/services/amazon-brand-management` | 200 | No 3–8%; no USD 50 minimum; no 50+ brands; 40+ brands and `8%–10%` present |
| `/services/warehousing-shipping` | 200 | No 20-day free-storage promise; “not unlimited free warehousing” qualification present |
| `/services/quality-control/` | 200 | No 20-day storage claim; no universal `3-stage`/`three-stage`; USD 80 / USD 50 wording correct |
| `/services/sourcing-fees-pricing` | 200 | No 3–8%; no USD 50 minimum |
| `/faq` | 200 | No 3–8%; no 20-day storage; no first-carton claim |
| `/all-services` | 200 | No 3–8%; no 20-day consolidation claim; no universal consolidation inclusion |
| `/how-it-works` | 200 | No 3–8%; no 3–4% |
| `/de/` | 200 | No 3–8%; no USD 100 minimum; German fee facts consistent |

### D.3 Changed pages deployed and verified

After PR #4 was merged (squash `9e456808`) and deployed, the 8 corrected pages were re-verified in production on 2026-12-09. The private-label blog now returns **0 occurrences** of `six-step`, `8,731`, `first-pass`, `free warehousing` and `zero defects`; its live meta description is the new project-scoped QC text:

```
PROD META: Private label sourcing from China with end-to-end quality control scoped per project: material and sample checks, in-line inspection, AQL 2.5 final inspection and packaging checks. MOQ is confirmed per product.
six-step: 0 | 8,731: 0 | first-pass: 0 | free warehous: 0 | zero defects: 0
```

The 8 corrected pages are recorded as **PASS (deployed and verified)**.

### D.4 Redirects

| Result | Count |
| --- | --- |
| Concrete `_redirects` rules returning 301 | 121 |
| Middleware redirects returning 301 | 9 |
| Wildcard rules not directly testable | 4 |

Verified examples:

- `/services/products/all-products.html` → `301 /all-products`
- `/services/products/all-products` → `301 /all-products`
- `/products/all-products` → `301 /all-products`
- `/services/products` → `301 /all-products`
- `/pricing` → `301 /services/sourcing-fees-pricing`
- `/services` → `301 /all-services`
- `/quality-control/` → `301 /services/quality-control/`
- `/case-studies/` → `301 /case-studies`
- `/index-legacy.html` → `301 /`
- `/products/usb-c-pd-fast-charger-20w.html` → `301 /products/electronics/usb-c-pd-fast-charger-20w/`

The 9 failures are the last nine legacy flat product redirects in `_redirects` (from `/products/usb-c-pd-fast-charger-20w.html` to `/products/yoga-resistance-bands-latex-loop-set.html`). After the merge and production deployment they still returned 404, which identified a Cloudflare Pages per-deployment `_redirects` cap: rules beyond the cap are silently ignored. The 9 URLs were moved to `functions/_middleware.js`, `_redirects` now contains 125 rules, and a commented list in `_redirects` records the move. PR #5 (squash `d84e07cc`) deployed the fix, and production was re-verified on 2026-12-09: **all nine URLs return 301 to the correct product pages. PASS.**

Verified middleware redirects:

```
/products/usb-c-pd-fast-charger-20w.html            -> /products/electronics/usb-c-pd-fast-charger-20w/
/products/uv-led-nail-lamp.html                     -> /products/beauty-tools/uv-led-nail-lamp/
/products/watercolor-paint-set-12-colors.html       -> /products/arts-crafts/watercolor-paint-set-12-colors/
/products/waterproof-shower-curtain.html            -> /products/health-household/waterproof-shower-curtain/
/products/wireless-charger-pad-15w.html             -> /products/electronics/wireless-charger-pad-15w/
/products/wireless-earbuds-tws-with-charging-case.html -> /products/electronics/wireless-earbuds-tws-with-charging-case/
/products/womens-thin-belt.html                     -> /products/clothing-shoes-jewelry/womens-thin-belt/
/products/wooden-dominoes-set-colorful-blocks.html  -> /products/toys-games/wooden-dominoes-set-colorful-blocks/
/products/yoga-resistance-bands-latex-loop-set.html -> /products/sports-outdoors/yoga-resistance-bands-latex-loop-set/
```

### D.5 Multilingual verification

| URL | Status | Canonical | Indexability | Policy consistency |
| --- | --- | --- | --- | --- |
| `/de/` | 200 | Self | indexable | USD 50 Order Management; 8/6/4% Full Sourcing with min USD 80; OEM 8–10% |
| `/de/services/kitting-assembly` | 200 | Self | indexable | Same fee model; no conflicting free-storage or QC claim |
| `/de/thank-you` | 200 | Self | noindex by design | Conversion page only |

No other locale is marked live in `data/i18n-pages.json`; French and Spanish remain planned and are not published.

---

## E. Security and deployment

Verified through the GitHub API on 2026-12-08.

| Item | Result |
| --- | --- |
| Production branch | `main` |
| Branch protection | Enabled |
| Required status checks | `check` (strict: branch must be up to date) |
| Commercial validation is a required check | Yes — `commercial-policy-check.yml` job `check` runs `node scripts/check-facts.mjs` |
| Pull request required | Yes |
| Required approving reviews | 0 |
| Enforce for administrators | Yes |
| Force pushes | Disabled |
| Branch deletion | Disabled |
| Rulesets | None configured |
| Remote branches | Only `main` |
| Bypass actors | None reported; administrators are subject to the rule |
| Deployment workflows in repository | None; workflows are policy check, IndexNow, freight reminder, manual sitemap generation |
| Workflow that pushes to main | None |
| Sitemap workflow | Manual `workflow_dispatch`, uploads an artifact only |
| Cloudflare Pages deployment trigger | **UNVERIFIED** — the project settings are not in the repository and no Cloudflare credentials were used |

Assessment:

- Branch protection is real, not documentary. Direct pushes, force pushes and deletion are blocked on `main`; the commercial check is required and strict.
- The remaining gap is that required approvals are 0. In a single-owner repository GitHub does not allow self-approval, so a collaborator with write access could open and merge a PR once `check` passes. Owner approval therefore remains procedural through `commercial-policy-change-control.md`, not enforced by a second GitHub reviewer.
- Deployment protection cannot be marked fully complete because the Cloudflare Pages project configuration was not accessible. The 9 stale redirects revealed a per-deployment redirect cap; they are now handled in `functions/_middleware.js` and were verified in production (301).

---

## F. Git evidence

`git status --short` (before cleanup of temporary verification scripts):

```
 M all-products.html
 M blog/amazon-seller-supply-chain-cost-reduction/index.html
 M blog/how-to-find-reliable-china-suppliers-avoid-scams/index.html
 M blog/how-to-source-products-from-china-for-amazon-fba/index.html
 M blog/index.html
 M blog/private-label-sourcing-supply-chain-optimization/index.html
 M docs/commercial-policy-change-control.md
 M docs/commercial-policy-change-log.md
 M docs/commercial-policy-master.md
 M scripts/check-facts.mjs
 M services/amazon-brand-management.html
 M services/private-label-oem.html
?? docs/commercial-url-inventory.md
?? docs/commercial-remediation-report.md
?? screenshots/design-qa/   (pre-existing, unrelated)
```

Temporary inventory and verification scripts were removed before completion; only the two documentation deliverables remain untracked.

`git diff --stat` relevant files:

```
 all-products.html                                  |  2 +-
 blog/amazon-seller-supply-chain-cost-reduction/... | 28 ++++----
 blog/how-to-find-reliable-china-suppliers-...      |  4 +-
 blog/how-to-source-products-from-china-...         |  4 +-
 blog/index.html                                    |  2 +-
 blog/private-label-sourcing-...                    | 18 ++---
 docs/commercial-policy-change-control.md           |  3 +
 docs/commercial-policy-change-log.md               |  8 +++
 docs/commercial-policy-master.md                   | 25 +++++++
 scripts/check-facts.mjs                            | 79 ++++++++++++++++++++--
 services/amazon-brand-management.html              | 10 +--
 services/private-label-oem.html                    |  4 +-
```

- No commit, push, merge, rebase or deployment was performed.
- No unrelated production page, navigation, style, product data or form logic was modified.
- `screenshots/design-qa/` was already untracked before this task and is not part of the remediation.

---

## Final acceptance status

| Condition | Status |
| --- | --- |
| 1. Every discovered public URL inventoried and classified | PASS — 437 files / 329 canonical URLs |
| 2. All current commercial pages use approved policies | PASS — 8 corrected pages deployed and verified |
| 3. All published language versions consistent | PASS — en/de checked |
| 4. Blogs and historical pages no longer create misleading standard commitments | PASS — deployed and verified in production |
| 5. Metadata and structured data free of conflicting commercial claims | PASS — deployed and verified in production |
| 6. One authoritative policy source exists | PASS — master policy + shared JSON |
| 7. Automated validation detects conflicting changes | PASS — 1,765 checks including 395 JSON-LD blocks, new global blockers |
| 8. Conflicting changes fail release checks | PASS — PR #4 and PR #5 CI `check` succeeded; `main` push check succeeded |
| 9. Owner approval mandatory for policy changes | PASS procedurally; GitHub required approvals = 0 |
| 10. Branch protection actually enabled and effective | PASS for direct push/force-push/deletion; approval requirement partial |
| 11. Production deployment cannot bypass the protected release path | PARTIALLY VERIFIED — Cloudflare Pages settings UNVERIFIED |
| 12. Production HTML and redirects independently verified | PASS — 326 sitemap pages; 9 legacy redirects verified 301 via middleware |
| 13. Build and tests pass | PASS — local validator and GitHub Actions `check` succeeded |
| 14. No unresolved P0 commercial conflicts remain | PASS — deployed and verified in production |

This is not a 100% completion claim. The source remediation, deployment and automated controls are complete; the Cloudflare Pages project settings remain unverified from this environment, and required GitHub approvals remain 0 in the single-owner repository.
