# Launchpad (versão GitHub Pages)

Aperte um botão no celular e o som sai pelo microfone do PC. Esta versão roda direto do site, sem servidor local. A versão que roda no próprio PC está na branch `master`.

- **PC:** https://travamente.com.br
- **Celular:** leia o QR code que aparece na página do PC

## Preparar (só na primeira vez)

1. No PC, instale o [VB-CABLE](https://vb-audio.com/Cable) como administrador e reinicie.
2. No Chrome ou Edge do PC, abra a página do PC, clique em **Ativar** e permita o microfone.
3. Confira as opções. Elas ficam salvas neste navegador:
   - **Enviar os sons para:** CABLE Input
   - **Ouvir também em:** seu fone
   - **Misturar minha voz:** seu microfone real (já vem ligado)
4. No celular, leia o QR code e salve o link nos favoritos ou na tela de início.
5. No Discord ou no jogo, escolha **CABLE Output** como microfone.

## Usar

1. No PC, abra a página e clique em **Ativar**. Deixe a aba aberta.
2. No celular, abra o link salvo e aperte os pads.

Um toque toca, outro no mesmo pad para, e outro pad troca o som.

## Bom saber

- Quem tiver o link do QR code consegue tocar sons no seu PC. O botão **Trocar link** invalida o anterior.
- Nomes e áudios editados pelo lápis ficam salvos no navegador do PC. Limpar os dados do site apaga as edições e troca o link.
- Precisa de internet nos dois aparelhos, mas eles não precisam estar no mesmo Wi-Fi.
- Os toques passam por servidores MQTT públicos e gratuitos (EMQX e HiveMQ), ao mesmo tempo, para um cobrir a falha do outro. Eles são de terceiros e sem garantia de estar sempre no ar.
- As mensagens vão criptografadas com uma chave que só existe no link do QR code. Os servidores não conseguem ler nem criar toques.
- Há um pequeno atraso entre o toque e o som, perto de 0,2 segundo.
- A tela do celular fica acesa enquanto a página dos pads está aberta. Precisa de iOS 16.4 ou mais novo, ou Chrome no Android.
- **Tela cheia:** no Android, entra no primeiro toque. No iPhone, use Compartilhar > Adicionar à Tela de Início e abra pelo ícone. Se trocar o link no PC, apague o ícone e crie outro.
- As páginas usam o Google Analytics para contar visitas e, na do PC, o Google AdSense para anúncios. Os dois só carregam depois que a pessoa clica em **Aceitar** no aviso de cookies (`lib/consent.js`). O código do link do QR não é enviado nas medições.
- O passo a passo para visitantes está em `como-funciona.html`, nos três idiomas. Se mudar o nome de um botão ou opção, mude lá também.
- A política de privacidade está em `privacidade.html`, nos três idiomas. Se o site passar a usar outro serviço ou guardar outro dado, atualize-a.
- No computador, o endereço principal do site abre direto a página do PC. No celular, sem o link do QR code, ele pede para abrir a página no computador primeiro.
- As páginas aparecem em português, inglês ou espanhol, conforme o idioma do navegador. Nos outros idiomas, em inglês. Os botões **PT**, **EN** e **ES** trocam o idioma, e a escolha fica salva. Em inglês, os pads e os áudios também são outros.

## Idiomas

As traduções ficam em `lib/i18n.js`, e a chave é o texto em português. Ao mudar um texto nas páginas, mude a chave também; sem tradução, ele aparece em português.

## Versão

O rodapé das páginas mostra a versão em uso, o que ajuda a perceber se o navegador guardou uma antiga. A cada publicação, atualize o número e a data no `<footer>` de `index.html`, `player.html`, `privacidade.html` e `como-funciona.html`.

## Adicionar sons

1. Coloque o arquivo na pasta `audios`.
2. Acrescente o nome dele em `audios.json`.
3. Faça commit e push nesta branch, recarregue a página do PC e escolha o som pelo lápis do pad.

Os nomes, cores e áudios iniciais dos 9 pads estão em `pads.json`.

Quando o site está em inglês, ele usa a pasta `audios/english`, a lista `audios.en.json` e os pads de `pads.en.json`, que aceita de 1 a 9 pads. Em português e espanhol, usa os outros. A escolha está em `lib/sounds.js`, e vale o idioma da tela dos pads. Ao mudar esse arquivo, mude também o `?v=` dele em `index.html` e `player.html`.
