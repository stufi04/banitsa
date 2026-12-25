import { DurableObject } from 'cloudflare:workers';
import { LANGS, words } from '../public/i18n.js';

const CHARMS = 16; // number of entries in public/charms.js
const HEALTH = 0; // index of the health charm, always baked in when there is room
const KEEP_DAYS = 60;

const json = (data, status = 200) =>
  Response.json(data, { status, headers: { 'cache-control': 'no-store' } });
const fail = (error, status) => json({ error }, status);
const rand = n => {
  const max = Math.floor(2 ** 32 / n) * n;
  let v;
  do v = crypto.getRandomValues(new Uint32Array(1))[0]; while (v >= max);
  return v % n;
};
const key = len => Array.from({ length: len }, () => 'abcdefghjkmnpqrstuvwxyz23456789'[rand(31)]).join('');
const shuffle = a => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const clean = (v, max) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');
const isCharm = c => Number.isInteger(c) && c >= 0 && c < CHARMS;

/** Fill the pan: the host's own fortunes, random ones for the rest, in a secret order. */
export function bake(size, wanted) {
  const own = wanted.slice(0, size)
    .map(f => ({ c: isCharm(f?.c) ? f.c : null, t: clean(f?.t, 160) }))
    .filter(f => f.c !== null || f.t)
    // 12: the clover, for text without a picture; k marks text whose picture the host did choose
    .map(f => ({ c: f.c ?? 12, t: f.t, ...(f.t && f.c !== null && { k: 1 }) }));
  const used = new Set(own.filter(f => !f.t).map(f => f.c));
  const all = [...Array(CHARMS).keys()];
  const pool = shuffle(all.filter(c => !used.has(c) && c !== HEALTH));
  if (!used.has(HEALTH)) pool.unshift(HEALTH);
  while (own.length < size) {
    if (!pool.length) pool.push(...shuffle([...all]));
    own.push({ c: pool.shift(), t: '' });
  }
  return shuffle(own);
}

/** One shared banitsa: all its guests reach this same object, so it alone decides who got which piece. */
export class Banitsa extends DurableObject {
  load() { return this.ctx.storage.get('b'); }

  /** What guests may see. Fortunes still in the pan are never sent. */
  view(b) {
    return {
      title: b.title, size: b.size,
      draws: b.draws.map(d => ({ slot: d.slot, name: d.name, ...b.pan[d.slot] })),
    };
  }

  async save(b) {
    await this.ctx.storage.put('b', b);
    this.send(this.view(b));
  }

  send(data) {
    for (const ws of this.ctx.getWebSockets()) {
      try { ws.send(JSON.stringify(data)); } catch { /* that guest has left */ }
    }
  }

  async create({ title, size, fortunes, admin }) {
    await this.ctx.storage.put('b', { title, size, admin, pan: bake(size, fortunes), draws: [] });
    await this.ctx.storage.setAlarm(Date.now() + KEEP_DAYS * 864e5);
  }

  async alarm() { await this.ctx.storage.deleteAll(); }
  webSocketMessage(ws, msg) { if (msg === 'ping') ws.send('pong'); }
  webSocketClose(ws) { try { ws.close(); } catch { /* already closed */ } }

  async fetch(req) {
    // Receive the body before loading: from load to save nothing may wait on the network,
    // or two guests could be given the same piece.
    const body = req.method === 'POST' ? await req.json().catch(() => null) : null;
    const b = await this.load();
    if (!b) return fail('missing', 404);
    const act = new URL(req.url).pathname.split('/')[4] || '';
    const host = req.headers.get('x-host-key') === b.admin;

    if (act === 'live') {
      if (req.headers.get('upgrade') !== 'websocket') return fail('websocket only', 426);
      const [client, server] = Object.values(new WebSocketPair());
      this.ctx.acceptWebSocket(server);
      server.send(JSON.stringify(this.view(b)));
      return new Response(null, { status: 101, webSocket: client });
    }
    if (!act && req.method === 'GET') return json({ ...this.view(b), host });
    if (!act && req.method === 'DELETE') {
      if (!host) return fail('host only', 403);
      this.send({ gone: true });
      await this.ctx.storage.deleteAlarm();
      await this.ctx.storage.deleteAll();
      return json({ ok: true });
    }
    if (req.method !== 'POST') return fail('not allowed', 405);
    if (!body) return fail('bad request', 400);

    if (act === 'draw') {
      const { slot } = body, name = clean(body.name, 30), token = clean(body.token, 40);
      if (!Number.isInteger(slot) || slot < 0 || slot >= b.size || !name || !token) return fail('bad request', 400);
      const same = b.draws.find(d => d.token === token); // a retry after a lost answer
      if (same) return json({ slot: same.slot, ...this.view(b) });
      if (b.draws.some(d => d.slot === slot)) return fail('taken', 409);
      if (b.draws.some(d => d.name.toLocaleLowerCase('bg') === name.toLocaleLowerCase('bg'))) return fail('name', 409);
      b.draws.push({ slot, name, token });
      await this.save(b);
      return json({ slot, ...this.view(b) });
    }
    return fail('not found', 404);
  }
}

const SITE = 'https://banitsa.app';
/** The page with its text already in it, for search engines, AI assistants and anyone without JavaScript. */
async function page(req, env, path) {
  const h = new Headers(req.headers);
  h.delete('if-none-match'); // the file's own tag says nothing about the text added here
  h.delete('if-modified-since');
  const res = await env.ASSETS.fetch(new Request(new URL('/', req.url), { method: req.method, headers: h }));
  const out = new Response(res.body, res);
  out.headers.delete('etag');
  out.headers.delete('last-modified');
  if (path.startsWith('/b/')) out.headers.set('x-robots-tag', 'noindex, nofollow'); // a family's banitsa stays theirs
  if (!res.ok || !(res.headers.get('content-type') || '').includes('text/html')) return out;

  const p = path.replace(/^\/|\/$/g, ''), home = p === '' || LANGS.includes(p), lang = LANGS.includes(p) ? p : 'bg', w = words[lang];
  const rw = new HTMLRewriter()
    .on('html', { element(e) { e.setAttribute('lang', lang); } })
    .on('[data-t]', { element(e) { const t = w[e.getAttribute('data-t')]; if (typeof t === 'string') e.setInnerContent(t); } });
  if (home) {
    const set = v => ({ element(e) { e.setAttribute('content', v); } });
    const about = {
      '@context': 'https://schema.org', '@type': 'WebApplication', name: w.title, alternateName: 'banitsa.app', url: `${SITE}/${p}`,
      description: w.pageText, inLanguage: LANGS, image: `${SITE}/preview.jpg`, applicationCategory: 'GameApplication',
      operatingSystem: 'Any', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    };
    rw.on('title', { element(e) { e.setInnerContent(w.pageTitle); } })
      .on('meta[name="description"]', set(w.pageText))
      .on('meta[property="og:title"]', set(w.title))
      .on('meta[property="og:description"]', set(w.siteText))
      .on('#title', { element(e) { e.setInnerContent(w.title); } })
      .on('#table', { element(e) { e.removeAttribute('hidden'); } })
      .on('head', { element(e) {
        e.append(`<link rel="canonical" href="${SITE}/${p}">`
          + LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE}/${l}">`).join('')
          + `<link rel="alternate" hreflang="x-default" href="${SITE}/">`
          + `<script type="application/ld+json">${JSON.stringify(about)}</script>`, { html: true });
      } });
  }
  return rw.transform(out);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), path = url.pathname;
    if (url.hostname.startsWith('www.')) {
      url.hostname = url.hostname.slice(4);
      return Response.redirect(url.href, 301);
    }
    if (path === '/api/b' && req.method === 'POST') {
      const { success } = await env.CREATE_LIMIT.limit({ key: req.headers.get('cf-connecting-ip') || 'local' });
      if (!success) return fail('slow down', 429);
      if (Number(req.headers.get('content-length')) > 50_000) return fail('too big', 413);
      const body = await req.json().catch(() => null);
      const size = body?.size;
      if (!Number.isInteger(size) || size < 2 || size > 30) return fail('size', 400);
      const id = key(10), admin = key(24);
      await env.BANITSA.get(env.BANITSA.idFromName(id)).create({
        title: clean(body.title, 60), size, admin,
        fortunes: Array.isArray(body.fortunes) ? body.fortunes : [],
      });
      return json({ id, admin }, 201);
    }
    const m = path.match(/^\/api\/b\/([a-z0-9]{10})(\/[a-z]+)?$/);
    if (m) return env.BANITSA.get(env.BANITSA.idFromName(m[1])).fetch(req);
    if (path.startsWith('/api/')) return fail('not found', 404);
    return /^\/(bg|en|es|new|b\/.*)?\/?$/.test(path) ? page(req, env, path) : env.ASSETS.fetch(req);
  },
};
