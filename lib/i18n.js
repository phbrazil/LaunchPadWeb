// Idioma das páginas: o escolhido nos botões PT/EN/ES. Sem escolha, o primeiro da lista
// do navegador que existir aqui; se nenhum, inglês.
// O texto em português no código é a chave. Sem tradução, aparece o próprio português.
// Cada linha: português: [inglês, espanhol]. {0} é trocado por um valor.
const TEXTS = {
  // Tela dos pads
  'Conectando…': ['Connecting…', 'Conectando…'],
  'Tela cheia': ['Full screen', 'Pantalla completa'],
  'Parar tudo': ['Stop all', 'Parar todo'],
  'Abra esta página no computador primeiro': ['Open this page on your computer first', 'Abre esta página primero en la computadora'],
  'No computador, abra <b id="host"></b> no Chrome ou Edge.': ['On your computer, open <b id="host"></b> in Chrome or Edge.', 'En la computadora, abre <b id="host"></b> en Chrome o Edge.'],
  'Clique em <b>Ativar</b>.': ['Click <b>Activate</b>.', 'Haz clic en <b>Activar</b>.'],
  'Aponte a câmera deste celular para o QR code que aparecer lá.': ['Point this phone’s camera at the QR code that appears there.', 'Apunta la cámara de este celular al código QR que aparecerá allí.'],
  'Este aparelho é o computador': ['This device is the computer', 'Este dispositivo es la computadora'],
  'Para usar em tela cheia no iPhone: toque em Compartilhar, depois em Adicionar à Tela de Início, e abra pelo ícone.': ['To use full screen on iPhone: tap Share, then Add to Home Screen, and open it from the icon.', 'Para usar pantalla completa en iPhone: toca Compartir, luego Agregar a pantalla de inicio, y ábrela desde el ícono.'],
  'Entendi': ['Got it', 'Entendido'],
  'Editar pad': ['Edit pad', 'Editar pad'],
  'Editar {0}': ['Edit {0}', 'Editar {0}'],
  'Nome': ['Name', 'Nombre'],
  'Áudio': ['Audio', 'Audio'],
  'Cancelar': ['Cancel', 'Cancelar'],
  'Salvar': ['Save', 'Guardar'],
  'O PC não está conectado. Abra a página dele e clique em Ativar.': ['The PC isn’t connected. Open its page and click Activate.', 'La PC no está conectada. Abre su página y haz clic en Activar.'],
  'Leia o QR code da página do PC para conectar.': ['Scan the QR code on the PC page to connect.', 'Escanea el código QR de la página de la PC para conectar.'],
  'O PC desconectou. Tente de novo em instantes.': ['The PC disconnected. Try again in a moment.', 'La PC se desconectó. Inténtalo de nuevo en un momento.'],
  'PC pronto para tocar': ['PC ready to play', 'PC lista para reproducir'],
  'Conectando ao serviço…': ['Connecting to the service…', 'Conectando al servicio…'],
  'Não consegui falar com o serviço de conexão. Confira a internet deste aparelho.': ['Couldn’t reach the connection service. Check this device’s internet.', 'No se pudo contactar el servicio de conexión. Revisa el internet de este dispositivo.'],
  'PC não encontrado. Tentando de novo…': ['PC not found. Trying again…', 'PC no encontrada. Intentando de nuevo…'],
  'Abra a página do PC e clique em Ativar. Se ela já está ativa, leia o QR code de novo.': ['Open the PC page and click Activate. If it’s already active, scan the QR code again.', 'Abre la página de la PC y haz clic en Activar. Si ya está activa, escanea el código QR de nuevo.'],
  'Procurando o PC…': ['Looking for the PC…', 'Buscando la PC…'],
  'Não conectado': ['Not connected', 'Sin conexión'],
  // Respostas do PC a uma edição; o celular traduz ao mostrar
  'Pad não existe': ['This pad doesn’t exist', 'Este pad no existe'],
  'O nome precisa ter de 1 a 40 caracteres': ['The name must have 1 to 40 characters', 'El nombre debe tener de 1 a 40 caracteres'],
  'Áudio não encontrado': ['Audio not found', 'Audio no encontrado'],
  // Página do PC
  'Launchpad: saída de som': ['Launchpad: sound output', 'Launchpad: salida de sonido'],
  'Saída de som': ['Sound output', 'Salida de sonido'],
  'Abra esta página no PC que vai tocar os sons.': ['Open this page on the PC that will play the sounds.', 'Abre esta página en la PC que va a reproducir los sonidos.'],
  'Antes de ativar: instale o cabo virtual (só na primeira vez)': ['Before activating: install the virtual cable (first time only)', 'Antes de activar: instala el cable virtual (solo la primera vez)'],
  'Baixe o VB-CABLE para Windows em <a href="https://vb-audio.com/Cable/" target="_blank" rel="noopener">vb-audio.com/Cable</a>. É gratuito.': ['Download VB-CABLE for Windows from <a href="https://vb-audio.com/Cable/" target="_blank" rel="noopener">vb-audio.com/Cable</a>. It’s free.', 'Descarga VB-CABLE para Windows en <a href="https://vb-audio.com/Cable/" target="_blank" rel="noopener">vb-audio.com/Cable</a>. Es gratis.'],
  'Clique com o botão direito no arquivo ZIP e escolha <b>Extrair tudo</b>. Não instale de dentro do ZIP.': ['Right-click the ZIP file and choose <b>Extract All</b>. Don’t install from inside the ZIP.', 'Haz clic derecho en el archivo ZIP y elige <b>Extraer todo</b>. No lo instales desde dentro del ZIP.'],
  'Na pasta extraída, clique com o botão direito em <b>VBCABLE_Setup_x64</b> e escolha <b>Executar como administrador</b>.': ['In the extracted folder, right-click <b>VBCABLE_Setup_x64</b> and choose <b>Run as administrator</b>.', 'En la carpeta extraída, haz clic derecho en <b>VBCABLE_Setup_x64</b> y elige <b>Ejecutar como administrador</b>.'],
  'Clique em <b>Install Driver</b> e aguarde a confirmação.': ['Click <b>Install Driver</b> and wait for the confirmation.', 'Haz clic en <b>Install Driver</b> y espera la confirmación.'],
  'Reinicie o PC e volte a esta página.': ['Restart the PC and come back to this page.', 'Reinicia la PC y vuelve a esta página.'],
  'No Discord ou no jogo, escolha <b>CABLE Output</b> como microfone.': ['In Discord or your game, choose <b>CABLE Output</b> as the microphone.', 'En Discord o en el juego, elige <b>CABLE Output</b> como micrófono.'],
  'Se o som do PC sumir depois da instalação, clique no alto-falante perto do relógio e escolha seu fone ou caixa de som de novo.': ['If the PC goes silent after installing, click the speaker icon near the clock and choose your headphones or speakers again.', 'Si la PC se queda sin sonido después de instalarlo, haz clic en el altavoz junto al reloj y elige de nuevo tus audífonos o parlantes.'],
  'Ativar': ['Activate', 'Activar'],
  'Ver como instalar': ['See how to install', 'Ver cómo instalarlo'],
  'Verificar de novo': ['Check again', 'Verificar de nuevo'],
  'Conectar o celular': ['Connect your phone', 'Conectar el celular'],
  'Aponte a câmera para o código. Quem tiver este link consegue tocar sons no seu PC.': ['Point the camera at the code. Anyone with this link can play sounds on your PC.', 'Apunta la cámara al código. Quien tenga este enlace puede reproducir sonidos en tu PC.'],
  'Copiar link': ['Copy link', 'Copiar enlace'],
  'Link copiado': ['Link copied', 'Enlace copiado'],
  'Copie o link:': ['Copy the link:', 'Copia el enlace:'],
  'Trocar link': ['Change link', 'Cambiar enlace'],
  'Trocar o link desconecta todos os aparelhos. Eles vão precisar ler o novo código. Trocar?': ['Changing the link disconnects all devices. They will need to scan the new code. Change it?', 'Cambiar el enlace desconecta todos los dispositivos. Tendrán que escanear el nuevo código. ¿Cambiarlo?'],
  'Som': ['Sound', 'Sonido'],
  'Enviar os sons para': ['Send the sounds to', 'Enviar los sonidos a'],
  'Para sair como microfone, escolha CABLE Input.': ['To use them as a microphone, choose CABLE Input.', 'Para que salgan como micrófono, elige CABLE Input.'],
  'Ouvir também em': ['Also listen on', 'Escuchar también en'],
  'Seu fone, para você escutar o que tocou.': ['Your headphones, so you can hear what was played.', 'Tus audífonos, para que escuches lo que sonó.'],
  'Misturar minha voz': ['Mix in my voice', 'Mezclar mi voz'],
  'Seu microfone real, para falar junto com os sons. Só funciona com o cabo virtual. Use fone, para o microfone não captar os sons.': ['Your real microphone, to talk along with the sounds. Only works with the virtual cable. Use headphones so the microphone doesn’t pick up the sounds.', 'Tu micrófono real, para hablar junto con los sonidos. Solo funciona con el cable virtual. Usa audífonos para que el micrófono no capte los sonidos.'],
  'Volume dos sons': ['Sound volume', 'Volumen de los sonidos'],
  'Não consegui carregar o áudio de "{0}".': ['Couldn’t load the audio for "{0}".', 'No se pudo cargar el audio de "{0}".'],
  'Não consegui usar esse dispositivo ({0}).': ['Couldn’t use that device ({0}).', 'No se pudo usar ese dispositivo ({0}).'],
  'Dispositivo sem nome': ['Unnamed device', 'Dispositivo sin nombre'],
  'Saída padrão do Windows': ['Windows default output', 'Salida predeterminada de Windows'],
  'Não ouvir': ['Don’t listen', 'No escuchar'],
  'Não misturar': ['Don’t mix', 'No mezclar'],
  'Cabo virtual não encontrado': ['Virtual cable not found', 'Cable virtual no encontrado'],
  'Não consegui verificar o cabo virtual': ['Couldn’t check for the virtual cable', 'No se pudo verificar el cable virtual'],
  'Os sons vão sair na caixa de som ou no fone, e não no microfone. Instale o VB-CABLE e reinicie o PC.': ['The sounds will play on your speakers or headphones, not through the microphone. Install VB-CABLE and restart the PC.', 'Los sonidos saldrán por los parlantes o audífonos, no por el micrófono. Instala VB-CABLE y reinicia la PC.'],
  'Falta a permissão do microfone. Libere no ícone ao lado do endereço da página e recarregue.': ['Microphone permission is missing. Allow it from the icon next to the page address and reload.', 'Falta el permiso del micrófono. Actívalo en el ícono junto a la dirección de la página y recarga.'],
  'Conectando ao serviço… Confira a internet se demorar.': ['Connecting to the service… Check your internet if it takes long.', 'Conectando al servicio… Revisa tu internet si tarda.'],
  'Ativo, com 1 aparelho conectado. Deixe esta página aberta.': ['Active, with 1 device connected. Keep this page open.', 'Activo, con 1 dispositivo conectado. Deja esta página abierta.'],
  'Ativo, com {0} aparelhos conectados. Deixe esta página aberta.': ['Active, with {0} devices connected. Keep this page open.', 'Activo, con {0} dispositivos conectados. Deja esta página abierta.'],
  'Ativo. Nenhum aparelho conectado ainda.': ['Active. No devices connected yet.', 'Activo. Aún no hay dispositivos conectados.'],
  'Esta página precisa ser aberta por https.': ['This page must be opened over https.', 'Esta página debe abrirse por https.'],
  'Este navegador não deixa escolher a saída de som. No PC, use Chrome ou Edge atualizado.': ['This browser can’t choose the sound output. On the PC, use an up-to-date Chrome or Edge.', 'Este navegador no permite elegir la salida de sonido. En la PC, usa Chrome o Edge actualizado.'],
  'Esta página já está ativa em outra aba, e com duas o som sairia dobrado. Feche a outra e clique em Ativar.': ['This page is already active in another tab, and with two the sound would play twice. Close the other one and click Activate.', 'Esta página ya está activa en otra pestaña, y con dos el sonido saldría doble. Cierra la otra y haz clic en Activar.'],
  'Não consegui carregar os pads. Confira a internet e clique em Ativar de novo.': ['Couldn’t load the pads. Check your internet and click Activate again.', 'No se pudieron cargar los pads. Revisa tu internet y haz clic en Activar de nuevo.'],
  // Cookies e privacidade (o texto da política fica em privacidade.html)
  'Cookies': ['Cookies', 'Cookies'],
  'Com o seu aceite, usamos cookies do Google para contar visitas e mostrar anúncios. Se recusar, o site funciona do mesmo jeito.': ['If you accept, we use Google cookies to count visits and show ads. If you decline, the site works just the same.', 'Si aceptas, usamos cookies de Google para contar visitas y mostrar anuncios. Si las rechazas, el sitio funciona igual.'],
  'Aceitar': ['Accept', 'Aceptar'],
  'Recusar': ['Decline', 'Rechazar'],
  'Política de privacidade': ['Privacy policy', 'Política de privacidad'],
  'Launchpad: política de privacidade': ['Launchpad: privacy policy', 'Launchpad: política de privacidad'],
  'Como funciona': ['How it works', 'Cómo funciona'],
  'Launchpad: como funciona': ['Launchpad: how it works', 'Launchpad: cómo funciona'],
  'Privacidade': ['Privacy', 'Privacidad'],
  'Sua escolha atual: cookies aceitos.': ['Your current choice: cookies accepted.', 'Tu elección actual: cookies aceptadas.'],
  'Sua escolha atual: cookies recusados.': ['Your current choice: cookies declined.', 'Tu elección actual: cookies rechazadas.'],
  'Você ainda não escolheu.': ['You haven’t chosen yet.', 'Aún no has elegido.'],
  'Escolha salva. Recarregue as outras abas do site para ela valer nelas.': ['Choice saved. Reload any other tabs of this site to apply it there.', 'Elección guardada. Recarga las demás pestañas del sitio para aplicarla en ellas.'],
  'Abrir o Launchpad': ['Open Launchpad', 'Abrir Launchpad'],
  'Idioma': ['Language', 'Idioma'],
  'Trocar o idioma recarrega a página, e você vai precisar clicar em Ativar de novo. Trocar?': ['Changing the language reloads the page, and you will need to click Activate again. Change it?', 'Cambiar el idioma recarga la página, y tendrás que hacer clic en Activar de nuevo. ¿Cambiarlo?'],
  'Versão': ['Version', 'Versión'],
};

const LANG_CHOICE = 'launchpad.lang';
const LANG = (function () {
  try {
    const saved = localStorage.getItem(LANG_CHOICE);
    if (saved === 'pt' || saved === 'en' || saved === 'es') return saved;
  } catch (e) { /* sem armazenamento: usa o do navegador */ }
  const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
  for (let i = 0; i < list.length; i++) {
    const l = String(list[i]).slice(0, 2).toLowerCase();
    if (l === 'pt' || l === 'en' || l === 'es') return l;
  }
  return 'en';
})();

function t(text, value) {
  const found = LANG !== 'pt' && Object.prototype.hasOwnProperty.call(TEXTS, text) && TEXTS[text];
  const out = found ? found[LANG === 'en' ? 0 : 1] : text;
  return out.replace('{0}', () => value);
}

// Botões de idioma dentro de #lang. Trocar recarrega a página; canChangeLanguage, se a
// página definir, pode impedir.
function showLanguages() {
  const box = document.getElementById('lang');
  if (!box) return;
  [['pt', 'Português'], ['en', 'English'], ['es', 'Español']].forEach((l) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.lang = l[0];
    b.textContent = l[0].toUpperCase();
    b.title = l[1];
    b.setAttribute('aria-label', l[1]);
    b.setAttribute('aria-pressed', String(l[0] === LANG));
    b.onclick = () => {
      if (l[0] === LANG || (window.canChangeLanguage && !window.canChangeLanguage())) return;
      try { localStorage.setItem(LANG_CHOICE, l[0]); } catch (e) { return; }
      location.reload();
    };
    box.appendChild(b);
  });
}

// Traduz o que já está escrito no HTML: data-t no conteúdo, data-t-label no aria-label.
function translatePage() {
  showLanguages();
  if (LANG === 'pt') return;
  document.documentElement.lang = LANG;
  document.title = t(document.title);
  document.querySelectorAll('[data-t]').forEach((el) => { el.innerHTML = t(el.innerHTML.trim()); });
  document.querySelectorAll('[data-t-label]').forEach((el) => { el.setAttribute('aria-label', t(el.getAttribute('aria-label'))); });
  const foot = document.querySelector('footer').firstChild; // só o texto: o link vem depois
  foot.nodeValue = foot.nodeValue.replace('Versão', t('Versão'));
  // 05/12 seria lido como 12 de maio em inglês; ano-mês-dia não deixa dúvida.
  if (LANG === 'en') foot.nodeValue = foot.nodeValue.replace(/(\d\d)\/(\d\d)\/(\d{4})/, '$3-$2-$1');
}
