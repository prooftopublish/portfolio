# Proof to Publish | Selected projects

**Custom websites, practical web applications, and business workflow automation.**

We build around the way a business operates: ordering, quotes, scheduling, customer intake, and operational visibility. [Visit our website](https://prooftopublish.com/) or explore the documented examples below.

## Project portfolio

| Project | Business workflow | Evidence | Status |
| --- | --- | --- | --- |
| **El Comal Rojo** | Menu, mobile pickup ordering, USD/MXN display, order receipts | [Live demo](https://el-comal-rojo.pages.dev/) · [Case study](https://github.com/prooftopublish/el-comal-rojo) | Fictional food-truck demo |
| **Quote Builder** | Cost, overhead, margin and quote comparisons | [Screenshot](#quote-builder) · [Runnable technical sample](quote-calculator.test.mjs) | Standalone demos |
| **Procurement workspace** | Opportunity discovery, readiness, compliance and CRM | [Case summary and screenshot](#procurement-workspace) | Private internal application; fictional sample workspace |
| **Service-business website** | Responsive site, customer/business intake, contact paths | [Case summary and demo screenshot](#service-business-website) | Anonymized client case; separate fictional demo |
| **Community scheduling** | Administrative planning, facilitator agenda and public program | [Case summary](#community-scheduling) | Anonymized internal prototype |
| **Agency website** | Responsive portfolio, service discovery and conversion paths | [Screenshot](#agency-website) | Internal website preview |
| **Market monitoring dashboard** | Market categories, paper-trading visualization and monitoring | [Screenshot](#market-monitoring-dashboard) | Synthetic internal experiment |

## Featured: El Comal Rojo

![El Comal Rojo fictional food-truck storefront](https://github.com/prooftopublish/el-comal-rojo/blob/main/storefront.jpg?raw=true)

*Previously published storefront screenshot, December 2026. Fictional branding.*

A mobile-first food-truck ordering experience with Cloudflare Pages, Workers and KV. Visitors can browse the menu, schedule pickup, view USD/MXN pricing, and see order receipts. The payment screen is a preview only; no real payments or sales are claimed.

[Explore the live demo](https://el-comal-rojo.pages.dev/) · [Read the technical case study](https://github.com/prooftopublish/el-comal-rojo)

## Quote Builder

![Quote Builder catering estimate showing sample cost inputs and overhead, margin and pricing breakdown](ptp-quote-builder-20261224.jpg)

*Isolated interactive demo, December 24, 2026. Illustrative figures only.*

A pricing interface for reseller, trades and catering workflows. Users can adjust inputs, overhead and markup or margin; the estimate updates with a cost breakdown. The separate runnable code sample below illustrates quantity-tier pricing and safe input validation, not the full Quote Builder application.

## Procurement workspace

![Fictional procurement workspace dashboard with sample opportunities, readiness and tasks](ptp-procurement-demo-20261216.jpg)

*Sample workspace screenshot, December 16, 2026. Fictional company and simulated records.*

A private TypeScript application brings opportunity discovery, readiness analysis, compliance tracking, CRM and pursuit decisions into one workspace. The repository is verified; actual bids, business rules, credentials, and records remain private.

## Service-business website

![Fictional automotive calibration service center website demo](ptp-adas-demo-20261224.jpg)

*Separate fictional automotive service demo, December 24, 2026. This is not an image of the client's production site; no appointments are booked.*

A local service site was migrated to Cloudflare Pages, with responsive navigation, clear contact paths, customer and business intake, and search visibility groundwork. The deployed Pages project and custom domain were verified. No conversion lift or client data is claimed.

## Community scheduling

An internal meeting-planning prototype separates administrative edits, the facilitator's agenda, and a public program. It demonstrates structured scheduling, status tracking, and print-friendly views. Hosting was verified; source, access controls and participant information remain private. A screenshot is intentionally withheld pending a fully anonymized fixture. This is not a claim of a paid engagement or completed security audit.

## Agency website

![Proof to Publish agency website preview with portfolio navigation](ptp-agency-site-20261224.jpg)

*Isolated historical site preview, December 24, 2026; not a claim of production parity.*

A responsive service and portfolio website designed to help customers discover relevant offerings and examples.

## Market monitoring dashboard

![Synthetic market monitoring overview with paper equity, unavailable quotes and signal visualization](ptp-market-dashboard-ready-20261224.jpg)

*Isolated synthetic preview, December 24, 2026. No live feeds, real balances, trades or performance claims.*

An internal dashboard experiment demonstrating navigation across market categories, visualization and monitoring interfaces. This is a software example, not an investment service or verified trading outcome.

## Technical example

The [quote calculator and regression tests](quote-calculator.test.mjs) demonstrate quantity tiers, fixed fees, integer-cent arithmetic, input validation, and overflow handling with fictional prices. No dependencies, credentials, or external services are required. Run from the repository root with Node.js:

```sh
node --test quote-calculator.test.mjs
```

**Verification:** 10 tests passed locally on Node.js 24. They cover base pricing, tier boundaries, fixed fees, input order and mutation, invalid quantities and fees, missing or duplicate tiers, malformed tiers, and overflow. Real pricing systems require agreed tax, currency, and rounding rules. This is not recovered production source.

## Engineering and delivery

1. Define the workflow, requirements and acceptance criteria.
2. Implement in version control with clear documentation and tests.
3. Review an isolated preview before any approved production release.
4. Validate the agreed workflow and deliver a documented handoff.

Public examples are labeled honestly. Private client code, operational data, credentials, security configuration, and internal systems are not published. Screenshots use public, fictional or isolated synthetic examples; a screenshot is visual evidence, not an exhaustive functional or security audit.

**Let's discuss your workflow:** [Proof to Publish](https://prooftopublish.com/) · [Matt Pettijohn](https://github.com/cairnmissiongroup)
