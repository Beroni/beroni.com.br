# Fase 4: identidade visual

**Direção escolhida: A · Jade + Bricolage Grotesque** (D2 e F4-03 decididas pelo usuário em 08/12/2026). Este documento é a especificação para o Tear. Os protótipos em `design/` são estáticos e não alteram `src/`.

Protótipos da direção escolhida: `design/a-jade/home.html`, `projects.html`, `og.html` e `og-pt-br.html`. Arquivos finais de F4-02: `design/export/` (seção 7).

Histórico: `design/index.html` ainda mostra as 3 direções lado a lado. Os arquivos de B e C ficam em `design/b-ambar/` e `design/c-cobalto/` só como registro e não devem ser implementados.

## 1. O que muda e o que fica

**Fica:** o fundo e as superfícies zinc (`#121214`, `#18181b`, bordas `#27272a` e `#3f3f46`), as três cores de texto (`#f4f4f5`, `#d4d4d8`, `#a1a1aa`), Inter no corpo, skip link, foco visível, alvos de 44 px, `prefers-reduced-motion`, `forced-colors` e zero JS de cliente.

**Muda:**
- O acento roxo (`#8257e5` / `#a78bfa`, regra 1 do antiwebslop) sai e entra o Jade.
- Os títulos passam a usar Bricolage Grotesque.
- Escala tipográfica de 8 degraus (hoje os tamanhos ficam soltos em cada view).
- O botão perde a pílula e ganha raio de 6 px. Raios passam a variar por função.
- Ícones de uma família só: traço 1,75, cantos arredondados, 20 px. Some a seta em texto "→" e somem os ícones sociais preenchidos.
- Projetos viram lista editorial (nome grande à esquerda, texto à direita, separados por hairline), no lugar do grid com um card em cada seção.
- A Home ganha "Selected work" e uma linha do tempo, ambas feitas só com fatos que já estão no site.
- O cabeçalho ganha o nome como wordmark (sem ponto final).
- Sem eyebrow em nenhuma tela.

## 2. Acento: Jade

Contraste WCAG 2.x calculado pela fórmula de luminância relativa. "Fundo" é `#121214`.

| Token | Hex | Uso | Contraste |
|---|---|---|---|
| `--color-accent` | `#2b7a5f` | fundo do botão principal, skip link, favicon | branco sobre ele **5,18:1** (AA); contra o fundo **3,61:1** (≥ 3:1, componente de UI) |
| `--color-accent-hover` | `#236650` | hover do botão | branco **6,80:1** |
| `--color-on-accent` | `#ffffff` | texto sobre o acento | 5,18:1 |
| `--color-accent-text` | `#6cc4a1` | links, ação com seta, sublinhado do menu, traço e domínio no og | **8,95:1** sobre o fundo (AAA) |
| `--color-focus` | `#6cc4a1` | anel de foco | **8,95:1** |

Personalidade: técnico e calmo. É um verde frio que lê como "infraestrutura funcionando", sem o neon do verde de terminal. Para comparar, o roxo atual dá 4,73:1 com branco e 3,96:1 contra o fundo.

Por que o croma é moderado: a nota 4 pede "um acento de croma baixo" sobre preto suave. O botão precisa ser escuro o bastante para segurar texto branco (≥ 4,5:1), e a versão de texto é a mesma matiz clareada. Assim o acento aparece em poucos pontos: 1 botão, links, item ativo do menu e foco.

Regra de uso: o acento nunca entra em fundos de seção, bordas laterais, gradientes ou texto de título. Só aparece em elementos interativos, no favicon e no traço do og:image.

### Decididas contra (08/12/2026)

| Direção | Botão / texto | Motivo |
|---|---|---|
| B · Âmbar + Newsreader | `#a65f12` (branco 4,92:1) / `#e0a458` (8,57:1) | mais editorial e com mais risco de lembrar o "creme + terracota" |
| C · Cobalto + Bricolage | `#2f68b5` (branco 5,57:1) / `#86aee8` (8,23:1) | próximo demais do azul de SaaS, pouco distintivo |

## 3. Fonte de display: Bricolage Grotesque

Self-hosted via `@fontsource-variable/bricolage-grotesque`, licença OFL-1.1, com eixos `wght` (200–800), `opsz` (12–96) e `wdth` (75–100). Os protótipos usam o mesmo `.woff2` latino do pacote, copiado para `design/assets/fonts/`.

- **Nos títulos:** peso 650, `font-stretch: 92%`, tracking −0,025em e `font-optical-sizing: auto`.
- **Por quê:** é uma grotesca com tamanho ótico. No corpo grande os terminais ficam apertados e o "g" e o "a" ganham personalidade, mas a leitura continua técnica. Combina com Inter sem brigar, porque a diferença está no desenho e não só no peso.
- **Decididas contra:** Newsreader, que foi junto com a direção B. Space Grotesk e Syne são clichê de Web3. Mono nos títulos tem baixa legibilidade com acentos.

Implementação (Tear):
1. `npm i @fontsource-variable/bricolage-grotesque`.
2. Importar em `global.css` ao lado de Inter.
3. Criar `--font-display` em `theme.css`.
4. Usar display só em `h1`, `h2`, `h3`, no wordmark, nos nomes de projeto e nos anos da linha do tempo.
5. Carregar só o subset `latin` (cerca de 130 KB) e manter `font-display: swap`.

## 4. Escala tipográfica (8 degraus)

Corpo de 16 px. Os títulos são fluidos entre 390 e 1440 px. O h1 de página fica 2,5× acima do corpo no mobile e 4× no desktop.

| Token | Valor | 390 → 1440 | Uso |
|---|---|---|---|
| `--step--1` | `0.8125rem` | 13 | meta, tags, rodapé, idioma |
| `--step-0` | `1rem` | 16 | corpo |
| `--step-1` | `1.1875rem` | 19 | lead, intro do hero, wordmark |
| `--step-2` | `clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)` | 20 → 24 | h3, nomes em "Selected work" |
| `--step-3` | `clamp(1.5rem, 1.25rem + 1vw, 2rem)` | 24 → 32 | h2 |
| `--step-4` | `clamp(1.875rem, 1.4rem + 2vw, 2.75rem)` | 30 → 44 | nome do projeto na página Projetos |
| `--step-5` | `clamp(2.5rem, 1.75rem + 3.2vw, 4rem)` | 40 → 64 | h1 de página |
| `--step-6` | `clamp(3rem, 1.9rem + 4.8vw, 5.5rem)` | 48 → 88 | nome na Home |

Entrelinha: 1,6 no corpo, 1,55 no lead, 1,1 nos títulos e 1,0 no nome da Home. Títulos usam `text-wrap: balance` e parágrafos `text-wrap: pretty`. Texto corrido tem no máximo `65ch`.

## 5. Espaço, raio, largura, movimento

- **Espaço** (base 4 px): `--space-1` 4 · `-2` 8 · `-3` 12 · `-4` 16 · `-5` 24 · `-6` 32 · `-7` 48 · `-8` 64 · `-9` 96 · `-10` 128. O ritmo muda de acordo com a função de cada parte: o hero respira (96/64), "Selected work" é largo e solto, e a linha do tempo é densa (12 px entre linhas) numa coluna mais estreita.
- **Raio por função:** botão 6 px (`--radius-control`), tag e anel de foco 4 px (`--radius-tag`), imagem de projeto 8 px (`--radius-media`, quando houver print). Não há pílula nem raio em bloco de texto. Sombra nenhuma, porque nada flutua.
- **Largura:** container de `68rem` (1088 px), acima dos 960 de hoje, para a lista editorial ter duas colunas (5/12 e 7/12) com folga. Gutter `clamp(1.25rem, 5vw, 2.5rem)`.
- **Separadores:** hairline de 1 px em `#27272a`, alinhada ao conteúdo e não à borda da tela.
- **Movimento:** `transition` só em propriedades nomeadas (`color`, `background-color`, `border-color`, `transform`), por 150 ms com `cubic-bezier(0.2, 0, 0, 1)`. A seta anda 2 a 3 px no hover. Com `prefers-reduced-motion`, nada se move.

## 6. Componentes

- **Botão principal:** fundo `--color-accent`, texto branco com peso 550, altura 48 px, raio 6 px. Só existe um por tela.
- **Botão secundário (`btn--quiet`):** sem fundo, borda `#3f3f46` e texto `#f4f4f5`. A borda contra o fundo dá 1,79:1. É decorativa: o rótulo (17:1) identifica o controle, então o critério 1.4.11 não se aplica à borda.
- **Ação com seta:** link `--color-accent-text` com o ícone `arrow-up-right` (sai do site) ou `arrow-right` (navega dentro dele). O sublinhado aparece no hover, alvo de 44 px.
- **Ícones:** desenho no estilo Lucide (ISC), `viewBox 0 0 24 24`, `stroke-width 1.75`, `fill: none`, sempre `aria-hidden`. Usados: `arrow-right`, `arrow-up-right`, `git-pull-request`, `github`, `linkedin`, `mail`. Os SVGs estão em linha nos protótipos, prontos para o `SocialIcon.astro`.
- **Tags:** borda de 1 px `#3f3f46`, raio 4 px, texto `#d4d4d8` (12,7:1) a 13 px. Não são clicáveis e não têm hover.
- **Lista editorial (Projetos):** `h3` em display a 30–44 px, com o dono do repositório (`klever-io/`) acima em cinza. À direita ficam o texto (19 px), as tags ou a meta com ícone e a ação. O print entra acima do texto quando existir (D3); sem print, nenhuma caixa vazia é renderizada.

## 7. Telas

| Tela | Arquivo | O que mostra |
|---|---|---|
| Home | `a-jade/home.html`, `b-ambar/home.html`, `c-cobalto/home.html` | nome em `--step-6`, uma frase, 2 ações, "Selected work" (bazel, klever-go) e a linha do tempo 2018–2022 tirada de "My story" |
| Projetos | `*/projects.html` | lista editorial: Personal projects (bazel) e Open source contributions (klever-go, 20 PRs) |
| og:image | `a-jade/og.html` (EN), `a-jade/og-pt-br.html` (PT) | 1200×630, fundo `#121214`, nome na fonte de display a 104 px, cargo, stack e domínio em acento |

### Exportados (F4-02, `design/export/`)

| Arquivo | Dimensões | Peso | Destino |
|---|---|---|---|
| `favicon.svg` | viewBox 32×32 | 1,0 KB | `public/favicon.svg` |
| `apple-touch-icon.png` | 180×180 | 2,7 KB | `public/apple-touch-icon.png` |
| `og-en.png` | 1200×630 | 40,3 KB | `public/og.png` (ou `og-en.png`) |
| `og-pt-br.png` | 1200×630 | 40,5 KB | `public/og-pt-br.png`, para o `og:image` das páginas em `/pt-br/` |

**Favicon:** um "b" minúsculo branco, convertido em contorno a partir da Bricolage Grotesque (peso 700, `opsz` 14) para não depender de fonte. Fica num quadrado Jade `#2b7a5f` com raio 7/32, com contraste de 5,18:1. O "b" tem haste e bojo, que continuam legíveis a 16 px; o "B" maiúsculo vira um borrão nesse tamanho. Também é mais simples que o par "BM".

**apple-touch-icon:** o mesmo glifo em fundo opaco e sem cantos arredondados, porque o iOS aplica a máscara. O glifo foi reduzido a 86% para caber na área segura.

**og:image:**
- O texto é só nome e cargo, tirados do site: "Blockchain Developer at Klever" / "na Klever", de `about.glance`. A frase do hero ainda não foi aprovada e não entra.
- Na linha de baixo: a stack ("Rust · Go · C#", de "Main stack") e a cidade (Fortaleza, Brazil/Brasil), mais o domínio.
- Está alinhado à esquerda, com o nome em Bricolage a 104 px em duas linhas.
- A linha de 56×6 px no topo e o domínio são os únicos pontos de cor. Não há borda lateral, gradiente nem textura.
- Em miniatura de 600×315, o nome fica com cerca de 52 px e o cargo com 17 px, legíveis.
- A captura foi feita em Chrome headless com viewport 1200×630 e `deviceScaleFactor: 1`.

Todo o conteúdo vem de `src/i18n/en.ts` e `src/data/projects.ts`, com duas exceções marcadas no HTML:
- **TODO(content), hero:** a frase "Blockchain Developer at Klever, building smart contracts and SDKs in Rust, Go and C# from Fortaleza, Brazil." (17 palavras) é um rascunho para F3-01, montado só com fatos do site. Ela substitui a frase atual, de cerca de 30 palavras, que traz "connect blockchain infrastructure to real users". Depende de D8.
- **TODO(content), print do bazel:** sem imagem até D3.

Os títulos "Selected work", "From UNIFOR to Klever" e "Read my story" são copy nova e precisam de aprovação junto da Fase 3. A versão PT segue a mesma estrutura.

## 8. Decisão

**Escolhida: A · Jade + Bricolage Grotesque** (usuário, 08/12/2026).
- O verde se afasta do roxo e também do azul genérico.
- Passa "técnico" sem cair no neon de cripto.
- Teve a melhor folga de contraste entre as três opções.

B (Âmbar + Newsreader) e C (Cobalto + Bricolage) foram decididas contra. Os arquivos delas ficam em `design/` apenas como histórico.

## 9. Para o Tear

1. Trocar os tokens de acento em `src/styles/theme.css:25-30` pelos do Jade (seção 2) e acrescentar `--color-accent-hover` (hoje `#6d44d1` está fixo em `global.css`).
2. Adicionar `--font-display`, a escala `--step-*`, os raios por função e os espaços. Substituir `--radius` e `--radius-pill`.
3. Copiar os arquivos de `design/export/` para `public/` (seção 7). Em F2-02, o `og:image` de cada idioma aponta para o PNG do próprio idioma.
4. F4-04 a F4-06 seguem a estrutura de `projects.html` e o CSS de `design/assets/base.css` (seções "Ícones", "Projetos" e "Rodapé").
