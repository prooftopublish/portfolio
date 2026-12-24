# Proof to Publish | Selected projects

**Custom websites, practical web applications, and business workflow automation.**

We build around the way a business operates: ordering, quotes, scheduling, customer intake, and operational visibility. Explore a working example, review our technical evidence, or [visit our website](https://prooftopublish.com).

## Project portfolio

| Project | Business workflow | Evidence | Status |
|---|---|---|---|
| **El Comal Rojo** | Menu, mobile pickup ordering, USD/MXN display, order receipts | [Live demo](https://el-comal-rojo.pages.dev/) · [Case study](https://github.com/prooftopublish/el-comal-rojo) | Fictional food-truck demo |
| **Quote calculator** | Quantity-based pricing and fixed fees | [Runnable source & tests](quote-calculator.test.mjs) · [How to run](#technical-example) | Standalone demo |
| **Procurement workspace** | Opportunity discovery, readiness, compliance and CRM | [Case summary](#procurement-workspace) | Private internal application |
| **Service-business website** | Responsive site, customer/business intake, contact paths | [Case summary](#service-business-website) | Anonymized client project |
| **Community scheduling** | Administrative planning, facilitator agenda and public program | [Case summary](#community-scheduling) | Anonymized internal prototype |

## Featured: El Comal Rojo

A mobile-first, fictional food-truck ordering experience with Cloudflare Pages, Workers and KV. Visitors can browse the menu, schedule pickup, view USD/MXN pricing, and see order receipts. The payment screen is a preview only; no real payments or sales are claimed.

[Explore the live demo](https://el-comal-rojo.pages.dev/) · [Read the technical case study](https://github.com/prooftopublish/el-comal-rojo)

## Technical example

The [quote calculator and regression tests](quote-calculator.test.mjs) demonstrate quantity tiers, fixed fees, integer-cent arithmetic, input validation, and overflow handling with fictional prices. No dependencies, credentials, or external services are required.

Run from the repository root with Node.js:

```sh
node --test quote-calculator.test.mjs
```

**Verification:** 10 tests passed locally on Node.js 24. They cover base pricing, tier boundaries, fixed fees, input order and mutation, invalid quantities and fees, missing or duplicate tiers, malformed tiers, and overflow. Real pricing systems require agreed tax, currency, and rounding rules. This is not recovered production source.

## Additional case summaries

### Procurement workspace

A private TypeScript application brings opportunity discovery, readiness analysis, compliance tracking, CRM and pursuit decisions into one workspace. The repository is verified; actual bids, business rules, credentials, and records remain private.

### Service-business website

A local service site was migrated to Cloudflare Pages, with responsive navigation, clear contact paths, customer and business intake, and search visibility groundwork. The deployed Pages project and custom domain were verified. No conversion lift or client data is claimed.

### Community scheduling

An internal meeting-planning prototype separates administrative edits, the facilitator's agenda, and a public program. It demonstrates structured scheduling, status tracking, and print-friendly views. Hosting was verified; source, access controls and participant information remain private. This is not a claim of a paid engagement or completed security audit.

## Engineering and delivery

1. Define the workflow, requirements and acceptance criteria.
2. Implement in version control with clear documentation and tests.
3. Review an isolated preview before any approved production release.
4. Validate the agreed workflow and deliver a documented handoff.

Public examples are labeled honestly. Private client code, operational data, credentials, security configuration, and internal systems are not published.

**Let's discuss your workflow:** [Proof to Publish](https://prooftopublish.com) · [Matt Pettijohn](https://github.com/cairnmissiongroup)
