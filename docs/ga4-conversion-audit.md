# Milebond — GA4 Conversion Audit

- **Prepared:** 2026-12-11
- **Scope:** website event implementation, funnel logic, Key Event status, duplicate risk, country attribution
- **GA4 property referenced in brief:** `561869490`
- **Measurement ID in the site code:** `G-K14PJKDC9H`
- **Status:** code-level audit completed; GA4 admin settings and live event validation were **not available**.

---

## 1. Verification limits

| Item | Status |
|---|---|
| GA4 property access | Not available in this session |
| Property-to-measurement-ID mapping (`561869490` ↔ `G-K14PJKDC9H`) | **Unverified** |
| Enhanced Measurement settings | **Unverified** |
| DebugView / Realtime validation | **Not performed** |
| Key Event configuration | **Unverified**; an earlier summary report showed zero for the relevant events |
| Country/landing-page event export | **Not retrieved** |

A zero value in a summary report is not evidence that an event is broken. This audit distinguishes code correctness from GA4 configuration, which still requires admin access.

---

## 2. Event inventory (code evidence)

| Event | Trigger in code | Code status | Evidence |
|---|---|---|---|
| `form_start` | First `focusin` inside `form[data-quote-form]`; deduplicated per form with `data-mb-start` | Correct, but may duplicate GA4 Enhanced Measurement's automatic `form_start` | `assets/analytics.js` L109–L118 |
| `form_submit_start` | Validated submit, fired before the request | Correct; not a success event | `assets/quote-form.js` L197–L203 |
| `generate_lead` | Fires only when the API returns `res.ok && body.ok` | Correct for the API path | `assets/quote-form.js` L227–L235 |
| `lead_fallback` | API failure → native FormSubmit fallback | Fires, but fallback submissions are not counted as `generate_lead` | `assets/quote-form.js` L261–L263 |
| `german_form_submit_success` | German form API success | Correct extra event | `assets/quote-form.js` L236 |
| `quote_cta_click` | Links to `/free-quote`, `/contact-us`, `/tools/`, or `#quote` / `/#quote` | Correct after F-04; covers absolute homepage quote URL | `assets/analytics.js` L104 |
| `quote_modal_open` | CTA opens the quote modal | Correct; takes precedence over `quote_cta_click` | `assets/analytics.js` L93–L97 |
| `email_click` | Any `mailto:` link | Correct | `assets/analytics.js` L102–L103 |
| `whatsapp_click` | `wa.me`, `api.whatsapp.com`, `web.whatsapp.com` | Correct | `assets/analytics.js` L98–L99 |
| `phone_click` | Any `tel:` link | Correct | `assets/analytics.js` L100–L101 |
| `file_download` | No custom handler found | Likely relies on GA4 Enhanced Measurement; **unverified** | No custom handler in `analytics.js` |
| `language_switch_click` | Language switcher | Correct | `assets/lang-switcher.js` |

All custom events are forwarded through `window.mbTrack` to the gtag instance created by `functions/_middleware.js`; `analytics.js` deliberately does not load a second GA4 property.

---

## 3. Funnel

`landing page → engagement → CTA click → quote form or modal → form_start → form_submit_start → successful API lead (generate_lead) → thank-you page → contact`

Measurable end-to-end only on the API path. The fallback path (`lead_fallback` → native FormSubmit) is not connected to a confirmed success signal and must be reconciled with FormSubmit submissions.

### Known gaps

1. **Fallback leads are not `generate_lead`.** If the API fails, a lead may still arrive by email but not appear as a key conversion.
2. **`form_start` duplicate risk.** GA4 Enhanced Measurement may already collect `form_start`; the custom event could double-count.
3. **`file_download` may be automatic.** No custom implementation exists; do not add one until the GA4 setting is checked.
4. **Previous homepage hero CTA was `mailto:`.** It produced `email_click`, not a quote-form lead. This cycle changes the hero CTA to `#quote`.
5. **`quote_cta_click` previously missed `/#quote`.** Fixed in F-04 (`388529cb`); the regex now matches `#quote`, `/#quote`, query-string variants and the absolute homepage quote URL.

---

## 4. Key Events

- The brief's earlier GA4 summary showed Key Events at zero.
- Code correctness does not prove Key Event configuration.
- Required check in GA4 Admin: mark `generate_lead` as a Key Event; confirm `form_start`, `form_submit_start` and `quote_cta_click` are not accidentally marked as key conversions.
- Do not treat `quote_cta_click` or `form_start` as a qualified lead.

---

## 5. Country and lead attribution

GA4 provides geography, landing page, session source/medium and device dimensions by default. What is missing is the link from a **submitted lead** to those dimensions.

| Capability | Status |
|---|---|
| Country dimension for sessions/events | Available in GA4 if collection is configured |
| Landing page × country × event reporting | Technically possible; no export was retrieved |
| Lead record with country/source/landing page | **Not implemented** in the website code |
| CRM attribution | **Not available** in this session |
| China traffic exclusion | Must be handled in reporting views, not by deleting traffic |

Recommended reporting segmentation: Europe, Australia, United States, Other, China (excluded from target-market performance).

---

## 6. Changes made in this cycle

| Change | File | Commit | Status |
|---|---|---|---|
| `quote_cta_click` regex now matches `#quote`, `/#quote`, query-string variants and absolute homepage quote URL | `assets/analytics.js` | `388529cb` | Committed locally; not deployed |
| Homepage hero primary CTA changed from `mailto:` to `#quote`; email kept as a secondary link | `index.html` | Pending local commit | Not deployed |

No event was removed and no tracking logic was changed beyond the above. No analytics code was altered for `file_download` or `form_start`, because the Enhanced Measurement state is unknown.

---

## 7. Required follow-up (GA4 admin)

1. Confirm property `561869490` owns measurement ID `G-K14PJKDC9H`.
2. Open Admin → Data streams → Enhanced Measurement and record whether `form_start` and `file_download` are enabled.
3. Use DebugView to confirm:
   - `form_start` fires once per form;
   - `form_submit_start` fires before the request;
   - `generate_lead` fires only on success;
   - `quote_cta_click` fires for the homepage hero CTA and other `#quote` links;
   - `email_click` still fires for the secondary email link.
4. Mark `generate_lead` as a Key Event if it is not already.
5. Export 28-day data by country, landing page, channel, device and event.
6. If feasible, add a hidden field or CRM note capturing country and landing page on the lead record.

Until these checks are completed, no claim is made about live event volume, duplicate counts or Key Event status.

---

## 8. Addendum — 2026-12-14: `form_start` duplicate resolved

The duplicate risk described in §3 item 2 and §6 has been resolved in code.

- The custom event now fires as **`mb_form_start`** instead of `form_start` (`assets/analytics.js` L116), so it can no longer collide with GA4 Enhanced Measurement's automatic `form_start`.
- Dedupe behaviour is unchanged: `data-mb-start` still limits the event to one per form.
- `mbTrack` still forwards the event name to gtag unchanged; no other tracking logic was altered.

Impact:

- `form_start` in GA4 now represents only the automatic Enhanced Measurement event.
- Reports built on `form_start` should switch to `mb_form_start`; historical `form_start` volume does not continue under the new name.
- If Enhanced Measurement's form interaction is disabled, `mb_form_start` is the only form-start signal.
- `generate_lead` remains the Key Event; `form_start` and `mb_form_start` must not be marked as one.

Commit: `398186b6` (PR #26, merge commit `93e1d2ae`).

§7 items 2 and 3 are still open and still need GA4 admin access: the Enhanced Measurement setting, and a DebugView check that `mb_form_start` fires once per form.
