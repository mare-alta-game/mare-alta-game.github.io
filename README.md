# MARÉ ALTA — site do projeto (apoio opcional)

Site estático do MARÉ ALTA (Imbituba/SC), sem dependências externas e sem build.
Tudo o que é editável está em **`js/config.js`**.

Publicado (GitHub Pages): https://mare-alta-game.github.io/ — o conteúdo desta
pasta é a raiz do repositório `mare-alta-game/mare-alta-game.github.io`
(branch `main`, organização `mare-alta-game`).

A ideia da página é **demo primeiro**: quem chega joga a demo grátis no
navegador antes de qualquer coisa, e só depois vê, sem pressão, as formas
opcionais de apoiar (Pix, PayPal em dólar, Catarse, Apoia.se, itch.io e divulgação).

O site é **bilíngue**: `index.html` em português (`pt-BR`) e `en/index.html` em
inglês (`en`), com `hreflang` apontando um para o outro. O idioma é detectado
pelo `<html lang>`; os textos de interface ficam em `js/app.js` (`STR.pt` e
`STR.en`) e os dados da campanha em `js/config.js` (bloco `en`).

O tom é de convite, não de campanha agressiva: o apoio é apresentado como
opcional e sem prazo, a meta é uma **referência de planejamento** (não uma
meta tudo-ou-nada), não há contagem regressiva, selo de “mais popular” nem
promessas de urgência. Os textos e o formulário de novidades seguem essa linha —
mantenha assim ao editar.

## Rodar localmente

```powershell
cd site
python -m http.server 8765
# abra http://127.0.0.1:8765
```

Não abra só por `file://` se quiser testar o botão “Copiar”: a área de
transferência do navegador exige `localhost` ou HTTPS (o site tem fallback,
mas o teste fica menos fiel).

## O que editar em `js/config.js`

| Campo | Para quê |
| --- | --- |
| `meta`, `arrecadado`, `apoiadores`, `atualizadoEm` | Meta de referência e dados do apoio: `arrecadado` define o percentual e o status; o cartão do hero mostra o número de **apoiadores** (`apoiadores`), não o valor arrecadado (hero e transparência) |
| `autor.nome`, `autor.local`, `autor.bio` | Seção “Quem está por trás” (vazio vira “Projeto independente”) |
| `en` | Traduções da campanha para o inglês (`atualizadoEm`, `autor.bio`, `tiers`, `custos`, `metas`); o restante do texto em inglês está em `en/index.html` |
| `pix.chave`, `pix.nome`, `pix.cidade` | Geram o Pix Copia e Cola (BR Code EMV) e o QR Code na hora |
| `pix.descricao`, `pix.txid` | Texto e identificador da cobrança (opcional) |
| `links.*` | URLs de Catarse, Apoia.se, itch.io, demo, X, Discord, e-mail e WhatsApp |
| `novidades.endpoint` | URL de formulário (POST JSON) para o formulário de novidades; vazio usa `links.email` |
| `tiers` | Níveis de agradecimento (valor, nome, itens, prazo; `destaque` é opcional) |
| `custos` | Barras do orçamento na seção Transparência |
| `metas` | Prioridades por faixa de apoio (referência, não promessa) |
| `apoiadoresLista` | Nomes exibidos no mural de apoiadores |

Regras de preenchimento:

- **Pix**: enquanto `pix.chave` ou `pix.nome` estiverem vazios, os botões de
  Pix ficam desativados com o aviso “Pix em breve”. Ao preencher os dois, o
  site volta a gerar o QR Code e o Copia e Cola automaticamente.
- **PayPal (USD)**: o cartão “PayPal (USD)” abre um diálogo com o QR Code
  estático em `assets/paypal-qr.png` (o print original tinha o nome do titular
  no topo; o arquivo do site já está recortado, só com o QR). Para trocar o QR,
  substitua esse PNG mantendo o mesmo nome.
- **Links externos**: qualquer link vazio (`""`) aparece como “Em breve” e não
  navega; ao colar a URL completa (`https://...`), o botão passa a apontar para
  ela sozinho, já com `utm_source=marealta-site` e `utm_campaign=mare_alta`.
  O mesmo vale para `email` e `whatsapp` (só números, com DDI+DDD).
- **Demo**: `links.demo` já aponta para `"demo/index.html"`, uma página com
  barra “Voltar ao site”, botão “Abrir em nova aba”, aviso de carregamento e o
  build `demo/jogo.html` em tela cheia. Na versão em inglês o link recebe
  `?lang=en` e a barra/aviso aparecem em inglês. Para atualizar a demo,
  substitua `site/demo/jogo.html` pelo novo build (ou troque `links.demo` pela
  URL do itch.io). Os botões “Jogar demo agora” (hero, faixa da demo e galeria)
  abrem na mesma aba com uma transição animada (íris a partir do clique) até
  `demo/index.html`; no modo sem animações (`html.fx-off`), vão direto. Cliques com
  Ctrl/Cmd/Shift/Alt ou botão do meio continuam abrindo em nova aba, e links
  externos (itch.io) abrem em outra aba.
- **Novidades**: com `novidades.endpoint` preenchido (ex.: Formspree,
  Buttondown ou um endpoint próprio que aceite `POST` JSON com `email`), o
  formulário envia o e-mail e mostra confirmação. Se ficar vazio e houver
  `links.email`, abre o aplicativo de e-mail com assunto e corpo prontos. Sem
  nenhum dos dois, explica que o cadastro entra no ar em breve.
- **Datas/valores**: a meta de R$ 12.000 é uma referência de planejamento, e
  os orçamentos e prazos das recompensas são uma proposta inicial; ajuste os
  números e mantenha a soma de `custos[].pct` em 100% e `custos[].valor`
  igual a `meta`.

Depois de publicar, troque `og:image` em `index.html` e `en/index.html` por
uma URL absoluta (`https://seudominio/assets/og.jpg`) para o cartão de
compartilhamento aparecer em WhatsApp, X e redes afins.

## Publicar (escolha um)

- **GitHub Pages**: suba o repositório e ative Pages em *Settings → Pages*,
  usando a pasta `/site` (ou publique só o conteúdo de `site/`).
- **Netlify**: arraste a pasta `site/` em *Deploys* ou configure
  *Publish directory* = `site`, sem comando de build.
- **Cloudflare Pages**: *Build command* vazio e *Output directory* = `site`.
  **Atenção:** o arquivo `demo/jogo.html` tem ~26,2 MiB e passa do limite de
  25 MiB por arquivo do Cloudflare Pages. Para usar Cloudflare, divida/comprima
  o build da demo ou aponte `links.demo` para o itch.io.
- **Qualquer hospedagem estática**: copie `site/` inteira.

Todos os caminhos são relativos, então funciona em subpasta
(`usuario.github.io/repositorio/`).

## Estrutura

```
site/
  index.html          página em português (conteúdo e seções)
  en/index.html       versão em inglês (mesmos ids, CSS e scripts via ../)
  styles.css          visual (paleta do jogo, mobile-first)
  js/config.js        ← ÚNICO arquivo que você precisa editar
  js/app.js           progresso, recompensas, Pix, links, FAQ, galeria, efeitos, novidades (pt/en)
  js/pix.js           gerador do BR Code Pix (EMV + CRC16)
  vendor/qrcode.js    qrcode-generator 1.4.4 (MIT, ver qrcode.LICENSE.txt)
  assets/             capturas reais do build, QR do PayPal, OG image e favicon
  favicon.ico         fallback para o build da demo abrir sem 404 no console
  demo/index.html     moldura da demo (barra, aviso de carregamento + iframe)
  demo/jogo.html      build jogável do MARÉ ALTA (arquivo único)
```

A galeria tem seis capturas reais (praia, centro, estrada da praia, celular,
Mod Menu e helicóptero em Praia do Rosa); cada botão aponta para o `.webp`
ampliado e o `<picture>` serve `.webp` com fallback `.jpg`. A imagem da praia
(`beach.webp`/`beach.jpg`, 1920x1263, ~169 KB/~280 KB) é a arte melhorada da
cena do hero, feita a partir da captura do jogo (sem o ícone de HUD original).

## Efeitos e animações

Tudo é feito em CSS e JavaScript próprios (sem bibliotecas). Os efeitos ficam
ligados por padrão, inclusive quando o sistema está com “efeitos de animação”
desligado (o que faz o navegador reportar `prefers-reduced-motion: reduce`).
Para quem preferir o site sem movimento, aparece no canto inferior esquerdo o
botão “Desligar animações” / “Ativar animações”: ele aplica `html.fx-off`, salva
a escolha em `localStorage` (ou em `?fx=off` quando o `localStorage` não está
disponível) e recarrega a página. Com `html.fx-off`, animações, paralaxe,
inclinação, ímã, contadores e a transição da demo vão direto ao estado final.

- Barra fina de progresso de leitura no topo e botão “Voltar ao topo” com anel
  de progresso.
- Hero com a cena do jogo entrando em quadro, gaivotas, partículas subindo,
  brilho suave, luz que segue o ponteiro, paralaxe leve da foto e entrada
  escalonada dos textos.
- Botões com brilho ao passar o mouse, efeito ímã e ripple ao tocar/clicar.
- Cartões (recursos, apoio, recompensas, andamento, orçamento, autor e cartão
  de progresso) com inclinação 3D e brilho que acompanham o ponteiro.
- Números de apoiadores/percentual com contagem crescente, barras de progresso
  e orçamento preenchendo ao aparecer.
- Galeria com zoom no hover, lightbox com abertura/fechamento animados e troca
  de imagem; FAQ com abertura suave; diálogos com entrada animada; link ativo
  no menu conforme a rolagem.

Os efeitos de ponteiro (luz, ímã e inclinação) só são ligados em aparelhos com
`(hover: hover) and (pointer: fine)`; no toque, o site fica só com as animações
leves de rolagem/entrada.

`index.html` e `en/index.html` carregam `styles.css` e os scripts com
`?v=20261223b` e a imagem da praia (`beach.webp`/`beach.jpg`) com `?v=20261223a`
para furar o cache do navegador. Ao editar CSS, JS ou trocar uma imagem mantendo
o nome, suba o `?v=` correspondente nos dois arquivos (PT e EN). O `app.js`
aceita `?v=` no caminho do `data-lightbox` da galeria (a checagem de segurança
permite só arquivos de `assets/` com query simples).

## Privacidade e limites

- O site não tem rastreadores, analytics, cookies nem chamadas a servidores
  externos — exceto o envio do formulário de novidades **se** você configurar
  `novidades.endpoint`. Fontes são do sistema.
- As páginas (`index.html`, `en/index.html` e `demo/index.html`) trazem uma
  `Content-Security-Policy` em `<meta>` que bloqueia scripts/imagens/frames
  externos; só o `connect-src` libera `https:` para o endpoint opcional de
  novidades. Links externos de divulgação abrem com
  `rel="noopener noreferrer"`.
- Para medir campanha sem cookies, use os UTMs já presentes nos links
  (source `marealta-site`, medium `demo`/`apoio`/`share`) apenas nos
  relatórios da Catarse/Apoia.se/itch.io — o site em si não carrega script de
  analytics.
- O Pix é gerado no próprio navegador de quem visita; nenhuma chave é enviada
  para terceiros.
- O progresso (`arrecadado`, `apoiadores`, `apoiadoresLista`) é manual: atualize
  o `config.js` conforme confirmar os apoios (Pix, PayPal, Catarse, Apoia.se).
- As demais capturas em `assets/` são do build v11 (`_src_v11`) e podem ser
  trocadas mantendo os mesmos nomes: `cidade`, `moto`, `celular`, `modmenu` e
  `helicoptero` em `.webp`/`.jpg`. `beach` já usa a arte melhorada do hero
  (1920x1263). A imagem do hero fica em `beach.webp`/`beach.jpg`; em telas até
  860px o enquadramento vai para a direita da cena (praia e palmeira).
- O QR Code usa `qrcode-generator`, licença MIT (Kazuhiko Arase).
- A demo em `demo/jogo.html` sai do build do MARÉ ALTA preservado em `_src_v12/`
  (`python pack.py <saida>`), otimizado para abrir rápido: a tela de título não
  espera mais a síntese da trilha (que roda em segundo plano) e o carregamento
  caiu de ~40 s para ~10 s em desktop. O build anterior (v11, de
  `_src_v11/test_imbituba.html`) continua no repositório como referência. A demo
  não faz requisições de rede e roda offline. `demo/index.html` só cria o iframe
  do jogo depois do clique (ou direto com `?auto=1`) e referencia
  `jogo.html?v=20261221d` para furar o cache do navegador ao trocar o build.
