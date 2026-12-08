# Imagens de projeto

O **slug** é o `name` do projeto em minúsculas, com hífens no lugar de espaços e símbolos.

- **Uma imagem:** arquivo `<slug>.<formato>`, por exemplo `bazel.png`.
- **Carrossel:** pasta `<slug>/` com as imagens ordenadas pelo nome (`bazel/01.png`, `bazel/02.png`…).

Use um dos dois, nunca os dois para o mesmo projeto.

- **Formatos:** `.png`, `.jpg`, `.jpeg`, `.webp` ou `.avif`.
- **Tamanho recomendado:** 1600×1000 (16:10). Outras proporções são cortadas para 16:10, mantendo o topo.
- **Conteúdo:** print real do produto, sem mockup falso e sem dados sensíveis.

## Texto alternativo

Em `src/data/projects.ts`, `imageAlt` descreve o que aparece em cada tela. Com várias imagens, é uma lista na mesma ordem dos arquivos:

```ts
imageAlt: [
  { en: 'List of open pull requests', 'pt-br': 'Lista de pull requests abertos' },
  { en: 'Review of one pull request', 'pt-br': 'Revisão de um pull request' },
],
```

Sem imagens, o projeto aparece sem nada no lugar. O build falha se a quantidade de textos for diferente da de imagens, se faltar um idioma, se houver arquivo e pasta do mesmo slug ou se o nome não bater com nenhum projeto.
