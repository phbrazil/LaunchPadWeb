# Launchpad (versão GitHub Pages)

Aperte um botão no celular e o som sai pelo microfone do PC. Esta versão roda direto do site, sem servidor local. A versão que roda no próprio PC está na branch `master`.

- **PC:** https://phbrazil.github.io/LaunchPadWeb/player.html
- **Celular:** leia o QR code que aparece na página do PC

## Preparar (só na primeira vez)

1. No PC, instale o [VB-CABLE](https://vb-audio.com/Cable) como administrador e reinicie.
2. No Chrome ou Edge do PC, abra a página do PC, clique em **Ativar** e permita o microfone.
3. Confira as opções. Elas ficam salvas neste navegador:
   - **Enviar os sons para:** CABLE Input
   - **Ouvir também em:** seu fone
   - **Misturar minha voz:** seu microfone real
4. No celular, leia o QR code e salve o link nos favoritos ou na tela de início.
5. No Discord ou no jogo, escolha **CABLE Output** como microfone.

## Usar

1. No PC, abra a página e clique em **Ativar**. Deixe a aba aberta.
2. No celular, abra o link salvo e aperte os pads.

Um toque toca, outro no mesmo pad para, e outro pad troca o som.

## Bom saber

- Quem tiver o link do QR code consegue tocar sons no seu PC. O botão **Trocar link** invalida o anterior.
- Nomes e áudios editados pelo lápis ficam salvos no navegador do PC. Limpar os dados do site apaga as edições e troca o link.
- Precisa de internet para abrir as páginas e conectar. O encontro entre os aparelhos usa o servidor público do [PeerJS](https://peerjs.com); os toques vão direto entre eles sempre que a rede permite.
- Se o celular não conectar, confira se a página do PC está ativa e se os dois não estão em um Wi-Fi de convidados.

## Versão

O rodapé das páginas mostra a versão em uso, o que ajuda a perceber se o navegador guardou uma antiga. A cada publicação, atualize o número e a data no `<footer>` de `index.html` e `player.html`.

## Adicionar sons

1. Coloque o arquivo na pasta `audios`.
2. Acrescente o nome dele em `audios.json`.
3. Faça commit e push nesta branch, recarregue a página do PC e escolha o som pelo lápis do pad.

Os nomes, cores e áudios iniciais dos 9 pads estão em `pads.json`.
