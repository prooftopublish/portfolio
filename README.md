# Proof to Publish | Selected projects

Practical web applications, business automation, and responsive websites. The work below distinguishes fictional demonstrations, internal prototypes and private client work. No private customer data or production credentials are published.

## El Comal Rojo
**Fictional food-truck demonstration** · [Live demo](https://el-comal-rojo.pages.dev/) · [Technical case study](https://github.com/prooftopublish/el-comal-rojo)

A mobile-first menu, pickup ordering, USD/MXN currency display, and order receipts. The demonstration uses Cloudflare Pages, Workers and KV for the order workflow. The payment screen is a preview only; no real payments or sales are claimed.

## Quote calculator
**Standalone technical example** · [Source and tests](#technical-example)

A quote builder turns an agreed pricing schedule into a consistent cost estimate. The portfolio example below illustrates quantity tiers and a fixed service fee using integer cents. It is newly written demonstration code, not recovered production source.

## Procurement workflow
**Private internal application**

A TypeScript application brings opportunity discovery, readiness analysis, compliance tracking, CRM and pursuit decisions into one workspace. Its private repository is verified. The public case study does not expose actual bids, proprietary business rules, credentials or customer records.

## Service-business website
**Anonymized client project**

A local service website was migrated to Cloudflare Pages. The project focused on responsive navigation, clear contact paths, customer and business intake and search visibility groundwork. The deployed Pages project and custom domain were verified in the hosting account. No claimed conversion lift or client data is published.

## Community scheduling
**Anonymized internal prototype**

A meeting-planning application separates administrative edits from the facilitator's agenda and a public program. It demonstrates structured scheduling, status tracking and print-friendly views. The deployed Pages project was verified; access controls, source and participant information remain private. This is not a claim of a paid engagement or completed security audit.

## Technical example

Below is a standalone pricing function with fictional rates. It uses integer cents and rejects malformed input. A real commercial implementation requires agreed rates, taxes, currency and rounding rules.

```js
export function quote({ quantity, tiers, fixedFeeCents = 0 }) {
  const integer = value => Number.isSafeInteger(value) && value >= 0;
  if (!Number.isSafeInteger(quantity) || quantity < 1 || !integer(fixedFeeCents) || !Array.isArray(tiers) || !tiers.length)
    throw new RangeError('Invalid quote inputs');
  const sorted = [...tiers].sort((a, b) => a.minQuantity - b.minQuantity);
  if (sorted[0].minQuantity !== 1 || sorted.some((tier, i) =>
    !Number.isSafeInteger(tier.minQuantity) || tier.minQuantity < 1 ||
    !integer(tier.unitCents) || (i > 0 && sorted[i - 1].minQuantity === tier.minQuantity)))
    throw new RangeError('Invalid pricing tiers');
  const tier = sorted.filter(t => t.minQuantity <= quantity).at(-1);
  const subtotalCents = quantity * tier.unitCents;
  const totalCents = subtotalCents + fixedFeeCents;
  if (!Number.isSafeInteger(totalCents)) throw new RangeError('Quote exceeds safe integer range');
  return { quantity, unitCents: tier.unitCents, subtotalCents, fixedFeeCents, totalCents };
}
```

Six local Node.js tests passed: tier boundary, fixed fee, order-independent tiers, malformed inputs, duplicate or missing schedules, and safe integer overflow. No production code is represented by this example.

## Engineering approach

Scope → version-controlled implementation → working preview → acceptance testing → documented handoff. Public repositories contain selected demonstrations only; the source of private client and operational systems remains private.

[Proof to Publish](https://prooftopublish.com) · [Matt Pettijohn](https://github.com/cairnmissiongroup)
