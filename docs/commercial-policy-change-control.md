# Milebond — Commercial Policy Change Control

Status: mandatory for every public page, translation, FAQ, metadata block, structured-data block and shared component.
Owner: Business owner.
Last updated: 2026-12-08.

This document controls changes to Milebond's commercial policy. It does not replace the policy itself.
The authoritative policy remains [`commercial-policy-master.md`](./commercial-policy-master.md).
Machine-readable values remain in `data/pricing-policy.json` and `content/pricing-copy.json`.

---

## 1. Owner approval is mandatory

No commercial policy may be changed, replaced, overridden or newly introduced without explicit owner approval.

This includes any change to:

- Full Sourcing commission tiers or minimum charge.
- Order Management fee or charging unit.
- OEM / Private Label commission.
- Minimum order values or minimum service charges.
- MOQ commitments for stock, logo customization, textiles, OEM or bundle sets.
- QC inspection standards, sampling rules or reporting commitments.
- Warehouse free-storage conditions or storage charges.
- Service inclusions and exclusions.
- Payment terms.
- Delivery, fulfilment or consolidation commitments.
- Any other customer-facing commercial guarantee.

A change is approved only when the owner explicitly approves the exact proposed wording or value.
The absence of an objection is not approval.
A new customer case, a new page draft, a developer recommendation or an AI-generated suggestion is not approval.

---

## 2. Conflict handling

Whenever new content conflicts with the Commercial Policy Master:

1. Keep the existing approved policy unchanged.
2. Do not publish the conflicting content.
3. Do not update the Master Policy automatically.
4. Do not silently modify the disputed policy to accommodate a new page or customer case.
5. Record the conflict.
6. Present the exact conflicting wording, file path and URL to the owner.
7. Wait for explicit approval before making a policy change.

If a page must ship before approval, remove or defer the conflicting claim rather than publishing a new policy.

---

## 3. Approval record

Every approved policy change must be recorded in [`commercial-policy-change-log.md`](./commercial-policy-change-log.md) with:

- Change ID.
- Date.
- Previous policy.
- Proposed / approved policy.
- Reason.
- Affected pages or files.
- Explicit owner approval reference.
- Implementation status.

Do not create fictional approval records. Do not backdate approvals. Do not record a proposed change as approved before the owner confirms it.

---

## 4. Technical protection

The commercial consistency check is implemented in [`../scripts/check-facts.mjs`](../scripts/check-facts.mjs):

```bash
node scripts/check-facts.mjs
```

It does all of the following:

- Compares published pages against the locked values in `data/pricing-policy.json`.
- Fails on a current percentage-based Order Management fee.
- Fails when USD 50 is attached to Full Sourcing or OEM instead of Order Management.
- Fails when Full Sourcing does not use 8% / 6% / 4% with a USD 80 minimum.
- Fails when OEM does not use 8%–10%.
- Fails on universal one-carton, first-carton or single-carton MOQ claims.
- Fails on universal 20-day or unqualified 15-day free-storage claims.
- Fails on first-order AQL contradictions and AQL zero-defect guarantees.
- Blocks invented repeat-order statistics, first-pass rates, one-month free-storage promises, unqualified zero-defect promises, 800 sqm warehouse claims and 50+ brand counts anywhere on the site, including blogs and case studies.
- Blocks a universal six-step / six-stage QC promise that is not scoped to the project.
- Verifies that every published page has exactly one canonical declaration.
- Parses every JSON-LD block and fails if it is invalid or loses `@context` / `@type`.
- Verifies the change-control and change-log files exist and contain the required record fields.
- Runs positive self-tests that prove each conflict rule detects a known conflicting sample.
- Prints a blocking conflict report with file and line, and exits with status 1.
- Never edits the Master Policy automatically.

The GitHub Actions gate is [`../.github/workflows/commercial-policy-check.yml`](../.github/workflows/commercial-policy-check.yml). It runs the checker on pushes and pull requests.
If the Cloudflare Pages project deploys directly from `main`, enable branch protection or require the workflow to pass before merging so the gate blocks release.

---

## 5. Hierarchy

1. `docs/commercial-policy-master.md`
2. `data/pricing-policy.json` and `content/pricing-copy.json`
3. Individual page content and translations
4. Historical pages and historical case records

The Master Policy always takes precedence for current standard commercial policies.
Historical transaction figures may remain only when clearly labelled as historical and must not be presented as current policy.
