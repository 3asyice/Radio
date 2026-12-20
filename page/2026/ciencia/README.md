# ARQUIVUM 2.0 — versão JSON

## Estrutura
- `index.html`: estrutura principal.
- `assets/css/style.css`: identidade visual original em pergaminho.
- `assets/js/app.js`: carregamento do catálogo, leitor, busca e navegação.
- `database/catalogo.json`: índice de documentos publicados.
- `database/artigos/*.json`: conteúdo de cada documento.

## Como adicionar um documento
1. Crie um arquivo `.json` dentro de `database/artigos/`.
2. Siga o modelo de um dos documentos existentes (campos `id`, `titulo`, `subtitulo`, `categoria`, `numero`, `busca`, `conteudo_html`, `publicado`).
3. Adicione uma entrada correspondente em `database/catalogo.json`.
4. Publique os arquivos atualizados no GitHub Pages.

O campo `conteudo_html` preserva a formatação e as ilustrações atuais. O leitor aplica uma lista de elementos e atributos permitidos antes de inserir o conteúdo na página. Não inclua scripts, manipuladores de eventos ou HTML arbitrário nos JSONs.

## Execução local
Como o navegador bloqueia `fetch()` em páginas abertas diretamente por `file://`, execute o projeto por um servidor HTTP local (por exemplo, a extensão Live Server do VS Code) ou publique no GitHub Pages.

## Observação
Este projeto utiliza exclusivamente arquivos JSON como fonte de conteúdo. Favoritos e histórico podem ser adicionados futuramente com `localStorage`, sem banco de dados externo.
