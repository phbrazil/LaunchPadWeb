// Aviso de cookies. Nada do Google carrega antes do aceite.
// A escolha fica em localStorage: launchpad.cookies = 'yes' ou 'no'.
const COOKIE_CHOICE = 'launchpad.cookies';
let googleLoaded = false;

function cookieChoice() {
  try { return localStorage.getItem(COOKIE_CHOICE); } catch (e) { return null; }
}

function loadScript(src, cors) {
  const s = document.createElement('script');
  s.async = true;
  if (cors) s.crossOrigin = 'anonymous';
  s.src = src;
  document.head.appendChild(s);
}

// ads: só a página do PC pede anúncios. A dos pads leva a chave do QR no endereço.
function loadGoogle(ads) {
  if (googleLoaded) return;
  googleLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  loadScript('https://www.googletagmanager.com/gtm.js?id=GTM-PWCV9RMS');
  if (ads) loadScript('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7198027050585904', true);
}

// Recusar depois de ter aceitado também apaga os cookies que o Google criou neste site.
function clearGoogleCookies() {
  const host = location.hostname.replace(/^www\./, '');
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim();
    if (!/^(_ga|_gid|_gat|_gcl|__gads|__gpi|__eoi|FCCDCF|FCNEC)/.test(name)) return;
    ['', '; domain=' + host, '; domain=.' + host].forEach((d) => {
      document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
    });
  });
}

function saveCookieChoice(yes) {
  try { localStorage.setItem(COOKIE_CHOICE, yes ? 'yes' : 'no'); } catch (e) { /* sem armazenamento: pergunta de novo na próxima visita */ }
  if (!yes) clearGoogleCookies();
}

function startCookies(ads) {
  const box = document.getElementById('cookies');
  const choice = cookieChoice();
  if (choice === 'yes') loadGoogle(ads);
  box.hidden = choice === 'yes' || choice === 'no';
  document.getElementById('cookiesYes').onclick = () => { saveCookieChoice(true); box.hidden = true; loadGoogle(ads); };
  document.getElementById('cookiesNo').onclick = () => { saveCookieChoice(false); box.hidden = true; };
}
