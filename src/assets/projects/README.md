# Imagens de projeto

1. **Nome do arquivo = slug do projeto**, que é o `name` em minúsculas com hífens no lugar de espaços e símbolos. Ex.: `bazel.png`.
2. **Formatos:** `.png`, `.jpg`, `.jpeg`, `.webp` ou `.avif`. Uma imagem por projeto.
3. **Tamanho recomendado:** 1600×1000 (16:10). Outras proporções são cortadas para 16:10, mantendo o topo.
4. **Conteúdo:** print real do produto, sem mockup falso e sem dados sensíveis.
5. **Texto alternativo:** escreva `imageAlt` (`en` e `pt-br`) no projeto, em `src/data/projects.ts`, descrevendo o que aparece na tela.

Sem arquivo, o projeto aparece sem imagem. O build falha se faltar o `imageAlt`, se o nome não bater com nenhum projeto ou se houver duas imagens para o mesmo.
