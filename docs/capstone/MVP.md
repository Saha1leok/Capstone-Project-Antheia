# First-release MVP

The CLO1/CLO3 MVP is the [offline Style DNA build](../../frontend/offline-mvp/dist) from Antheia Offline/dist.

| Priority | Requirement | Acceptance check |
| --- | --- | --- |
| Must | Style DNA homepage | Show the sample profile and three outfits. Open outfit details and retain favorites after reload. |
| Must | Color & Style | Open Deep Winter and show distinct Calm & polished and Bold & expressive advice. |
| Must | AI Stylist demo | Open chat from both entry points. A color prompt produces a labelled Deep Winter example reply. |
| Must | My Closet | Filter sample outfits. Add a named item and find it in its category after reloading on the same origin. |
| Deferred | Photo analysis and live AI | Consent, deletion and advice quality need separate validation. |
| Deferred | Retailers and accounts | Demand, retailer access and cross-device synchronization need separate work. |

## Demo acceptance plan

1. On Style DNA, open the first outfit and save it. Reload and check that it remains saved.
2. Open Color & Style and compare the two image goals with the example palette.
3. Enter “Show me a color palette” in AI Stylist and check the labelled reply.
4. Filter My Closet to Work. Add a named item, reload and find it in the selected category.

The [board and verification record](BOARD.md) link each implemented scenario to the relevant issue, pull request and commit.
