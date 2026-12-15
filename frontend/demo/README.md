# Antheia guest outfit demo

Open `index.html` in a browser. No server, account, photo or network connection is required.

1. Select Casual and Everyday, enter 25,000 KZT and select Find outfits. The demo shows three items and a 20,000 KZT subtotal.
2. Lower the budget to 15,000 KZT. The 20,000 KZT outfit is excluded.
3. Restore the budget to 25,000 KZT and choose Formal event. The no-match message appears.

The catalog is a labelled fixture. The release demo covers manual preferences and a hard budget cap. Accounts, retailer feeds, saved outfits and photo analysis remain outside this slice.

## Verification

Run `node --test frontend/demo/outfits.test.js` from the repository root. The five tests passed on 15 December 2026. They cover subtotal, hard cap, no-match, missing-price exclusion and invalid input.

Four browser checks also passed in Chrome at a 390 px viewport. The checks exercised the guest result, the hard cap, the unsupported occasion and native validation for a zero budget. No page errors or horizontal overflow were reported. The checks were run with Codex assistance. An independent PR review is pending.
