---
title: Seaf Elsayed · Common Canvas T-shirt Project
description: The Common Canvas storefront, checkout comparison, receipt improvement, and demo test evidence.
---

# Common Canvas T-shirt project

**Seaf Elsayed · IS117-007**

[Try Layout A · Guided checkout](https://seafelsayed.github.io/is117-brand-studio/index.html?layout=a) · [Try Layout B · One-page checkout](https://seafelsayed.github.io/is117-brand-studio/index.html?layout=b) · [Storefront repository](https://github.com/seafelsayed/is117-brand-studio) · [Checkout source](https://github.com/seafelsayed/is117-brand-studio/blob/main/public/checkout.js) · [Improve record](https://seafelsayed.github.io/is117-brand-studio/improve.html)

## Demo opener

<div class="demo-opening">
  <div>
    <p class="demo-brand">COMMON CANVAS</p>
    <p class="demo-headline">Your style.<br />Your pace.</p>
    <p><strong>Audience.</strong> College students who want an everyday white tee they can style their own way.</p>
    <p><strong>Problem.</strong> A shopper needs to check their choices before ordering and find the same order after a refresh.</p>
  </div>
  <img src="/portfolio/white-shirt.svg" alt="Illustration of the plain white Common Canvas T-shirt" width="240" />
</div>

## What I chose and why

In the project’s comparison, UNIQLO presented a plain tee as something to wear on its own or layered. That gave Common Canvas a practical way to show versatility. I kept the three styling ideas optional so students could use an idea or go straight to choosing a size. Brand Studio’s learning record documents my earlier choice of the hero preview I found easier to navigate and my approval to publish it. [Competitor comparison and decision](https://github.com/seafelsayed/is117-brand-studio/blob/main/SPEC.md#research) · [Contribution and design notes](https://github.com/seafelsayed/is117-brand-studio/blob/main/LEARNING.md)

For checkout, I chose **Layout A**. Its separate review step gives shoppers a place to confirm size, quantity and the total. Layout B puts review and checkout together below the bag and takes one fewer action. Both use the same tee, fictional $28 unit price and order history. [Build A/B](https://seafelsayed.github.io/is117-brand-studio/build.html)

## What changed and what was checked

The checkout audit found that the receipt showed the order reference and total while the general Order history shortcut was at the top of the page. Both variants now offer **View this order in history** on the receipt. It opens the matching saved entry directly. The history shortcut is also available after reloading. [Receipt-link implementation](https://github.com/seafelsayed/is117-brand-studio/commit/242d50e1e8a869ee358b046f683d752aed57375d)

Varnit’s reported feedback was that the checkout looked organized and could be kept as is. That feedback did not identify a specific hesitation. The receipt change came from the audit. The detailed T-shirt peer walkthrough and peer retry are pending. [Build feedback #9](https://github.com/seafelsayed/is117-brand-studio/issues/9) · [Improve feedback #10](https://github.com/seafelsayed/is117-brand-studio/issues/10)

The Chrome checks tried invalid selections and a fake demo email, placed one valid order for two medium shirts, followed the receipt link, reloaded the same browser, and recovered the original reference and **$56.00** in history for each layout. The checkout stores demo orders locally and processes no payment or fulfillment. The earlier local SQLite scenario is deferred. [Current browser results and test references](https://seafelsayed.github.io/is117-brand-studio/improve.html)

Codex helped implement the storefront and checkout, add the receipt link, and run the automated checks. My documented decisions include the brand direction and the guided checkout. [Project learning record](https://github.com/seafelsayed/is117-brand-studio/blob/main/LEARNING.md)

## Live demo outline

1. **Introduce the shopper.** Use the opener above. Explain the optional styling ideas and how the competitor comparison informed them.
2. **Show A and B.** Open both versions on GitHub Pages. Point out A’s separate review step and B’s inline checkout.
3. **Place a demo order in A.** Select **M**, enter **2**, add to the demo bag, and review the **$56.00** total. Enter **demo@example.test** and place the demo order. Read the reference shown in the receipt.
4. **Show the change and check.** Open **View this order in history**. Reload the same browser tab and show the same reference and total in **Order history**. Point to the Improve record for the release checks and peer-feedback limits.
5. **Close.** A working receipt still needs a clear next action. Next, ask a shopper to find their order after reloading without coaching and observe where they first look. Leave time for questions.

<style scoped>
.demo-opening { display:grid; grid-template-columns:minmax(0,1fr) minmax(100px,30%); gap:1.5rem; align-items:center; padding:clamp(1rem,4vw,2.5rem); background:#f5edda; color:#193f35; border-radius:1.1rem; }
.demo-opening p { margin:0.6rem 0; }
.demo-brand { font-weight:750; font-size:0.85rem; letter-spacing:0.13em; }
.demo-headline { font-family:Georgia,serif; font-size:clamp(2.15rem,6vw,4.75rem); line-height:1; }
.demo-opening img { width:100%; height:auto; }
@media (max-width:420px) { .demo-opening { grid-template-columns:minmax(0,1fr); } .demo-opening img { max-width:130px; } }
</style>
