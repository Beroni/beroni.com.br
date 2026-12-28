# beroni.com.br

Portfólio de Beroni Magalhães: site estático em [Astro](https://astro.build), com inglês em `/` e português em `/pt-br/`, publicado na Cloudflare.

## Rodar

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera o site em dist/
npm run check:seo  # valida as páginas geradas, o sitemap e o llms.txt após o build
npm run preview  # serve o build localmente
```

## Estrutura

- `src/i18n/en.ts` e `src/i18n/pt-br.ts`: textos, com as mesmas chaves.
- `src/data/projects.ts`: projetos e contribuições. Imagens: veja `src/assets/projects/README.md`.
- `src/config.ts`: nome e redes sociais.
- `src/styles/theme.css`: cores, fonte e medidas.

## Publicar

```bash
npx wrangler login   # apenas na primeira vez
npm run deploy       # build, checagem de conteúdo e SEO e publicação
```

`wrangler.jsonc` serve `dist/` como arquivos estáticos e usa `404.html` para rotas inexistentes.

## Decisões de acessibilidade

- Contraste mínimo de 4,5:1 (WCAG AA) nos textos.
- Link para pular ao conteúdo e foco visível no teclado.
- `lang` correto em cada página e no seletor de idioma.
- `aria-current` na página e no idioma atuais.
- Ícones sociais com nome acessível; links de projeto dizem qual é o projeto.
- Áreas de clique de pelo menos 44×44px.
- Respeita `prefers-reduced-motion` e o modo de alto contraste do Windows.
- Estrutura semântica: um `h1` por página, seções com `h2`, cards com `h3`, listas e `<dl>`.
