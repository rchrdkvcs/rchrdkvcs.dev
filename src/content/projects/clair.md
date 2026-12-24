---
name: "Clair"
description: "A personal budgeting app in French: plan income, bills, envelopes and installments, then optionally check the plan against real bank transactions."
cover: "./images/clair-1.webp"
icon: "./icons/clair.svg"
tags: ["AdonisJS", "Vue 3", "Inertia.js", "TypeScript", "PostgreSQL", "shadcn-vue", "Open Banking"]
order: 4
---

## Context

I wanted to know what I can still spend this month without handing my bank access to an app on day one. Clair starts as a plan entered by hand. Connecting a bank is optional, and real transactions then confirm the plan instead of duplicating it. The interface is in French.

![Monthly overview with the money left to spend and upcoming payments](./images/clair-1.webp)

## What's inside

- Income, fixed charges, subscriptions, one-off expenses and savings
- Monthly envelopes for variable spending such as groceries
- Installment purchases with their fees spread over the schedule
- A six-month history, a yearly payment calendar and a projected balance up to twelve months ahead

![Operations of the month with their type and payment status](./images/clair-2.webp)

Each purchase paid in several installments keeps its own schedule and shows what is left.

![Installment purchases with their progress and remaining amount](./images/clair-3.webp)

## Matching a plan with a bank statement

Bank connections go through Enable Banking, and Clair never initiates a payment. Each transaction can settle a planned payment, in full or in part, and refunds or split payments are handled. Suggestions compare the amount, the date and the words of the label, once bank jargon is removed:

```text
"CARTE 12/10 CARREFOUR MARKET 1234"  ->  "carrefour market"
```

The same cleaned label feeds the rules that file similar transactions later. With a bank linked, the main figure starts from the real balance, then subtracts what the plan still expects this month. Without one, Clair only shows forecasts.

![Bank transactions to classify, two of them with a suggested match](./images/clair-4.webp)

Amounts are integer cents everywhere, and the last installment absorbs the rounding.

## Stack

AdonisJS 7, Inertia.js 3, Vue 3, PostgreSQL, Tailwind CSS 4, shadcn-vue and Reka UI. Unit, functional and Playwright browser tests run in CI.
