# Portfólio

Site pessoal estático feito com [Astro](https://astro.build). Inglês é o idioma padrão (`/`) e o português fica em `/pt-br/`. O site é publicado na Cloudflare.

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera o site em dist/
npm run preview  # serve o build localmente
```

## Como personalizar

Para personalizar o site, você só precisa editar estes arquivos:

| O que mudar | Arquivo |
| --- | --- |
| Seu nome e redes sociais do rodapé | `src/config.ts` |
| Textos em inglês | `src/i18n/en.ts` |
| Textos em português | `src/i18n/pt-br.ts` |
| Projetos pessoais e contribuições open source | `src/data/projects.ts` |
| Cores, fonte e larguras | `src/styles/theme.css` |
| Domínio final (SEO e `hreflang`) | `astro.config.mjs` → `site` |

- **Imagem de um projeto:** salve o arquivo em `public/projects/` e preencha `image: '/projects/arquivo.png'` e `imageAlt` em `src/data/projects.ts`.
- **Nova rede social:** adicione um item em `socials` (`src/config.ts`) e o ícone dela em `src/components/SocialIcon.astro`.
- **Trocar a cor secundária:** altere `--color-accent` e `--color-accent-text` em `theme.css` e confira o contraste.

## Acessibilidade

- Contraste de cores de pelo menos 4,5:1 (WCAG AA) em todos os textos.
- Link "Pular para o conteúdo", que aparece ao apertar Tab.
- Contorno de foco visível para quem navega pelo teclado.
- `lang` correto em cada página e no seletor de idioma, para os leitores de tela lerem com a pronúncia certa.
- `aria-current` na página e no idioma atuais.
- Ícones das redes sociais com nome acessível.
- Links "Ver projeto" que dizem qual é o projeto para quem usa leitor de tela.
- Áreas de clique de no mínimo 44×44px.
- Respeita `prefers-reduced-motion` e o modo de alto contraste do Windows.
- Estrutura semântica: um `h1` por página, seções com `h2`, cards com `h3`, listas e `<dl>` na ficha "At a glance".

## Publicando na Cloudflare

### Opção A: pelo Git (recomendado)

1. Suba este repositório no GitHub ou no GitLab.
2. No painel da Cloudflare, vá em **Workers & Pages → Create → Import a repository** e escolha o repositório.
3. Configure assim:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
4. A partir daí, cada push na branch principal publica o site sozinho.

### Opção B: pelo terminal

```bash
npx wrangler login   # abre o navegador para você entrar na sua conta
npm run deploy       # faz o build e publica
```

A configuração do deploy está em `wrangler.jsonc`: o site é servido como arquivos estáticos da pasta `dist/`, e o `404.html` é usado para páginas que não existem.
