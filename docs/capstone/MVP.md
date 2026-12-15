# First-release MVP

Scope recorded for the solo capstone on 15 December 2026.

| Priority | Requirement | Acceptance check |
| --- | --- | --- |
| Must | FR-01 guest flow | Reach a result or a clear empty state without login or a photo. |
| Must | FR-03/04 preferences, occasion and budget | A new request uses updated inputs and rejects an invalid budget. |
| Must | FR-13–17 catalog | Display the source and date of catalog data or label the dataset as a demo fixture. |
| Must | FR-22–24 prices and budget | Verify that the subtotal equals the known item prices. Exclude over-budget outfits and identify missing prices. |
| Deferred | FR-05–09 photo analysis | Keep the manual path first. Check consent, deletion and recommendation quality before adding photo input. |
| Deferred | FR-02/10 accounts and saved outfits | A single guest session covers the first-release walkthrough. |

## Demo acceptance plan

Use a labelled fixture with one outfit priced at KZT 20,000.

1. Request matching style and occasion with a KZT 25,000 limit. Expect the outfit with a KZT 20,000 subtotal.
2. Set the cap to KZT 15,000. Expect no over-budget outfit.
3. Request an occasion absent from the fixture. Expect the no-match message.

These inputs and expected outputs are planned checks. The [existing Figma design](../ux/FIGMA-PROTOTYPE.md) supports the walkthrough. Executed application tests remain pending.
