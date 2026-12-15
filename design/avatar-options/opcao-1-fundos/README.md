# Opção 1 · duas variações de fundo

Prisma, 08/12/2026. São protótipos estáticos: `src/` e `public/` não foram alterados.

Para comparar, abra `index.html`.

**Como foi montado:** cada página parte do HTML e do CSS do build atual (`../site/`), acrescenta `../opcao-1/opcao-1.css` (a composição com a figura de pé sobre a linha e a Bricolage 600/100%) e, por último, o tema da variação (`tema-claro.css`, `tema-escuro.css` ou `tema-auto.css`). Todas as cores do site já são tokens. A única cor fixa no HTML é `theme-color`, que também foi trocada.

Contraste WCAG 2.x calculado pela fórmula de luminância relativa.

## A · Papel claro (recomendada)

| Token | Hex | Contraste |
|---|---|---|
| `--color-bg` | `#f2f4f2` | off-white frio, com um toque do verde do Jade. Não é creme: o canal azul é igual ao vermelho, sem amarelo |
| `--color-surface` | `#e9ede9` | tinta sobre ela 14,07:1 · muted 5,27:1 |
| `--color-border` | `#d5dbd7` | hairline decorativa, 1,27:1 |
| `--color-border-strong` | `#858e88` | borda do botão secundário, 3,05:1 |
| `--color-text` | `#18201c` | tinta quase preta, esverdeada, 15,05:1 |
| `--color-text-soft` | `#3c4440` | 9,08:1 |
| `--color-text-muted` | `#5a625e` | 5,68:1 |
| `--color-accent` | `#2b7a5f` | branco sobre ele 5,18:1 · contra o fundo 4,69:1 |
| `--color-accent-hover` | `#236650` | branco 6,80:1 |
| `--color-accent-text` | `#236650` | links 6,15:1. O Jade base daria 4,69:1, no limite do AA, por isso escureci um degrau (é o mesmo hover) |
| `--color-focus` | `#2b7a5f` | anel de foco 4,69:1 (≥ 3:1) |

O Jade não mudou. Só os links usam o degrau mais escuro, que já existia como hover.

**Ilustração: recorte com alfa, e não o original com papel.** Testei as duas formas.

O original com papel foi multiplicado pelo fundo, para que o papel `#fefefe` virasse `#f2f4f2`. Depois da compressão em WebP, o papel saiu `#f2f5f1` contra o fundo `#f2f4f2`. A diferença é de 1 nível, invisível na maioria das telas, mas mensurável, e um retângulo pode aparecer em monitores calibrados ou com outro perfil de cor. Mudar o fundo exigiria regerar o asset.

O recorte com alfa resolve isso:
- Casa exatamente com qualquer fundo. A franja foi "desmisturada" do branco e não deixa halo.
- O papel entre os cachos também é transparente.
- Serve aos dois temas com um asset só (`../assets/avatar-cutout-*.webp`), o que barateia o suporte a claro e escuro.

Visualmente o resultado é o mesmo: a aquarela parece pintada no próprio fundo. Sobre o claro, o contorno preto volta a funcionar (13,7:1) e a lavagem do cabelo fica bem definida (7,9:1). A pele (1,33:1) e a camisa (2,45:1) ficam próximas do fundo, mas são fechadas pelo contorno, que é exatamente como a peça foi pintada.

## B · Escuro suavizado

| Token | Hex | Contraste |
|---|---|---|
| `--color-bg` | `#242623` | carvão levemente esverdeado. A luminância passa de 0,006 (`#121214`) para 0,018 |
| `--color-surface` | `#2c2e2b` | 1,11:1 contra o fundo · muted sobre ela 5,87:1 |
| `--color-border` | `#3a3d39` | hairline, 1,38:1 |
| `--color-border-strong` | `#555a54` | borda decorativa do botão secundário, 2,16:1. O rótulo identifica o controle |
| `--color-text` | `#f1f2ef` | 13,58:1 |
| `--color-text-soft` | `#d3d6d1` | 10,40:1 |
| `--color-text-muted` | `#a6aba5` | 6,53:1 |
| `--color-accent` | `#2b7a5f` | branco 5,18:1 · contra o fundo **2,94:1** |
| `--color-accent-hover` | `#236650` | branco 6,80:1 |
| `--color-accent-text` | `#6cc4a1` | links 7,30:1 |
| `--color-focus` | `#6cc4a1` | 7,30:1 |

O botão Jade fica a 2,94:1 contra o fundo. O 1.4.11 não exige isso, porque o rótulo branco (5,18:1) identifica o controle. Se quiserem ≥ 3:1, a troca é `#2f8266`: branco 4,66:1 e contra o fundo 3,27:1.

**Ilustração:** usa o mesmo recorte. A pele (10,3:1) e a camisa (5,6:1) sustentam a figura. A lavagem do cabelo cai para 1,75:1 (era 2,1:1 no `#121214`) e o contorno some de vez (1,01:1), porque o fundo está mais próximo do marrom. Funciona, mas é a variação em que a aquarela fica menos à vontade.

## A como padrão e B em `prefers-color-scheme: dark`

Prototipado em `auto/` com `tema-auto.css`. Funciona sem JS: só CSS e `<meta name="theme-color" media=…>`.

**Custo:**
- **Dois conjuntos de tokens.** Cada cor nova passa a ter dois valores, e cada um precisa ter o contraste conferido duas vezes. Hoje são 11 tokens.
- **A ilustração precisa funcionar nos dois.** Com o recorte, é um asset só e nenhum `<picture>` por tema. O limite é estético: no escuro a figura perde o contorno externo.
- **og:image e favicon são um só.** O og fica no claro, porque é o tema padrão e o cartão aparece em feeds claros e escuros. O favicon Jade funciona nos dois.
- **Sem seletor manual de tema.** Um botão para alternar exigiria JS de cliente e quebraria a regra de zero JS. O site só segue o sistema.
- **QA em dobro:** cada tela precisa ser conferida nos dois esquemas.

## Recomendação

**A (claro) como único tema**, sem modo escuro por enquanto.
- Resolve o "pesado" pela raiz.
- A aquarela fica onde foi pintada: o contorno volta, a figura se integra sem moldura, e Jade e tinta formam um par sóbrio.
- Mantém o site com um tema só, que é mais barato de manter e de revisar.

Se o usuário fizer questão de respeitar o modo escuro do sistema, o automático (A + B) está pronto e custa pouco por causa do recorte único. Mesmo assim, eu esperaria a Fase 3 fechar, para não conferir textos novos em dois temas.

## Arquivos

- `a-claro/home.html` e `a-claro/about.html`
- `b-escuro/home.html` e `b-escuro/about.html`
- `auto/home.html` e `auto/about.html`
- `tema-claro.css`, `tema-escuro.css` e `tema-auto.css`
- `og-en.html` e `og-pt-br.html`, rascunhos do og na variação A. A figura fica de pé na borda inferior, e o texto é só nome, cargo, stack, cidade e domínio.
- `export/og-en.png` e `export/og-pt-br.png`: 1200×630, 118,5 KB cada, PNG de 256 cores. O original passava de 300 KB. A quantização foi conferida no cabelo e na aquarela, sem perda visível.
