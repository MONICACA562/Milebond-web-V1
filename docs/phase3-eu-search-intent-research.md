# Phase 3 — European Search Intent Research & Website Alignment

**Prepared:** December 2026
**Companion plan:** `.trae/documents/milebond-phase3-eu-intent-alignment_plan.md`
**Historical baseline:** `docs/milebond-gsc-ga4-diagnostic-20261212.md` (GSC 1–29 Nov 2026: 3,449 impr / 16 clicks / 0.46% CTR / avg pos 20.65)
**Positioning guardrail:** China Sourcing & Procurement Partner. Not narrowed to low-MOQ, kitting, assembly, private-label or Amazon-only.

---

## 1. Data provenance & caveats

All figures in this document come from **saved GSC UI exports on disk**, not live API pulls and not estimates.

- **Primary export (3 months):** `milebond.com-Performance-on-Search-2026-12-12.xlsx` — Search type = Web, date range **2026-09-10 → 2026-12-09**, **no country filter**. Parsed to CSVs with English headers: `query, clicks, impressions, ctr, position`.
  - 331 queries / 214 pages / 135 countries.
- **Historical US-filtered export (2026-10-20, country = 美國):** confirms the US = supplier-verification + Amazon clusters at poor ranks (pos 56–90). Used for context only; US is out of Phase-3 scope.
- **No UK / AU / DE-filtered query exports were saved.** Per-country query attribution is therefore **inferred from country totals + page/query clusters, not measured**. Re-exporting GSC filtered by country is recommended as a parallel, non-blocking follow-up (see §10).

### GSC thresholding — do not cross-sum dimensions

GSC privacy thresholds hide low-volume query clicks. In this export **every query-dimension row shows 0 clicks**, while page- and country-dimension clicks are reliable. Query-dimension impressions (~1,501 summed) and page-dimension impressions (~6,730 summed) do not reconcile and must never be added together. **Treat query clicks as "not disclosed", never as zero real clicks.** All country/page click and CTR figures below come from their own dimension and are reliable.

---

## 2. Country signal (3 months, 2026-09-10 → 2026-12-09)

Sorted by impressions; European and comparator markets highlighted.

| Country | Clicks | Impr | CTR | Avg pos | Read |
|---|---|---|---|---|---|
| 🇺🇸 United States (obs.) | 3 | 2,450 | 0.12% | 42.1 | Largest volume, worst CTR — out of scope this phase |
| 🇧🇷 Brazil | 0 | 1,000 | 0% | 7.9 | Low-position anomaly, not target |
| 🇷🇺 Russia | 0 | 310 | 0% | 8.4 | Not target |
| 🇬🇧 **United Kingdom** | **1** | **216** | **0.46%** | **45.8** | Largest European market by volume, but invisible (pos 46) |
| 🇧🇩 Bangladesh | 1 | 208 | 0.48% | 8.0 | Not target |
| 🇮🇳 India | 2 | 172 | 1.16% | 22.2 | Not target |
| 🇦🇷 Argentina | 0 | 159 | 0% | 9.4 | Not target |
| 🇨🇳 China | 25 | 111 | 22.5% | 9.0 | Brand/direct, not European buyer |
| 🇦🇺 **Australia** | **4** | **43** | **9.3%** | **27.8** | **Best converting market — small sample but clear demand** |
| 🇩🇪 **Germany** | **0** | **31** | **0%** | **32.5** | German-language intent exists (see §4); thin evidence |
| 🇳🇱 Netherlands | 0 | 21 | 0% | 13.1 | EU tail |
| 🇫🇷 France | 0 | 20 | 0% | 26.3 | EU tail |
| 🇮🇹 Italy | 0 | 10 | 0% | 16.8 | EU tail |
| 🇪🇸 Spain | 0 | 9 | 0% | 26.0 | EU tail |
| 🇧🇪 Belgium | 0 | 9 | 0% | 15.9 | EU tail |
| 🇸🇪 Sweden | 0 | 7 | 0% | 4.1 | Tiny sample; likely long-tail/brand, not commercial |
| 🇨🇭 Switzerland | 0 | 3 | 0% | 7.7 | Tiny sample |
| 🇮🇪 Ireland | 0 | 3 | 0% | 16.7 | Tiny sample |
| 🇦🇹 Austria | 0 | 3 | 0% | 20.0 | Tiny sample |

**Takeaways:**
- **UK is the volume opportunity** (216 impr) but ranks ~46 with 0.46% CTR — effectively invisible. The demand exists; the site does not meet it.
- **Australia converts best** (9.3% CTR on 43 impr) — the strongest qualified-buyer signal in the dataset. Small absolute numbers, but directionally clear.
- **Germany has impressions but no clicks** (31 impr, pos 32.5). A German-language query (`kitting und versand`) does appear in the query list (§4), so the DE pilot is reaching some searchers, but commercial German queries are absent.
- Several small EU markets show low positions (Sweden 4.1, Switzerland 7.7) on tiny impression counts — these are almost certainly long-tail or brand queries, not commercial demand. Do not over-interpret.

---

## 3. Page performance (3 months)

Top pages by impressions (page dimension — reliable clicks/CTR):

| Page | Clicks | Impr | CTR | Avg pos | Note |
|---|---|---|---|---|---|
| `/downloads/milebond-factory-visit-checklist.pdf` | 0 | 1,057 | 0% | 6.35 | **Ranks page 1 but earns 0 clicks — snippet/asset problem** → N1 |
| `/blog/how-to-find-reliable-china-suppliers-avoid-scams/` | 6 | 994 | 0.6% | 26.0 | Top content performer |
| `/services/quality-control/wood-bamboo-products/` | 0 | 909 | 0% | 6.22 | **Top-10 rank, 0 clicks** — left untouched (don't break what ranks) |
| `/products/arts-crafts` | 2 | 396 | 0.51% | 63.1 | Product-category SEO (separate workstream) |
| `/products/pet-supplies` | 0 | 222 | 0% | 65.4 | Product-category SEO |
| `/solutions/for-amazon-ecommerce-sellers` | 0 | 180 | 0% | 58.7 | Amazon cluster ranks poorly |
| `/blog/how-to-verify-1688-suppliers/` | 0 | 158 | 0% | 13.7 | 1688 cluster (good rank) |
| `/blog/1688-payment-without-chinese-bank/` | 1 | 148 | 0.68% | 16.8 | 1688 cluster (good rank) |
| `/products/beauty-tools` | 0 | 117 | 0% | 60.9 | Product-category SEO |
| `/blog/how-to-source-products-from-china-for-amazon-fba/` | 2 | 114 | 1.75% | 60.0 | Amazon content |
| `/` (homepage) | 22 | 104 | 21.2% | 6.9 | Brand traffic — left untouched this phase |
| `/services/supplier-verification-factory-audit` | 2 | 38 | **5.26%** | 27.3 | **Strong CTR when seen** — commercial page works; needs more impressions |
| `/services/kitting-assembly` | 0 | 23 | 0% | 61.4 | Kitting page under-exposed |

**Core commercial pages are under-exposed:** `product-sourcing` (8 impr), `for-wholesalers-importers` (16), `sourcing-fees-pricing` (11), `eu-compliance-guide` (5), `/de/` (10). These are the pages that convert — they are simply not being seen.

**The 0-click top-10 anomaly:** the factory-visit-checklist PDF (pos 6.35, 1,057 impr, 0 clicks) and wood-bamboo QC page (pos 6.22, 909 impr, 0 clicks) both rank on page 1 but convert nothing. For the PDF this is the classic "ranks but the SERP doesn't earn the click" problem — a PDF has no compelling title/meta snippet. **N1 builds an HTML landing page with a strong title/meta + inline checklist + CTA to capture those impressions**, while leaving the PDF at its URL so its existing ranking is not disturbed.

---

## 4. Query intent clusters (3 months)

Representative queries, impressions and average position (query dimension — **impressions & position reliable; clicks hidden by thresholding, shown as 0**).

### 4.1 Amazon / FBA sourcing — largest volume, worst ranks
| Query | Impr | Pos |
|---|---|---|
| china sourcing for amazon sellers | 57 | 78.2 |
| amazon product sourcing china | 48 | 83.5 |
| amazon fba sourcing agent china | 36 | 76.3 |
| fba china sourcing | 30 | 84.5 |
| amazon fba china | 7 | 9.4 |

Milebond ranks on pages 8–9 for the highest-volume commercial cluster. This is a US-heavy cluster (out of scope for active optimisation this phase), but the `/solutions/for-amazon-ecommerce-sellers` page (180 impr, pos 58.7) is the correct destination and is left intact.

### 4.2 Supplier verification / vetting — mixed ranks, good CTR when seen
| Query | Impr | Pos |
|---|---|---|
| china supplier verification | 51 | 65.3 |
| how to find reliable suppliers in china | 34 | 70.5 |
| how to find reliable chinese suppliers | 33 | 64.8 |
| how to avoid scam suppliers in china | 22 | 26.9 |
| verified supplier sourcing china | 11 | 70.6 |
| trusted supplier china | 11 | 66.6 |
| verify chinese supplier | 7 | 68.7 |
| china supplier vetting | 5 | 20.0 |
| china supplier verification service for buyers | 4 | 70.8 |

The supplier-verification **service page** earns 5.26% CTR at pos 27.3 when seen — the page converts; it just needs more impressions. The **blog** (`how-to-find-reliable-china-suppliers-avoid-scams`, 994 impr, 6 clicks) captures the informational top of funnel. A3 verified the service page's title/meta/CTA already target this intent well, so no change was made (conservative — don't break a healthy CTR). Contextual links from the blog to the service page are in place.

### 4.3 Product-category wholesale — large volume, invisible
`wholesale art supplies` (49, pos 85.8), `bulk art supplies` (45, 80.4), `wholesale diy craft supplies` (38, 66.5), `makeup tools wholesale` (20, 66.1), `dog toy wholesale` (17, 71.8), plus many pet/beauty/craft variants — all ranking pos 60–90. These map to `/products/...` category pages. Product-category SEO is a **separate workstream** (deferred); Phase 3 does not optimise category pages.

### 4.4 1688 payment — the content win (ranks top 10–20)
| Query | Impr | Pos |
|---|---|---|
| do i need a chinese bank account to pay 1688 suppliers | 9 | 7.3 |
| 1688 cross border pay | 8 | 23.0 |
| how to pay 1688 without alipay | 8 | 17.6 |
| pay 1688 suppliers | 8 | 23.6 |
| 1688 payment methods | 5 | 15.2 |
| how to pay on 1688 | 11 | 16.6 |

These rank well (pos 7–23) and the 1688 blogs already link to `/services/order-management` and `/services/supplier-verification-factory-audit` (A8 verified). This is the strongest existing content-to-commercial funnel; left intact.

### 4.5 Kitting — including German-language intent
| Query | Impr | Pos |
|---|---|---|
| kitting und versand | 10 | 45.7 |
| e-commerce kitting china | 8 | 81.9 |

A German-language query (`kitting und versand`) appears in the dataset — direct evidence that German-speaking buyers search this term and land (or nearly land) on Milebond. The `/de/services/kitting-assembly` page exists and is reciprocal-hreflang-linked with the EN page (A6 verified). A7 sharpened the DE title/meta to target "kitting und versand / Kommissionierung & Versand", and the data-driven language switcher renders a direct EN↔DE link (the registry marks kitting-assembly live in both locales).

### 4.6 QC checklists — top-10 rank, 0 clicks
The wood-bamboo QC page (pos 6.22) and several QC category pages (paper-boxes pos 6.66, plastic-film pos 6.05, plastic-tools pos 6.7) rank top-10 but earn 0 clicks. These are left untouched — they rank, and rewriting titles risks losing the rank. This is a snippet/intent issue, not a ranking issue, and is out of Phase-3 scope.

### 4.7 AI / SGE-style queries
Long-question and Boolean-style queries are present in the list (e.g. "do i need a chinese bank account to pay 1688 suppliers" pos 7.3, "how to avoid scam suppliers in china" pos 26.9). These are well-suited to AI-overview extraction because they are question/answer shaped. The blog content already answers them; no change needed, but the new N1 FAQPage schema (§5) adds FAQ structured data for the checklist intent.

---

## 5. The critical gap — zero country-qualified commercial queries

Across all 331 queries in the 3-month export, **none** of the highest-intent European commercial terms appear:

- `china sourcing agent uk` / `sourcing agent uk`
- `china sourcing agent australia` / `australia china sourcing`
- `sourcing agent deutschland` / `china beschaffung agentur`
- `china procurement partner`

The site is **invisible** for the exact queries a European importer types when ready to buy. UK buyers generate 216 impressions but at pos 45.8 — they are finding Milebond only for broad/long-tail terms, never for the commercial head term. This is the core strategic gap Phase 3 addresses: strengthening the commercial pages (A1, A2, A4) so they can rank for these terms over time, and adding the UK/Europe/Australia relevance signals buyers expect (A2 body copy), without making false local-office claims.

---

## 6. Competitor & SERP findings (UK / AU / DE)

- **UK competitors** lead with "UK-based / British-owned" and dedicated country landing pages. Milebond cannot claim a UK office, but A2 makes the UK/Europe/Australia relevance explicit in copy and links.
- **AU competitors** lead with "Melbourne support" / DDP shipping. Milebond cannot claim AU stock or a local office; the AU opportunity is served by English commercial pages + the strong 9.3% CTR signal already present.
- **DE competitors** lead with a local German office + DACH / Amazon FBA specialisation. Milebond's DE pilot (`/de/`) is a diagnose-only presence this phase; evidence (31 impr, 0 clicks) is too thin to justify translating full service pages (N2 deferred).
- **Yiwu direct competitors:** `kshsourcing.com` uses the exact phrase **"China Sourcing Agent & Procurement Partner"**; `silkreach.com` explicitly targets **"European businesses"**. Milebond's approved positioning ("China Sourcing & Procurement Partner") is differentiated by multi-category, multi-SKU, multi-supplier coordination — which A1/A2 reinforce.
- **Fee market norm:** published sourcing-agent fees run **5–10%** of order value. Milebond's 8/6/4% (min USD 80) + USD 50 managed order is competitive and is now framed as transparent/itemized (A4 meta + body), with market-norm context added to the fees page.

---

## 7. Decision-stage → page mapping (summary)

| Decision stage | Buyer question | Best existing page | Phase-3 action |
|---|---|---|---|
| Problem / need awareness | "Can I trust this Chinese supplier?" | blog (supplier-scams) → service | A3 verified; A8 links intact |
| Solution comparison | "What does a sourcing partner do / cost?" | `/services/product-sourcing`, `/solutions/for-wholesalers-importers`, `/services/sourcing-fees-pricing` | A1, A2, A4 (title/meta/body) |
| Supplier risk removal | "Verify the factory before I pay" | `/services/supplier-verification-factory-audit` | A3 verified; N1 checklist landing |
| Execution | "Kit / consolidate / ship my order" | `/services/kitting-assembly`, `/services/warehousing-shipping` | A6 cross-links |
| Compliance | "Will this clear EU customs?" | `/services/eu-compliance-guide` | A5 broadened from "kits" to "imports from China" |
| Germany | German-language kitting/beschaffung | `/de/`, `/de/services/kitting-assembly` | A7 title/meta sharpening |
| Free resource | "Factory visit checklist" | PDF (ranks, 0 clicks) | **N1: new HTML landing page** |

---

## 8. Improvements implemented on branch `phase3/eu-intent-alignment`

All changes keep the title / og:title / twitter:title and meta-description / og:description / twitter:description consistent. `node scripts/check-facts.mjs` reports **0 errors** after every batch.

| ID | File | Change |
|---|---|---|
| A1 | `services/product-sourcing.html` | Title/meta → "China Product Sourcing & Procurement Partner for Importers"; H1 + "from our base in Yiwu" |
| A2 | `solutions/for-wholesalers-importers.html` | Title/meta → "China Sourcing for Wholesalers, Importers & Distributors"; adds UK/Europe/Australia relevance paragraph + contextual links to product-sourcing & supplier-verification |
| A3 | `services/supplier-verification-factory-audit.html` | Verified — title/meta already target intent with healthy 5.26% CTR; contextual links to product-sourcing & QC present. **No change** (conservative) |
| A4 | `services/sourcing-fees-pricing.html` | Title/meta → "China Sourcing Agent Fees & Pricing"; adds market-norm (5–10%) context + transparent/itemized framing in hero body |
| A5 | `services/eu-compliance-guide.html` | Title/meta/H1 broadened from "imported kits" to "imports from China" |
| A6 | `services/kitting-assembly.html` | Fixed stale language-switcher hints (DE page does exist); added contextual link to warehousing-shipping; verified reciprocal hreflang EN↔DE |
| A7 | `de/index.html`, `de/services/kitting-assembly.html` | Sharpened DE title/meta for "China-Beschaffung / Sourcing Agent" and "Kitting und Versand / Kommissionierung & Versand"; fixed stale DE language-switcher hint. User-reviewed and approved before publish |
| A8 | (blogs) | Verified — 1688-payment blog → order-management; verify-1688 blog → supplier-verification; supplier-scams blog → supplier-verification + QC in conclusion. **No change needed** |
| N1 | `china-factory-visit-checklist/index.html` (new) | HTML landing page: strong title/meta, inline 68-question checklist (faithful to the PDF), PDF download, CTA to factory audit, FAQPage JSON-LD. Added to `sitemap.xml`; supplier-verification checklist hook now links here. PDF left untouched at its URL |

### Deferred (out of Phase-3 scope)
- **N2** German product-sourcing page — thin evidence (31 DE impr, 0 clicks).
- **N3** dedicated UK/European-buyers page — A2 covers the same intent; a country-qualified landing page should wait for UK-filtered GSC query confirmation.
- Homepage changes (21% CTR brand traffic).
- Product-category page optimisation (arts-crafts / pet / beauty — separate SEO workstream).
- Rewriting the wood-bamboo QC page title (ranks pos 6.22 — don't break what ranks).

---

## 9. Constraints honoured

- Positioning unchanged: **China Sourcing & Procurement Partner** — not narrowed.
- **No** claims of local UK/AU/DE offices, local stock, customs guarantees, or EU certifications. "aus Yiwu, China" (DE meta) and "from our base in Yiwu" (EN) are truthful.
- Fee framing uses site-approved language "itemized / no hidden costs" (the site's own `pricing-copy.json` describes the fee as a commission rate, so "no commissions" is avoided).
- No fabricated data; GSC dimensions are never cross-summed; query clicks are treated as thresholded (not real zeros).
- No deploy / merge / push without explicit approval.
- German copy was proposed for user review and approved before publishing (A7).

---

## 10. Recommended next step (non-blocking)

Re-export GSC **filtered by country** (UK, Australia, Germany) for the same 3-month window. This would convert the inferred per-country attribution in §2–§4 into measured query→page data, and would confirm (or rule out) building N2 (DE product-sourcing) and N3 (UK/European-buyers landing page). This is a parallel action that does not block shipping the Phase-3 branch.
