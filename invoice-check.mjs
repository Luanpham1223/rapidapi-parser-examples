// Node 20+ | node invoice-check.mjs | node invoice-check.mjs --live
// Synthetic X12 810 examples only. See https://logan-parser-lab.pages.dev/#ordertally
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';

export const cases = [
  ['Matches', 750, '7.50', '0.00'],
  ['Above subtotal', 775, '7.75', '0.25'],
  ['Below subtotal', 700, '7.00', '-0.50']
].map(([label, cents, declared_total, difference]) => ({
  label,
  body: { text: 'ST*810*0001~BIG*20261224*INV1**PO1~IT1*1*2*EA*3.75~TDS*' + cents + '~SE*5*0001~' },
  expected: { transaction: '810', subtotal: '7.50', declared_total, difference,
    issues: cents === 750 ? [] : ['TOTAL_DIFFERS'] }
}));

export function check(sample, result) {
  for (const [field, value] of Object.entries(sample.expected)) {
    assert.deepStrictEqual(result[field], value, sample.label + ' — unexpected ' + field);
  }
  return result.issues.includes('TOTAL_DIFFERS') ? 'REVIEW' : 'MATCH';
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length && (args.length !== 1 || args[0] !== '--live')) {
    throw new Error('Usage: node invoice-check.mjs [--live]');
  }
  const live = args[0] === '--live';
  const host = 'ordertally-x12-850-purchase-order-parser.p.rapidapi.com';
  if (live && !process.env.RAPIDAPI_KEY) throw new Error('Set RAPIDAPI_KEY before using --live');
  console.log(live ? 'Live mode uses three RapidAPI requests.' : 'Offline preview using saved results. No network requests.');
  for (const sample of cases) {
    let result = sample.expected;
    if (live) {
      const response = await fetch('https://' + host + '/edi/v1/process', {
        method: 'POST', redirect: 'error', signal: AbortSignal.timeout(15000),
        headers: { 'Content-Type': 'application/json', 'X-RapidAPI-Host': host, 'X-RapidAPI-Key': process.env.RAPIDAPI_KEY },
        body: JSON.stringify(sample.body)
      });
      if (!response.ok) throw new Error('HTTP ' + response.status + ' — check your subscription and quota');
      result = await response.json();
    }
    console.log(sample.body.text);
    console.log(check(sample, result), sample.label, '| lines', result.subtotal, '| invoice', result.declared_total, '| difference', result.difference);
  }
  console.log('Review freight, taxes and allowances before rejecting a mismatch. MATCH only covers line arithmetic.');
  console.log('Try the interactive example at https://logan-parser-lab.pages.dev/#ordertally');
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
