# Caio EES

Site pessoal publicado pelo GitHub Pages a partir da branch `main`.

A página é estática: HTML, CSS e JavaScript, sem framework e sem etapa de build.

## Arquivos

- `index.html` — página única do portfólio
- `css/style.css` — estilos, layout responsivo e modo claro/escuro automático
- `js/main.js` — troca de idioma e navegação
- `assets/` — imagens e ícones locais

## Como ver localmente

```bash
python3 -m http.server 8000
```

Abra [http://localhost:8000](http://localhost:8000).

## O que preencher

- Links de GitHub, LinkedIn e X em `index.html`: troque o endereço visível e o `href`
- Os dois links “Outro” em `index.html`: troque o nome em `data-pt` e `data-en`, o endereço visível e o `href`. Cada link pode ter o próprio nome e endereço
- Cartões de projetos: título, descrição, tecnologias e link
- Cartões de certificações: nome, emissor e link, se houver
