// Troca mensagens entre o celular e o PC por servidores MQTT públicos.
// Os servidores veem só dados cifrados: a chave sai do segredo que está no link do QR code.
// Usa dois servidores ao mesmo tempo; se um cair, o outro mantém a conexão.
const RELAY_SERVERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];

function createRelay(secret, side, onMessage, onStatus, servers) {
  const text = new TextEncoder();
  const hash = (s) => crypto.subtle.digest('SHA-256', text.encode(s));
  const hex = (b) => Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join('');
  const seen = new Set(); // a mesma mensagem chega pelos dois servidores; também barra repetição por terceiros
  let key = null, inbox = '', outbox = '', closed = false;

  // ---- MQTT 3.1.1, só o necessário ----
  function packet(type, parts) {
    const size = parts.reduce((n, p) => n + p.length, 0);
    const head = [type];
    let n = size;
    do { const b = n % 128; n = Math.floor(n / 128); head.push(n ? b | 128 : b); } while (n);
    const out = new Uint8Array(head.length + size);
    out.set(head);
    let at = head.length;
    parts.forEach((p) => { out.set(p, at); at += p.length; });
    return out;
  }
  function str(s) {
    const b = text.encode(s);
    const out = new Uint8Array(b.length + 2);
    out.set([b.length >> 8, b.length & 255]);
    out.set(b, 2);
    return out;
  }

  const links = (servers || RELAY_SERVERS).map((url) => ({ url, ws: null, up: false, waiting: false, fails: 0, timer: 0 }));

  function open(l) {
    clearTimeout(l.timer);
    if (closed) return;
    let ws, buf = new Uint8Array(0);
    const drop = () => {
      if (l.ws !== ws) return;
      l.ws = null;
      l.up = l.waiting = false;
      try { ws.close(); } catch (e) { /* já fechado */ }
      onStatus();
      if (!closed) l.timer = setTimeout(() => open(l), Math.min(30000, 1000 * Math.pow(2, l.fails++)));
    };
    l.drop = drop;
    ws = l.ws = new WebSocket(l.url, 'mqtt');
    ws.binaryType = 'arraybuffer';
    l.timer = setTimeout(() => { if (!l.up) drop(); }, 12000);
    ws.onclose = ws.onerror = drop;
    ws.onopen = () => {
      const id = 'lp' + hex(crypto.getRandomValues(new Uint8Array(10)));
      // sessão limpa, keepalive de 180 s: abas em segundo plano só rodam timers a cada minuto
      ws.send(packet(0x10, [str('MQTT'), [4, 2, 0, 180], str(id)]));
    };
    ws.onmessage = (e) => {
      if (l.ws !== ws) return;
      l.waiting = false;
      const add = new Uint8Array(e.data), all = new Uint8Array(buf.length + add.length);
      all.set(buf);
      all.set(add, buf.length);
      buf = all;
      for (;;) {
        let len = 0, mul = 1, i = 1, b;
        do {
          if (i >= buf.length) return;
          b = buf[i++];
          len += (b & 127) * mul;
          mul *= 128;
        } while (b & 128 && i < 5);
        if (len > 100000) return drop();
        if (buf.length < i + len) return;
        const type = buf[0] >> 4, body = buf.slice(i, i + len);
        buf = buf.slice(i + len);
        if (type === 2) {
          if (body[1] !== 0) return drop();
          ws.send(packet(0x82, [[0, 1], str(inbox), [0]]));
        } else if (type === 9) {
          if (body[2] === 128) return drop();
          clearTimeout(l.timer);
          l.up = true;
          l.fails = 0;
          onStatus();
        } else if (type === 3) {
          receive(body.slice(2 + (body[0] << 8 | body[1])));
        }
      }
    };
  }

  async function receive(data) {
    let msg;
    try {
      const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(0, 12), additionalData: text.encode(inbox) }, key, data.slice(12));
      msg = JSON.parse(new TextDecoder().decode(plain));
    } catch (e) { return; } // não foi escrita por quem tem o link
    if (closed || seen.has(msg.i)) return;
    seen.add(msg.i);
    onMessage(msg.m);
  }

  // Fila para as mensagens saírem na ordem em que foram pedidas.
  let queue = Promise.resolve();
  function send(m) {
    if (!isUp()) return false;
    queue = queue.then(async () => {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const plain = text.encode(JSON.stringify({ i: hex(crypto.getRandomValues(new Uint8Array(8))), m }));
      const enc = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: text.encode(outbox) }, key, plain));
      const p = packet(0x30, [str(outbox), iv, enc]);
      links.forEach((l) => { if (l.up && l.ws.readyState === 1) l.ws.send(p); });
    }).catch(() => {});
    return true;
  }
  const isUp = () => links.some((l) => l.up);

  // Conexão morta em silêncio (celular bloqueado, troca de rede): sem resposta ao ping, reconecta.
  function ping(l) {
    if (!l.up) return;
    if (l.waiting || l.ws.readyState !== 1) return l.drop();
    l.waiting = true;
    l.ws.send(new Uint8Array([0xc0, 0]));
  }
  const beat = setInterval(() => links.forEach(ping), 20000);

  // Para quando a tela volta: confere rápido em vez de esperar o próximo ping.
  function check() {
    links.forEach((l) => {
      l.fails = 0;
      if (!l.ws) return open(l);
      l.waiting = false;
      ping(l);
      const ws = l.ws;
      setTimeout(() => { if (ws && l.ws === ws && l.waiting) l.drop(); }, 4000);
    });
  }

  (async () => {
    const topic = 'launchpad/' + hex(await hash(secret + ':topico')).slice(0, 32);
    key = await crypto.subtle.importKey('raw', await hash(secret + ':chave'), 'AES-GCM', false, ['encrypt', 'decrypt']);
    inbox = topic + '/' + side;
    outbox = topic + '/' + (side === 'pc' ? 'celular' : 'pc');
    links.forEach(open);
  })();

  return {
    send, isUp, check, links,
    close() {
      closed = true;
      clearInterval(beat);
      links.forEach((l) => { clearTimeout(l.timer); if (l.ws) l.ws.close(); });
    },
  };
}
