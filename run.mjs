import { readFileSync } from 'node:fs';

const cases = JSON.parse(readFileSync(new URL('./cases.json', import.meta.url)));
const [name, mode, ...extra] = process.argv.slice(2);
if (!Object.hasOwn(cases, name) || (mode && mode !== '--live') || extra.length) {
  console.error('Usage: node run.mjs <' + Object.keys(cases).join('|') + '> [--live]');
  process.exit(2);
}

const { host, path, body, response } = cases[name];
if (mode !== '--live') {
  console.log(JSON.stringify({ body, response }, null, 2));
} else {
  const key = process.env.RAPIDAPI_KEY;
  if (!key) throw new Error('Set RAPIDAPI_KEY before using --live');
  if (!/^[a-z0-9-]+\.p\.rapidapi\.com$/.test(host) || !path.startsWith('/')) {
    throw new Error('Unexpected API destination');
  }
  const res = await fetch('https://' + host + path, {
    method: 'POST',
    redirect: 'error',
    signal: AbortSignal.timeout(20000),
    headers: { 'Content-Type': 'application/json', 'X-RapidAPI-Key': key, 'X-RapidAPI-Host': host },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error('HTTP ' + res.status + ' — check the plan, quota and request body');
  console.log(JSON.stringify(await res.json(), null, 2));
}
