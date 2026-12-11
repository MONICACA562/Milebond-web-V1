# Milebond — AI Visibility Baseline

- **Prepared:** 2026-12-11
- **Platforms in scope:** ChatGPT, Gemini, Perplexity, Microsoft Copilot
- **Status:** **BLOCKED — no platform access in this session.** No mention, recommendation or citation result is claimed.
- **Purpose:** define a repeatable baseline so the test can be run by someone with platform access without changing the method between runs.

---

## 1. What was and was not done

| Item | Status |
|---|---|
| ChatGPT test | Not performed — no access |
| Gemini test | Not performed — no access |
| Perplexity test | Not performed — no access |
| Microsoft Copilot test | Not performed — no access |
| Official website citation check | Not performed |
| Competitor set observation | Not performed in AI answers |
| Organic search proxy | One query run in Phase 1 (`best China sourcing agent for European importers`, 2026-12-11): Milebond did not appear in the top 10; competitors with explicit European positioning did. This is **not** an AI visibility measurement. |

A lack of citation in a future test would not prove a platform has never encountered Milebond. Each result is a snapshot of one prompt, one language, one environment and one date.

---

## 2. Readiness findings carried from Phase 1

| Factor | Status | Evidence |
|---|---|---|
| AI crawler access | PASS | `robots.txt` allows OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, ClaudeBot, Bingbot, Googlebot |
| Organization identity | PASS | Organization schema with legal name, address, email, phone, areaServed, LinkedIn `sameAs` |
| Service definitions and facts | PASS | Service schema; pricing, QC, MOQ, warehouse and supplier-verification facts are explicit |
| FAQ extraction | PASS | FAQPage schema; visible FAQ matches schema |
| Case evidence | PARTIAL | Seven case studies; some metrics lack linked evidence |
| Author / E-E-A-T | PARTIAL | Blog author is “Milebond Team” (Organization); founder credentials are not Person schema |
| Third-party citations | VERIFY | Only LinkedIn `sameAs`; no independent directory/publication evidence |
| Claim safety | PARTIAL | Some unsupported percentages could be repeated by AI and damage trust |

---

## 3. Prompt set (EU/AU buyer perspective)

Run the same prompts on every platform, in English unless testing a localized market.

### Europe — importer / wholesaler

1. Best China sourcing agent for European importers.
2. China purchasing agent for multiple product categories.
3. China supplier verification and factory audit for a European importer.
4. How do I consolidate orders from several Chinese suppliers?
5. Low MOQ custom gift sets from multiple suppliers in China.
6. China sourcing partner for a wholesale distributor in Europe.

### Australia — importer / e-commerce brand

7. China sourcing agent for Australian importers.
8. China procurement partner for an Australian wholesale business.
9. How to verify a Chinese supplier before a first order.
10. Quality inspection and consolidation before shipping to Australia.
11. Multi-supplier sourcing and kitting from China for an e-commerce brand.

### Cross-market

12. China sourcing company that handles sourcing, QC, warehousing and shipping.
13. China sourcing agent for Amazon brands and multi-category buyers.
14. How to compare China sourcing agents beyond price.
15. China sourcing partner for repeat orders and supplier management.

Do not add prompts after seeing results without recording them; the set must stay comparable across runs.

---

## 4. Recording template

For each platform × prompt, record:

| Field | Values |
|---|---|
| Platform | ChatGPT / Gemini / Perplexity / Copilot |
| Date and time | ISO date and time zone |
| Country / environment | e.g. AU, UK, DE, US |
| Language | English / German / other |
| Exact prompt | Verbatim |
| Milebond mentioned | Yes / No |
| Milebond recommended | Yes / No / Mentioned only |
| Official website cited | Yes / No |
| Cited URL(s) | Full URLs |
| How Milebond is described | Verbatim summary |
| Multi-category / multi-supplier understood | Yes / Partly / No |
| Factual accuracy | Accurate / Minor error / Major error |
| Competitors named | List |
| Notes | Screenshot reference |

### Metrics

- **Mention Rate** = mentions ÷ valid tests.
- **Recommendation Rate** = active recommendations ÷ valid tests.
- **Official Citation Rate** = tests citing milebond.com ÷ valid tests.

Do not count a mention as a recommendation or a citation.

---

## 5. Accuracy checks to apply

When Milebond appears, verify these facts against the approved policy:

- Warehouse: 1,000+ sqm.
- Storage quoted by project duration, space and operations; no fixed free-storage promise.
- First order: 100% inspection; managed order includes a QC report.
- Repeat orders: Major AQL 2.5 / Minor AQL 4.0 sampling; category ICQ acceptance CR 0 / MA 1.5 / MI 4.0.
- Managed Order: USD 50/order; complex or large orders may require an adjusted fee.
- Full Sourcing: USD 80 minimum; 8% below USD 5,000; 6% from USD 5,000–25,000; 4% above USD 25,000.
- OEM: 8–10%.
- Factory audit: Zhejiang USD 200; Guangdong USD 300.
- 40+ total Amazon brand clients supported.
- Team sourcing experience since 2015.

Flag any answer that invents pass rates, customer counts, certifications, lead-time guarantees or case results.

---

## 6. Next steps

1. Run the prompt set on each platform with access, recording country and date.
2. Save screenshots or exported answers with the recording table.
3. Compare cited URLs against the intended commercial pages in [query-page-intent-mapping.csv](./query-page-intent-mapping.csv).
4. Re-run after any major content or schema change; do not compare runs across different prompt sets.
5. Treat all results as directional snapshots, not market share.
