# Logan Pierce API Tools

[Interactive demos](https://logan-pierce-api-tools.pages.dev/) · [Setup guide](https://logan-pierce-api-tools.pages.dev/integrations/)

Import this collection and open a saved response to preview JSON without calling the API. For a live call, subscribe to the selected API on RapidAPI. Create a local environment variable named **rapidapi_key**, mark it sensitive, keep its value private and select that environment. Send one request at a time. Live requests use your plan quota. Each product has a separate subscription. Only send data you have permission to process.

## n8n

Import one .n8n.json file into a new workflow. Open the HTTP Request node and create a Header Auth credential. Set the header Name field to X-RapidAPI-Key and Value to your own RapidAPI key. Keep secrets in the credential store. Select that credential and execute manually. Each template sends one sample request and summarizes its response. The templates are inactive by default. Use synthetic test data. Execution history can include inputs and outputs.

## Pick a workflow

- [Reconcile an X12 order before ERP import](https://logan-pierce-api-tools.pages.dev/ordertally/). The lines total 7.75. The order declares 8.00, so expect TOTAL_DIFFERS.
- [Estimate billable weight from a packing note](https://logan-pierce-api-tools.pages.dev/parcelfold/). Two 5 kg cartons give an estimated billable weight of 10 kg.
- [Read a GS1 batch label for stock intake](https://logan-pierce-api-tools.pages.dev/lotlens/). Keep the GTIN as text to preserve its leading zero. The expiry status depends on the run date.
- [Review duplicate container IDs on a manifest](https://logan-pierce-api-tools.pages.dev/boxproof/). Rows 1 and 2 represent the same container. Check invalid rows before shipment.
- [Check incoming vCards for shared contact details](https://logan-pierce-api-tools.pages.dev/cardsift/). Review the shared phone number before importing. No contacts are merged.
- [Extract contact details from an inbound inquiry](https://logan-pierce-api-tools.pages.dev/devforge/). Expect ada@example.com as the primary email. This flow never sends email.
- [Check subtitle cues before video delivery](https://logan-pierce-api-tools.pages.dev/cueaudit/). Cue 2 overlaps the previous cue and exceeds the reading speed limit.
- [Find the first available recurring meeting date](https://logan-pierce-api-tools.pages.dev/datefence/). After exclusions and conflicts, the first free date is 2026-04-06.

## Troubleshooting

401 or 403 usually means the key or subscription needs attention. For 422, restore the sample and check the required fields. For 429, check quota and rate limits before retrying. Saved examples are illustrative. Dates, domain checks and generated data can vary.
