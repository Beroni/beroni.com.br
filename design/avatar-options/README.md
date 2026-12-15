# Avatar em aquarela: duas direções

Prisma, 08/12/2026. São protótipos estáticos: `src/` e `public/` não foram alterados.

Para comparar, abra `design/avatar-options/index.html`. Cada página também abre sozinha.

**Como foi montado:** as páginas partem do HTML e do CSS do build da árvore de trabalho atual, gerado com `astro build` numa pasta temporária. O CSS foi copiado para `site/`. Cada opção acrescenta só uma folha de estilo de sobrescrita (`opcao-1/opcao-1.css`, `opcao-2/opcao-2.css`), e o que está nela é tudo o que muda no sistema. Os "Lorem ipsum" vêm de `src/i18n/en.ts`: são os placeholders atuais da Fase 3, e nenhum texto novo foi escrito.

## O problema

Hoje o retrato é um retângulo 4:5 com papel branco (`#fefefe`), a 18,7:1 contra `#121214`. É o elemento mais claro da página e chama mais atenção que o nome. O traço da aquarela é casual, e o resto do site é contido. Um retângulo branco nítido num tema escuro deixa essa diferença ainda mais evidente.

## Opção 1 · Abraçar a aquarela

### Fundo: testes (a) e (b)

As amostras estão em `assets/teste-fundo.png`, que também aparece no painel.

**(a) Recorte (escolhido)**
- O fundo é preenchido por flood fill a partir das bordas: papel = canal mínimo ≥ 238 e saturação < 14.
- O papel preso entre os cachos fechados (121 regiões acima da linha das orelhas) também é tratado como fundo. Sem isso, o cabelo ficava cheio de manchas brancas.
- Continuam opacos os brancos internos: gola em V, listras do ombro e as argolas dos brincos. Não há branco nos olhos.
- Na franja de 3 px, o alfa é suave e a cor é "desmisturada" do branco, para não deixar halo claro.

**Legibilidade sobre `#121214`**

| Região | Contraste com o fundo |
|---|---|
| pele | 12,7:1 |
| camisa | 6,9:1 |
| lavagem marrom do cabelo | 2,1:1 (mediana) |
| contorno preto | 1,24:1 |

O contorno some só na borda externa. A silhueta continua legível porque a lavagem do cabelo, a pele e a camisa formam a figura, e o traço interno (rosto, barba, cachos sobre a pele) segue intacto. A ilustração tem `alt` e não carrega informação, então o critério 1.4.11 não se aplica. Mesmo assim, conferi a 1440 e a 390 px e os cachos se leem bem.

**(b) Papel com tom próprio (descartado)**
- Papel claro, em sálvia `#cdd4ce` ou pedra `#d6d4ce`: 12,4 a 12,6:1 contra o fundo. Continua sendo o elemento mais claro da página.
- Papel médio (`#8e938f` a `#b9bbb6`): o contorno do cabelo volta (2,8 a 4,5:1), mas o resultado parece fundo de foto 3×4. A aquarela fica apagada e a camisa se confunde com o papel (1,1 a 1,4:1).
- Nenhum tom resolveu as duas coisas ao mesmo tempo.

### O que muda no sistema

Todas as mudanças estão em `opcao-1.css`.

**1. Composição: a figura fica de pé sobre a linha da seção seguinte**
- A borda irregular da camisa em aquarela passa a ser a moldura, no lugar do retângulo.
- Na Home, a coluna tem 24rem, o hero perde o `padding-bottom` e a figura encosta na hairline.
- No About, a mesma regra se repete numa figura de 11rem ao lado do nome. É o mesmo gesto nas duas páginas, sem enfeite novo.
- No mobile, a figura tem 13rem na Home, alinhada à direita depois dos botões. No About ela tem 7,5rem, ao lado do nome.

**2. Display mais aberto**

A Bricolage passa de 650 / `wdth 92%` para 600 / `100%`. As curvas abrem e conversam melhor com o traço da aquarela, sem perder o peso de título.

**3. Cinzas de texto em stone**

A luminância é a mesma e a matiz fica levemente quente. O fundo zinc e o Jade não mudam.

| Token | Antes | Depois | Contraste |
|---|---|---|---|
| `--color-text-soft` | `#d4d4d8` | `#d6d3d1` | 12,56:1 |
| `--color-text-muted` | `#a1a1aa` | `#a8a29e` | 7,42:1 |

**Fica de fora:** grão, textura de papel, blob atrás da figura e a borda branca tipo adesivo (testada e descartada por parecer figurinha). O Jade conversa com a camisa sem esforço.

### Assets

| Arquivo | Para quê | Peso |
|---|---|---|
| `avatar-cutout.png` | recorte mestre, 897×1420 RGBA | 1,35 MB (só fonte; não publicar) |
| `avatar-cutout-704.webp` / `-352.webp` / `-320.webp` | srcset 2× e 1× | 130 / 49 / 42 KB |

O Tear pode usar o PNG como fonte em `astro:assets`, que gera AVIF e WebP com alfa.

## Opção 2 · A aquarela vira detalhe

Tudo está em `opcao-2.css`. O sistema não muda: zinc, Bricolage 650/92% e os cinzas atuais.

- **Home:** o hero fica só tipográfico. O nome ocupa uma linha no desktop (sem `max-width: 12ch`).
- **About:** um retrato redondo de 96 px fica pendurado na margem esquerda, à altura de "Who I am". Abaixo de 64rem de largura, ele entra em linha com 72 px, acima do título. Tem `alt` real, de `home.avatarAlt`.
- **Rodapé:** uma assinatura de 32 px ao lado do ©, decorativa (`alt=""`).
- **Recorte redondo:** rosto e ombros sobre papel pedra `#d6d4ce`. Por ser pequeno, o tom claro não domina, e o papel ajuda o cabelo a não sumir.

Assets: `avatar-round-192.png` (69 KB), `-96.png` (21 KB) e `-64.png` (10 KB). Em produção, converter para WebP ou AVIF via `astro:assets`.

## Recomendação

**Opção 1 (recorte).**
- Resolve o problema na origem: sem o retângulo, a figura deixa de ser o elemento mais claro e passa a fazer parte da composição.
- O gesto de apoiar a figura na hairline usa um elemento que o sistema já tem, em vez de criar um novo.
- Os ajustes de calor são pequenos e reversíveis: dois tokens de cor e dois de display.
- A Opção 2 é segura, mas esconde a ilustração. Se a ideia era ter uma ilustração, ela deveria ser vista.

**Risco:** o contorno externo do cabelo perde nitidez sobre o fundo escuro. Se o usuário achar que a figura "afunda", o ajuste é trocar para um papel médio só atrás da cabeça, o que não recomendo, ou ir para a Opção 2.
