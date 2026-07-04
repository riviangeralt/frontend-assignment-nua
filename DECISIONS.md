# Decisions

## Context API vs. Zustand for cart state

Zustand is genuinely nice to work with, less boilerplate than Context, no provider wrapping, simpler actions. But the cart state here is small, an array of items plus `addItem`/`removeItem`/`updateQuantity` actions and a couple of values (item count, subtotal). Nothing that needs Zustand's selector-based re-render optimizations or middleware. Context is built into React, so it costs zero extra bundle size, and for a cart this size the need for Zustand mostly isn't there. I went with Context API for that reason: it does the same job here with one fewer dependency, and the app is small enough that Context's usual weakness (every consumer re-rendering on any state change) never actually becomes a problem.

## Modeling variants and stock

Fake Store API has no color/size/stock/brand fields at all. Rather than hand-authoring fake variant data for 20 products, I wrote a small generator `variantConfig.ts` that generates colors, sizes, and stock status (available/low-stock/sold-out) from each product's `id`. It only applies to the two clothing categories. This keeps the data reproducible the same product always shows the same state on every reload, with no backend involved and guarantees all three stock states actually show up.

## What I'd clean up with more time

Two things stand out. First, there's no error handling anywhere in the data-fetching — `fetchProducts`/`fetchProductById` have no try/catch, no retry, and no error UI. A failed request currently just leaves the page stuck on its loading skeleton indefinitely. I'd add proper error states to both pages, plus a top-level React error boundary around the whole app so a rendering exception doesn't just blank the screen with no recovery path.

Second, I'd revisit the variant generator mentioned above for readability.

Lastly, I would've added Lazy Loading in the application. But as this is a small app for a assignment and doesnot have many components and pages, I decided not to add that.
