# Logan Pierce API Tools

[Download Postman collections and n8n workflows](https://logan-pierce-api-tools.pages.dev/integrations/) · [Browse the JSON files](./integrations/) · [Try eight browser demos](https://logan-pierce-api-tools.pages.dev/)

Open a saved response in Postman to inspect the JSON without a key. The collection includes 24 requests across eight APIs. For an n8n example, [check the subtotal on an X12 purchase order](./integrations/ordertally.n8n.json). Live requests use your RapidAPI plan quota.

## Seven parser examples in Python and JavaScript

## Try the parsers in your browser

Compare 14 saved results and copy Python requests with no setup. To try a live request, open the plan link in the right column, choose BASIC on RapidAPI and paste the JSON into the matching endpoint. Use synthetic data.

| Interactive example | Free requests/month | Plans · BASIC free and optional PRO |
| --- | ---: | --- |
| [OrderTally · Catch a $0.25 X12 invoice mismatch](https://logan-parser-lab.pages.dev/#ordertally) | 200 | [5,000 for $2.99/month](https://rapidapi.com/GuhujoLihiy/api/ordertally-x12-850-purchase-order-parser/pricing) |
| [ParcelFold · See why 11 kg can bill as 22 kg](https://logan-parser-lab.pages.dev/#parcelfold) | 1,000 | [30,000 for $2.49/month](https://rapidapi.com/GuhujoLihiy/api/parcelfold-shipping-dimensions-extractor/pricing) |
| [CardSift · Review similar vCard names before a CRM import](https://logan-parser-lab.pages.dev/#cardsift) | 200 | [5,000 for $2.99/month](https://rapidapi.com/GuhujoLihiy/api/cardsift-vcard-to-json-csv-and-duplicate-review/pricing) |
| [LotLens · Distinguish GS1 lot (10) from serial (21)](https://logan-parser-lab.pages.dev/#lotlens) | 1,000 | [50,000 for $1.99/month](https://rapidapi.com/GuhujoLihiy/api/lotlens-gs1-barcode-parser/pricing) |
| [BoxProof · Find duplicate ISO 6346 container IDs](https://logan-parser-lab.pages.dev/#boxproof) | 1,000 | [30,000 for $2.49/month](https://rapidapi.com/GuhujoLihiy/api/boxproof-iso-6346-container-manifest-checker/pricing) |
| [CueAudit · Check subtitle overlap and reading speed](https://logan-parser-lab.pages.dev/#cueaudit) | 300 | [10,000 for $1.99/month](https://rapidapi.com/GuhujoLihiy/api/cueaudit-srt-webvtt-converter-and-reading-speed/pricing) |
| [DateFence · Find the first available Monday](https://logan-parser-lab.pages.dev/#datefence) | 500 | [10,000 for $2.99/month](https://rapidapi.com/GuhujoLihiy/api/datefence-rrule-recurrence-and-conflict-finder/pricing) |

## Test three X12 810 invoice totals

Run [invoice-check.mjs](invoice-check.mjs) with Node.js 20+ and no packages. Two units at $3.75 give a $7.50 subtotal. The examples change only TDS, the invoice amount in cents.

| TDS | Difference | What to check |
| --- | --- | --- |
| 750 | $0.00 | Line arithmetic matches |
| 775 | +$0.25 | Review freight or tax |
| 700 | −$0.50 | Review allowances or discounts |

`node invoice-check.mjs` previews saved results offline. A difference alone is insufficient to reject an invoice.

For an integration test, [choose an OrderTally plan](https://rapidapi.com/GuhujoLihiy/api/ordertally-x12-850-purchase-order-parser/pricing), set `RAPIDAPI_KEY` in your environment and run `node invoice-check.mjs --live`. This uses three requests and exits with an error if any expected field differs. Keep your key out of source control.

## Run locally

An EDI purchase order declares **8.00**. Its lines add up to **7.75**. Can your importer catch the difference before it writes the order?

Try the example offline with Python 3.10+ or Node.js 20+. No packages or key required.

```sh
python run.py ordertally
node run.mjs ordertally
```

Look for `"subtotal": "7.75"` and `"issues": ["TOTAL_DIFFERS"]`. A successful HTTP request can still reveal a problem with the source document.

## Pick a sample

Replace `ordertally` with any command below. The product links open the RapidAPI playground listings for APIs I publish.

| API | Command | What to check | Free BASIC requests/month |
|---|---|---|---:|
| [LotLens](https://rapidapi.com/GuhujoLihiy/api/lotlens-gs1-barcode-parser) | `lotlens` | Keep the leading zero in GTIN 09506000134352 and extract lot ABC123. | 1000 |
| [ParcelFold](https://rapidapi.com/GuhujoLihiy/api/parcelfold-shipping-dimensions-extractor) | `parcelfold` | Two cartons weigh 10 kg together. The dimensional estimate is 9.6 kg. | 1000 |
| [CardSift](https://rapidapi.com/GuhujoLihiy/api/cardsift-vcard-to-json-csv-and-duplicate-review) | `cardsift` | Compare two vCards sharing a phone number. Keep both names for review. | 200 |
| [BoxProof](https://rapidapi.com/GuhujoLihiy/api/boxproof-iso-6346-container-manifest-checker) | `boxproof` | Find duplicate ISO 6346 rows 1 and 2 and a missing check digit on row 4. | 1000 |
| [OrderTally](https://rapidapi.com/GuhujoLihiy/api/ordertally-x12-850-purchase-order-parser) | `ordertally` | Catch an X12 850 total of 8.00 when the lines add up to 7.75. | 200 |
| [CueAudit](https://rapidapi.com/GuhujoLihiy/api/cueaudit-srt-webvtt-converter-and-reading-speed) | `cueaudit` | Shift SRT to WebVTT by 250 ms. Find the overlap and 50 characters per second in cue 2. | 300 |
| [DateFence](https://rapidapi.com/GuhujoLihiy/api/datefence-rrule-recurrence-and-conflict-finder) | `datefence` | Skip February and avoid RRULE conflicts to find April 6, 2026. | 500 |

## Make one live request

1. Open the product above and review its current Pricing page. Select BASIC for the API you want to test. Each API has a separate quota.
2. Supply your own RapidAPI application key as the environment variable `RAPIDAPI_KEY` using your terminal or secret manager. Keep it out of source files and browser code.
3. Choose **one** of these commands. Each live run uses a request.

```sh
python run.py boxproof --live
node run.mjs boxproof --live
```

The clients send the selected JSON body to RapidAPI. Use synthetic inputs. A 403 can indicate a missing subscription or invalid key. For 429, check your rate and quota before retrying.

## Read the fixtures

[Compare every request and response](cases.json) or inspect the [Python](run.py) and [JavaScript](run.mjs) clients. Offline mode prints saved examples. It never contacts the gateway. The LotLens fixture uses 2027-12-01 UTC so relative expiry fields will vary in live responses.

Review flagged contacts before merging them. Container check digits cannot prove a shipment exists. Parcel weights are estimates and DateFence operates on calendar dates.
