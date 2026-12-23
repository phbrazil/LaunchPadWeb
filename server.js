const crypto = require('crypto');
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const storage = require('./storage');

const PORT = Number(process.env.PORT) || 3000;
const PAGES = { '/': 'index.html', '/player': 'player.html' };
const clients = new Set(); // conexões abertas: { res, player, version }

const playerCount = () => [...clients].filter((c) => c.player).length;

// Uma aba do /player aberta há tempos se reconecta com o código antigo.
// A versão enviada por ela permite avisar que precisa ser recarregada.
const playerHtml = () => fs.readFileSync(path.join(__dirname, 'public', 'player.html'), 'utf8');
const playerVersion = () => crypto.createHash('sha1').update(playerHtml()).digest('hex').slice(0, 10);

function announcePlayers() {
  const version = playerVersion();
  broadcast('players', playerCount());
  broadcast('outdated', [...clients].filter((c) => c.player && c.version !== version).length);
}

function broadcast(event, data) {
  for (const c of clients) c.res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    const bad = (status, msg) => reject(Object.assign(new Error(msg), { status }));
    // Exigir JSON impede que outro site aberto no navegador dispare os sons.
    if (!/^application\/json/.test(req.headers['content-type'] || '')) return bad(415, 'Envie JSON');
    let raw = '';
    req.setEncoding('utf8');
    req.on('data', (d) => {
      raw += d;
      if (raw.length > 10000) { bad(413, 'Pedido grande demais'); req.destroy(); }
    });
    req.on('end', () => {
      try { resolve(JSON.parse(raw || '{}') || {}); } catch (e) { bad(400, 'JSON inválido'); }
    });
    req.on('error', reject);
  });
}

async function handle(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const route = `${req.method} ${url.pathname}`;
  let m;

  if (req.method === 'GET' && PAGES[url.pathname]) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
    if (url.pathname === '/player') return res.end(playerHtml().replace('__VERSION__', playerVersion()));
    return fs.createReadStream(path.join(__dirname, 'public', PAGES[url.pathname])).pipe(res);
  }

  if (route === 'GET /events') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' });
    const client = { res, player: url.searchParams.get('role') === 'player', version: url.searchParams.get('v') };
    clients.add(client);
    req.on('close', () => {
      clients.delete(client);
      announcePlayers();
    });
    res.write(`event: pads\ndata: ${JSON.stringify(await storage.listPads())}\n\n`);
    return announcePlayers();
  }

  if (route === 'GET /api/audios') return json(res, 200, await storage.listAudios());

  if (route === 'POST /api/stop') {
    await readJson(req);
    broadcast('stop', {});
    return json(res, 200, { players: playerCount() });
  }

  if ((m = /^POST \/api\/pads\/(\d+)\/play$/.exec(route))) {
    await readJson(req);
    broadcast('play', { id: Number(m[1]) });
    return json(res, 200, { players: playerCount() });
  }

  if ((m = /^PUT \/api\/pads\/(\d+)$/.exec(route))) {
    const body = await readJson(req);
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    if (!name || name.length > 40) return json(res, 400, { error: 'O nome precisa ter de 1 a 40 caracteres' });
    if (!(await storage.listAudios()).includes(body.file)) return json(res, 400, { error: 'Áudio não encontrado na pasta' });
    const pad = await storage.updatePad(Number(m[1]), { name, file: body.file });
    if (!pad) return json(res, 404, { error: 'Pad não existe' });
    broadcast('pads', await storage.listPads());
    return json(res, 200, pad);
  }

  if ((m = /^GET \/audio\/(\d+)$/.exec(route))) {
    const audio = await storage.getAudio(Number(m[1]));
    if (!audio) return json(res, 404, { error: 'Áudio não encontrado' });
    res.writeHead(200, { 'Content-Type': audio.mime, 'Content-Length': audio.data.length, 'Cache-Control': 'no-cache' });
    return res.end(audio.data);
  }

  json(res, 404, { error: 'Não encontrado' });
}

const server = http.createServer((req, res) => {
  handle(req, res).catch((e) => {
    if (!e.status) console.error(e);
    if (res.headersSent) return res.end();
    json(res, e.status || 500, { error: e.status ? e.message : 'Erro no servidor' });
  });
});

setInterval(() => { for (const c of clients) c.res.write(': ping\n\n'); }, 25000);

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Neste PC (saída de som): http://localhost:${PORT}/player`);
  for (const list of Object.values(os.networkInterfaces())) {
    for (const i of list) {
      if (i.family === 'IPv4' && !i.internal) console.log(`Launchpad na rede:        http://${i.address}:${PORT}`);
    }
  }
});
