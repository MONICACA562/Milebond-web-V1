# Milebond — Branch Push + GSC / GA4 Diagnostic Report

- **Date:** 2026-12-12 (Asia/Shanghai)
- **Scope:** feature-branch push; GA4 inquiry tracking audit; form automation tests; GSC technical/query diagnosis; GA4 traffic-quality review
- **Branch:** `fix/audit-f01-f04`
- **Deployment:** none. No merge to main, no force-push, no production deployment.

Conclusion labels used throughout: **[已证实]**, **[推测]**, **[待验证]**.

---

## PART A — Git push

### A1. Pre-push verification

| Check | Result |
|---|---|
| Current branch | `fix/audit-f01-f04` |
| HEAD | `8260cbb5` |
| Commits ahead of `origin/main` | 10 |
| Tracked working-tree changes | None |
| Untracked files | `docs/milebond-audit-phase1-20261211.md`, `docs/milebond-page-inventory-20261211.csv`, `screenshots/design-qa/` (intentionally not committed) |
| Phase 2 commits present | `388529cb`, `813f54d2`, `1303bf2a`, `40291d14`, `14f1716c`, `3599a999`, `4759996b`, `edc61a25`, `081ef89f`, `8260cbb5` |

**[已证实]** No unexpected tracked changes and no missing Phase 2 commits.

### A2. Push result

```
git push -u origin fix/audit-f01-f04
```

| Item | Value |
|---|---|
| Result | Success — new remote branch created |
| Remote ref | `refs/heads/fix/audit-f01-f04` |
| Remote commit | `8260cbb5` on the initial push, followed by the diagnostic-report commits; verify the current tip with `git ls-remote --heads origin fix/audit-f01-f04` |
| Upstream set to | `origin/fix/audit-f01-f04` |
| PR link returned by GitHub | https://github.com/MONICACA562/Milebond-web-V1/pull/new/fix/audit-f01-f04 |
| main pushed | No |
| Force-push | No |
| Merge / deploy | No |

**[已证实]** The feature branch is on the remote at the same commit as local HEAD.

---

## PART B — GA4 inquiry tracking audit

### B0. Important correction: the form endpoint is not Web3Forms

**[已证实]** The site does **not** send to Web3Forms. `assets/quote-form.js` posts to the Cloudflare Function `/api/inquiry`; only if that fails does it fall back to the native FormSubmit action configured on each form (`https://formsubmit.co/...`).

Consequences:

- “Web3Forms success response” must be read as `/api/inquiry` response with `res.ok && body.ok`.
- The API success response is returned only after the Resend notification email is accepted; the auto-reply is best-effort and does not block success.
- A failed API call falls back to FormSubmit and emits `lead_fallback`, not `generate_lead`.

### B1. Event code review

| Event | Trigger location | Behaviour | Verdict |
|---|---|---|---|
| `quote_cta_click` | `assets/analytics.js` L104 | Delegated click on links matching `/free-quote`, `/contact-us`, `/tools/`, `#quote`, `/#quote`, query-string variants, absolute homepage quote URL | **[已证实]** Correct after F-04 |
| `quote_modal_open` | `analytics.js` L93–L97 | Fires when a CTA opens the quote modal; takes precedence over `quote_cta_click` | **[已证实]** Correct |
| `form_start` | `analytics.js` L109–L118 | First `focusin` per form; `data-mb-start` prevents repeat firing | **[已证实]** Deduplicated per form |
| `form_submit_start` | `quote-form.js` L197–L203 | Fires after validation passes, immediately before `fetch('/api/inquiry')` | **[已证实]** Correct |
| `generate_lead` | `quote-form.js` L227–L235 | Fires only when `res.ok && body.ok` | **[已证实]** Correct |
| `lead_fallback` | `quote-form.js` L259–L263 | Fires on API failure before native FormSubmit submit | **[已证实]** Correct, but not a `generate_lead` |
| `email_click` | `analytics.js` L102–L103 | Any `mailto:` click | **[已证实]** Correct |
| `whatsapp_click` | `analytics.js` L98–L99 | `wa.me`, `api.whatsapp.com`, `web.whatsapp.com` | **[已证实]** Correct |

#### Failure, timeout and validation behaviour

| Scenario | Code path | `generate_lead`? | Verdict |
|---|---|---|---|
| Invalid email | Client validation, L175–L178 | No | **[已证实]** |
| Missing product | Client validation, L179 | No | **[已证实]** |
| Consent not accepted | Client validation, L180 | No | **[已证实]** |
| File > 10 MB | Client validation, L181–L184 | No | **[已证实]** |
| API returns 400 | L245–L250 | No | **[已证实]** |
| API returns 500 / 502 / 503 | `fallback()` L251 / L259–L266 | No; `lead_fallback` instead | **[已证实]** |
| Network error / abort / timeout | `catch` L253–L256 → `fallback()` | No; `lead_fallback` instead | **[已证实]** |
| Successful API response | L227–L243 | Yes, once | **[已证实]** |

#### Duplicate delivery and duplicate initialisation

| Check | Result | Verdict |
|---|---|---|
| Duplicate `analytics.js` per page | 0 pages | **[已证实]** |
| Duplicate `quote-form.js` per page | 0 pages | **[已证实]** |
| GA4 initialisation count | `functions/_middleware.js` injects `G-K14PJKDC9H` only when the HTML does not already contain it; `assets/analytics.js` keeps `GA4_ID = ''` | **[已证实]** No second property loaded by the site code |
| Duplicate event listeners | One delegated click listener and one focus listener in `analytics.js`; one submit listener per form in `quote-form.js` | **[已证实]** |
| Double submit | `sending` flag blocks the second submit; T7 test fired one `form_submit_start` and one `generate_lead` | **[已证实]** |

#### Form coverage

| Check | Result |
|---|---:|
| Forms with `data-quote-form` | 268 |
| FormSubmit forms without `data-quote-form` | 0 |
| Quote forms missing `.qf-status` | 0 |
| `data-form-type="main"` | 3 |
| `data-form-type="inline"` | 12 |
| `data-form-type="modal"` | 253 |

**[已证实]** All FormSubmit forms are covered by the shared handler; no form entry point bypasses the event logic.

#### Attribution preservation

| Mechanism | What is preserved | Verdict |
|---|---|---|
| `functions/_middleware.js` first-touch snippet | `utm_*`, `gclid`, `msclkid`, entry page, referrer, first-visit timestamp in `localStorage` for 30 days | **[已证实]** |
| `quote-form.js` hidden fields | `utm`, `entry_page`, `referrer`, `first_visit`, `traffic` copied into every inquiry | **[已证实]** |
| `/api/inquiry` email payload | The same fields are included in the notification email | **[已证实]** |
| GA4 event parameters | `form_type`, `product`, `page_path`, `language` only | **[已证实]** Event-level UTM/country custom dimensions are not registered |
| GA4 country/source attribution | Relies on GA4’s automatic session attribution | **[待验证]** Requires GA4 access |
| CRM linkage | No CRM integration found | **[已证实]** Not implemented |

### B2. Key Event timing

The user has confirmed `generate_lead` is already marked as a Key Event. This audit did **not** change or re-mark it.

| Question | Status |
|---|---|
| When was `generate_lead` marked as a Key Event? | **[待验证]** Date not supplied |
| Are there successful submissions after that date? | **[待验证]** No GA4 access |
| `event_count` vs `conversions` vs `conversions:generate_lead` | **[待验证]** Not retrieved |
| Is the historical zero a code fault? | **No conclusion.** GA4 does not retroactively count events as Key Events. A pre-marking zero is expected. |

Minimum verification steps (GA4 UI only):

1. Admin → Key events: confirm `generate_lead` is listed and note the date it was created.
2. Reports → Engagement → Events: set the date range from the marking date to today; record `event_count` for `generate_lead`.
3. Explore: dimensions `Date`, `Country`, `Landing page`, `Session source / medium`; metrics `Event count`, `Conversions`, `Conversions: generate_lead`.
4. Compare the pre-marking and post-marking windows separately.
5. If there is no successful submission after the marking date, report **“尚未验证”**, not “normal” or “broken”.

### B3. Automated form tests

Environment: local static server + Playwright Core + installed Chrome, with `/api/inquiry` and FormSubmit mocked. No production inquiry was submitted and no real email was sent.

| Test | Scenario | Expected | Result |
|---|---|---|---|
| T1 | Valid form, API `200 {ok:true}` | one `form_submit_start`, one `generate_lead`, redirect | **PASS** |
| T2 | Consent missing | no submit events, consent error | **PASS** |
| T3 | Invalid email | no submit events, email error | **PASS** |
| T4 | API `400 invalid_fields` | one `form_submit_start`, no `generate_lead` | **PASS** |
| T5 | API `500 send_failed` | `lead_fallback`, no `generate_lead` | **PASS** |
| T6 | Network abort | `lead_fallback`, no `generate_lead` | **PASS** |
| T7 | Double submit with delayed success | one `form_submit_start`, one `generate_lead` | **PASS** |
| T8 | Focus email → product → email | one `form_start` | **PASS** |
| T9 | Hero “Request a Sourcing Quote” click | one `quote_cta_click`, no form events | **PASS** |
| T10 | Secondary email link click | one `email_click` | **PASS** |

**Result: 10/10 passed.** Event order in T1 was `form_start → form_submit_start → generate_lead`.

**[已证实]** The client-side event logic behaves as intended for success, validation failure, API failure, network failure and double submit.

### B4. DebugView / live GA4 validation

| Item | Status |
|---|---|
| GA4 DebugView | **Not performed** — no GA4 login/session access |
| Realtime event arrival | **Not performed** |
| Event order inside GA4 | **Not performed**; client-side order is proven by T1 |
| Duplicate `form_start` from Enhanced Measurement | **[待验证]** Enhanced Measurement settings unknown |

Minimum steps for the user (no code change):

1. Open GA4 Admin → Data streams → the web stream → Enhanced measurement; record whether `form_start`, `file_download` and form interaction are enabled.
2. Open DebugView; use a browser with GA Debugger or `?debug_mode=1`.
3. Submit one test inquiry clearly labelled `GA4 tracking test` **only after confirming the production form sends real email**.
4. Confirm the sequence `form_start → form_submit_start → generate_lead`.
5. Submit one invalid form and one forced-failure form; confirm no `generate_lead`.
6. Record whether `form_start` appears twice.

Because `generate_lead` is already a Key Event, do not mark it again.

---

## PART C — GSC query and page diagnosis

### C1. Access status

| Data | Status |
|---|---|
| Search performance API (query × page × country × device) | **[待验证]** No GSC API/export access |
| 28-day and 90-day windows | **[待验证]** Not retrieved |
| Indexing / Page indexing status | **[待验证]** Not retrieved |
| Sitemap submission / read status | **[待验证]** Not retrieved |
| Query × Page × Country matrix | **Blocked** — cannot be built from available data |

The only GSC data available is the country totals previously supplied by the user (28 days, 2026-11-11–2026-12-08). No query-level data exists in the repository.

**Do not treat the absence of query data as evidence that no queries exist.** The correct status is **待验证**.

### C2. Technical checks performed today

| Check | Result | Verdict |
|---|---|---|
| Public HTML pages | 331 (439 including internal `preview/` pages) | **[已证实]** |
| Sitemap URLs | 328 | **[已证实]** |
| Sitemap targets missing from the repo | 0 | **[已证实]** |
| Public pages missing from the sitemap | 0; only `404.html`, `thank-you.html`, `de/thank-you.html` are excluded and all three are `noindex` | **[已证实]** |
| Live HTTP status of all 328 sitemap URLs | 328 × HTTP 200, 0 redirects, 0 errors | **[已证实]** |
| `robots.txt` | HTTP 200, `text/plain` | **[已证实]** |
| `sitemap.xml` | HTTP 200, `application/xml` | **[已证实]** |
| Public canonical mismatches | 0 | **[已证实]** |
| Canonical missing | Only `404.html` (noindex, acceptable) | **[已证实]** |
| Public duplicate titles | 0 | **[已证实]** |
| Public duplicate meta descriptions | 0 | **[已证实]** |
| `noindex` pages | 3: `404.html`, `thank-you.html`, `de/thank-you.html` (correct) | **[已证实]** |
| hreflang tags | 12 tags; 0 broken targets; only EN/DE | **[已证实]** |
| Internal `preview/` pages | 108 pages with canonical mismatches; not in sitemap; internal only | **[已证实]** Not a public-indexing issue unless deployed |

No 404, soft-404 or redirect chain was found in the public sitemap set. Parameter-URL duplication was not tested in this round; it requires GSC URL data or crawl logs. **[待验证]**

### C3. What the query × page data must answer

Once access is available, export:

- Dimensions: `date`, `query`, `page`, `country`, `device`.
- Metrics: `clicks`, `impressions`, `ctr`, `position`.
- Windows: last 28 days and last 90 days.
- Countries: AU, GB, DE, FR, NL, ES, IT, BE, SE, NO, DK, FI, IE, PT, AT, CH, PL; exclude CN.

Then evaluate each query for:

1. Commercial procurement vs informational intent.
2. Whether the ranking URL is the correct service, solution, category or blog page.
3. Whether an informational blog absorbs demand that should reach a service page.
4. Whether multiple pages compete for the same query.
5. Whether commercial pages earn impressions for their intended themes.
6. Whether country-specific intent exists without a matching page.

Until that export exists, the structural mapping in [query-page-intent-analysis.md](./query-page-intent-analysis.md) and [query-page-intent-mapping.csv](./query-page-intent-mapping.csv) remains the best available view. It is explicitly marked `Unknown` where query data is missing.

### C4. Indexing vs performance

The checks in C2 prove **technical accessibility and basic on-page consistency**. They do **not** prove:

- that Google has indexed every page;
- that the sitemap has been read successfully;
- that the indexed URL matches the canonical;
- that queries, countries or devices perform as expected.

These require GSC Indexing / Sitemap reports or the URL Inspection API. **[待验证]**

---

## PART D — GA4 traffic quality: Europe, Australia and US Direct

### D1. Available data

The only GA4 summary available is the earlier user-supplied window (2026-11-11–2026-12-10), non-China:

| Item | Value | Status |
|---|---:|---|
| Sessions | 405 | **[已证实]** from the earlier summary |
| Direct sessions | 301 | **[已证实]** from the earlier summary |
| AI Assistant sessions | 63 | **[已证实]** from the earlier summary |
| Organic sessions | 30 | **[已证实]** from the earlier summary |
| `generate_lead` | 6 | **[已证实]** from the earlier summary |
| `form_submit_start` | 2 | **[已证实]** from the earlier summary |
| Key Events | 0 at that time | **[已证实]** before the Key Event marking; not a current-state conclusion |

No country × channel × landing-page × event export was available. Therefore:

- Australia, UK, Germany, Netherlands, France, Spain and other European country quality **cannot be ranked**. **[待验证]**
- Engagement rate by country **cannot be calculated**. **[待验证]**
- The US Direct anomaly **cannot be confirmed**. **[待验证]**

### D2. US Direct: hypotheses only

| Hypothesis | What would confirm it |
|---|---|
| Source parameters lost (direct from untagged campaigns or redirects) | GA4 source/medium + landing page for Direct sessions; campaign URL audit |
| Internal/test traffic | Internal traffic filter, office IP list, hostname filter, Clarity recordings |
| Bot/non-target traffic | Bot filtering, Cloudflare analytics, user-agent and country patterns |
| Low-intent content | Landing-page engagement and event mix |

**[推测]** A large Direct share with low engagement is consistent with source loss, internal access or bot traffic, but none of these is proven. Do not label the traffic as bots without evidence.

### D3. Required GA4 export

- Dimensions: `date`, `country`, `landing page`, `session source / medium`, `session default channel group`, `device`, `event name`.
- Metrics: sessions, engaged sessions, engagement rate, event count, conversions, `conversions:generate_lead`.
- Segments: Europe, Australia, US, Other, China (excluded).
- Also export the form funnel: landing page → `quote_cta_click` → `form_start` → `form_submit_start` → `generate_lead`, plus `email_click` and `whatsapp_click`.

Do not combine page engagement, contact intent, form starts and successful leads into one “conversion” number.

---

## PART E — Fixes completed and not completed

| Item | Status |
|---|---|
| F-01–F-04 | Already implemented in `388529cb`; not re-opened |
| F-05 homepage CTA | Implemented in `14f1716c`; desktop browser PASS; 376px no horizontal overflow |
| F-06 AQL wording | Implemented in `813f54d2`, `1303bf2a`; policy in `40291d14` |
| A-01–A-03 internal links | Implemented in `3599a999`, `4759996b`, `edc61a25` |
| GA4 event logic | No change needed after code audit and 10/10 tests |
| GA4 Admin settings | Not changed; `generate_lead` already a Key Event |
| GSC pages/content | No change made; query evidence is missing |
| Deployment | None |

**[已证实]** No AQL, warehouse, pricing, MOQ or service-scope fact was changed in this round.

---

## PART F — Unified priority plan

| Priority | Action | Owner | Evidence / dependency | Status |
|---|---|---|---|---|
| P1 | Export GSC query × page × country × device (28 + 90 days) | User | GSC access | **[待验证]** |
| P1 | Export GA4 country × channel × landing page × event | User | GA4 access | **[待验证]** |
| P1 | Confirm Key Event marking date and post-marking `generate_lead` count | User | GA4 Admin/Reports | **[待验证]** |
| P1 | Run DebugView once with a test lead; confirm event order and duplicate `form_start` | User | GA4 DebugView + confirmed email side effect | **[待验证]** |
| P2 | Decide whether the US Direct traffic is source loss, internal or bot traffic | User + analyst | GA4 + Cloudflare/Clarity | **[推测]** |
| P2 | Reconcile `lead_fallback` submissions with FormSubmit/email records | User | FormSubmit inbox / CRM | **[待验证]** |
| P2 | Map AU/UK queries to Product Sourcing, Wholesaler Solution, QC and SV pages | Analyst | GSC export | **[待验证]** |
| P2 | Diagnose DE queries before any German service-page pilot | Analyst | GSC DE data | **[待验证]** |
| P3 | Run the AI visibility prompt set | User | ChatGPT/Gemini/Perplexity/Copilot access | **[待验证]** |
| P3 | Add GA4 custom dimensions for `form_type` and landing-page attribution if needed | Developer | GA4 admin approval | **[待验证]** |

### Minimal user actions to unblock the next cycle

1. GSC: export the query × page × country × device data for 28 and 90 days.
2. GA4: export the country × channel × landing-page × event data for the same windows.
3. GA4: provide the `generate_lead` Key Event marking date and the post-marking count.
4. GA4: run one DebugView test with a lead labelled `GA4 tracking test`.
5. Confirm whether the production form sends real email before any test submission.

### Files, commits and deployment

| Item | Value |
|---|---|
| Branch pushed | `fix/audit-f01-f04` |
| Remote commit | `8260cbb5` |
| New commits this round | Diagnostic-report commits on top of `8260cbb5` (`12055ba1` and follow-ups) |
| Files modified this round | None; this report is the only new file |
| Test harness | Temporary local Playwright script; not committed |
| Production deployment | None |

---

## 附录 — 2026-12-14 修复记录：`form_start` 重复计数

本文档 PART C 记录的「`form_start` 可能与 GA4 增强衡量自动事件重复」风险已在代码侧修复。

- 自定义事件由 `form_start` 改名为 `mb_form_start`（`assets/analytics.js` L116），不再与增强衡量的自动 `form_start` 同名。
- 去重逻辑不变：`data-mb-start` 仍保证每个表单只发一次。
- `mbTrack` 仍原样透传事件名给 gtag，其余埋点逻辑未改动。

影响：

- GA4 中的 `form_start` 之后只代表增强衡量自动事件；基于 `form_start` 的自定义报表需切换到 `mb_form_start`。
- 历史 `form_start` 数据与新事件名不连续。
- 若增强衡量的表单互动为关闭状态，则 `mb_form_start` 是唯一的表单开始信号。
- `generate_lead` 仍为唯一 Key Event，不要将 `form_start` 或 `mb_form_start` 标为关键事件。

提交：`398186b6`（PR #26，合并提交 `93e1d2ae`）。PART F 中「DebugView 验证重复 `form_start`」一项仍需 GA4 后台权限，尚未执行 —— 验证目标相应改为确认 `mb_form_start` 每个表单只触发一次。
