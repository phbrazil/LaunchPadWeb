# Launchpad

Aperte um botão no navegador do celular (ou de outro PC na mesma rede) e o som sai pelo microfone do PC.

## Subir o app

Dê dois cliques em `iniciar.bat`. Ele sobe o app e abre a página `/player` no navegador. Para desligar, feche a janela preta.

Ou, pelo PowerShell, na pasta do projeto:

```powershell
node server.js
```

Deixe a janela aberta. Para parar, aperte `Ctrl+C`.

O terminal mostra os dois endereços que você vai usar:

- **No PC:** `http://localhost:3000/player`
- **No celular:** `http://IP-DO-PC:3000` (por exemplo, `http://192.168.1.122:3000`)

## Instalar (só na primeira vez)

1. Instale o [Node.js](https://nodejs.org), versão 14 ou mais nova. Não precisa de `npm install`.
2. Instale o [VB-CABLE](https://vb-audio.com/Cable) como administrador e reinicie o PC.
3. Coloque os áudios na pasta `audios` do projeto (mp3, wav, ogg, m4a ou flac).

## Usar (toda vez)

1. Suba o app com o comando acima.
2. No PC, abra `http://localhost:3000/player` no Chrome ou Edge, clique em **Ativar** e permita o microfone.
3. Confira as opções da página:
   - **Enviar os sons para:** CABLE Input
   - **Ouvir também em:** seu fone
   - **Misturar minha voz:** seu microfone real, se quiser falar junto com os sons
4. No Discord ou no jogo, escolha **CABLE Output** como microfone.
5. No celular, abra o endereço da rede e aperte os pads.

Deixe a aba do `/player` aberta: é ela que toca os sons. Ao recarregar, clique em **Ativar** de novo e confira as opções, porque elas voltam ao padrão.

## Pads

- Um toque toca o som. Outro toque no mesmo pad para.
- Tocar outro pad para o som anterior.
- **Parar tudo** interrompe o som.
- O lápis muda o nome do pad e o áudio.
- No teclado, `1` a `9` acionam os pads e `Esc` para tudo.

## Problemas comuns

| Problema | O que fazer |
| --- | --- |
| Erro `EADDRINUSE` ao subir | O app já está rodando. Use o que está aberto ou feche a outra janela. |
| O celular não abre a página | Confira se está na mesma rede e se o firewall do Windows libera o Node em redes privadas. O IP do PC também pode ter mudado: veja o endereço no terminal. |
| "Nenhum PC tocando" | Abra o `/player` no PC e clique em **Ativar**. |
| O som sai na caixa, não no microfone | No `/player`, escolha **CABLE Input**. No Discord ou jogo, escolha **CABLE Output**. |
| O Discord corta os sons | Desligue a supressão de ruído nas configurações de voz. |
| Os dispositivos não aparecem no `/player` | Permita o microfone no cadeado da barra de endereço e recarregue. |

## Configuração

Para usar outra pasta de áudios ou outra porta, defina antes de subir:

```powershell
$env:AUDIO_DIR = "D:\Sons"; $env:PORT = "4000"; node server.js
```

## Arquivos

| Arquivo | Função |
| --- | --- |
| `iniciar.bat` | Sobe o app com dois cliques |
| `server.js` | Servidor e comunicação entre os aparelhos |
| `storage.js` | Onde ficam os pads e os áudios |
| `audios/` | Os arquivos de áudio |
| `pads.json` | Nome, cor e áudio de cada pad |
| `public/index.html` | Tela com os 9 pads |
| `public/player.html` | Página do PC que toca os sons |

## Antes de colocar na internet

- **Banco com base64:** troque as funções de `storage.js`. As telas não mudam.
- **HTTPS:** o `/player` precisa dele fora do `localhost`.
- **Login:** ainda não existe. Sem ele, qualquer pessoa com o link toca e edita os pads.
