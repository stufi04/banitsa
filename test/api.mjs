// Run against a dev server: npm run dev, then npm test
import assert from 'node:assert/strict';
const base = process.env.BASE || 'http://localhost:8787';
const call = async (path, body, method = 'POST', headers = {}) => {
  const r = await fetch(base + path, { method, headers, body: body && JSON.stringify(body) });
  return { status: r.status, data: await r.json() };
};
const made = [];
const make = async (size, fortunes = []) => {
  const { data } = await call('/api/b', { title: 'Тест', size, fortunes });
  made.push(data);
  return data;
};
const cleanUp = () => Promise.all(made.map(b => call(`/api/b/${b.id}`, null, 'DELETE', { 'x-host-key': b.admin })));
process.on('uncaughtException', async e => { console.error(e); await cleanUp(); process.exit(1); });
let n = 0;
const ok = m => { n++; console.log('ok  ' + m); };

{ // 40 guests race for 10 pieces
  const { id } = await make(10);
  const rs = await Promise.all(Array.from({ length: 40 }, (_, i) =>
    call(`/api/b/${id}/draw`, { slot: i % 10, name: 'Гост ' + i, token: 't' + i })));
  assert.equal(rs.filter(r => r.status === 200).length, 10);
  assert.equal(rs.filter(r => r.status === 409).length, 30);
  const { data } = await call(`/api/b/${id}`, null, 'GET');
  assert.equal(new Set(data.draws.map(d => d.slot)).size, 10);
  assert.equal(new Set(data.draws.map(d => d.c)).size, 10);
  assert(data.draws.some(d => d.c === 0));
  ok('each piece goes to exactly one guest; charms are unique and include health');
}
{ // host's own fortunes, live updates, secrets
  const { id, admin } = await make(4, [{ c: null, t: 'Татко мие чиниите' }, { c: 3, t: '' }, { c: 1, t: 'Тайна <b>любов</b>' }, { c: null, t: '' }]);
  const before = await call(`/api/b/${id}`, null, 'GET');
  assert(!JSON.stringify(before.data).includes('чиниите') && !JSON.stringify(before.data).includes(admin));
  assert.equal(before.data.host, false);
  ok('undrawn fortunes and the host key are not exposed');
  const ws = new WebSocket(`${base.replace('http', 'ws')}/api/b/${id}/live`), seen = [];
  ws.onmessage = e => seen.push(JSON.parse(e.data));
  await new Promise(r => { ws.onopen = r; });
  for (let i = 0; i < 4; i++) await call(`/api/b/${id}/draw`, { slot: i, name: 'Г' + i, token: 'k' + i });
  await new Promise(r => setTimeout(r, 300));
  assert.equal(seen.at(-1).draws.length, 4);
  ok('other guests see draws live');
  const got = seen.at(-1).draws.map(d => d.c + d.t);
  for (const x of ['12Татко мие чиниите', '3', '1Тайна <b>любов</b>', '0']) assert(got.includes(x), x);
  ok("host's fortunes are all in the pan, the rest random");
  const chosen = t => seen.at(-1).draws.find(d => d.t === t).k;
  assert.equal(chosen('Татко мие чиниите'), undefined);
  assert.equal(chosen('Тайна <b>любов</b>'), 1);
  ok('text alone and text with a chosen charm can be told apart');
  const h = { 'x-host-key': admin };
  assert.equal((await call(`/api/b/${id}`, null, 'DELETE')).status, 403);
  ok('guests cannot delete');
  assert.equal((await call(`/api/b/${id}/return`, { slot: 0 }, 'POST', h)).status, 404);
  assert.equal((await call(`/api/b/${id}`, null, 'GET')).data.draws.length, 4);
  ok('a drawn piece stays drawn, even for the host');
  const two = await make(3), draw = (slot, name, token) => call(`/api/b/${two.id}/draw`, { slot, name, token });
  const a = await draw(0, 'Нов', 'same');
  assert.deepEqual(await draw(0, 'Нов', 'same'), a);
  assert.equal((await draw(1, 'нов', 'other')).data.error, 'name');
  ok('one piece per name, and safe retries');
  assert.equal((await call(`/api/b/${id}`, null, 'DELETE', h)).status, 200);
  assert.equal((await call(`/api/b/${id}`, null, 'GET')).status, 404);
  assert(seen.length && (await new Promise(r => setTimeout(r, 200)), seen.at(-1).gone));
  ws.close();
  ok('host can delete it');
}
for (const size of [1, 31, 2.5, '8', null]) assert.equal((await call('/api/b', { size })).status, 400);
assert.equal((await call('/api/b/zzzzzzzzzz', null, 'GET')).status, 404);
ok('bad sizes and unknown links are refused');
{ // what search engines and AI assistants read, without running any JavaScript
  const get = async p => { const r = await fetch(base + p); return { r, h: await r.text() }; };
  for (const [p, title, text] of [['/', 'Виртуална баница', 'Традицията'], ['/bg', 'Виртуална баница', 'дрянови'], ['/en', 'Virtual banitsa', 'dogwood'], ['/es', 'Banitsa de la suerte virtual', 'cornejo']]) {
    const { r, h } = await get(p);
    assert(h.match(/<title>(.*?)<\/title>/)[1].includes(title) && h.includes(text), p);
    assert(h.includes(`rel="canonical" href="https://banitsa.app${p}"`) && h.includes('hreflang="es"'), p);
    assert(!r.headers.get('x-robots-tag'), p);
  }
  ok('each language has its own readable page');
  assert.match((await get('/b/zzzzzzzzzz')).r.headers.get('x-robots-tag'), /noindex/);
  assert.match((await get('/robots.txt')).h, /^Sitemap: /m);
  assert.match((await get('/sitemap.xml')).h, /<loc>https:\/\/banitsa\.app\/en<\/loc>/);
  ok('shared banitsas stay out of search; robots.txt and the sitemap are served');
}
await cleanUp();
for (const b of made) assert.equal((await call(`/api/b/${b.id}`, null, 'GET')).status, 404);
console.log(`${n} checks passed, ${made.length} test banitsas deleted`);
