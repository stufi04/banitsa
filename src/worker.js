import { DurableObject } from 'cloudflare:workers';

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
    return path.startsWith('/api/') ? fail('not found', 404) : env.ASSETS.fetch(req);
  },
};
