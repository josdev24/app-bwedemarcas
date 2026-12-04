# PRD — Bwe de Marcas

## Original problem statement
Crie o design de interface (UI/UX) para um portal de notícias brasileiro chamado "Bwe de Marcas" (bwedemarcas.com.br), focado em marcas, negócios e mercado. Visual minimalista, moderno e atrativo, sem excesso de informações. Produto da startup GemeasLab (gemeaslab.com.br), usando a mesma base cromática. Muito espaço em branco e alto contraste. Header limpo (logo, 3–4 categorias, ícone de busca). Hero com 1 notícia principal, imagem editorial, título grande sem serifa, subtítulo de uma linha. Grade de 3 colunas com 3–6 matérias (apenas foto, tag, título). Sem sidebars, pop-ups ou contadores. Footer minimalista com "Um produto GemeasLab" e links básicos. Minimalismo editorial elegante, flat, bordas sutis.
Escolhas do usuário: cores do site gemeaslab.com.br; home + página de matéria; categorias Marcas, Negócios, Mercado; foco em tecnologia.

## Architecture
- React (CRA) frontend only; conteúdo de exemplo em `src/data/articles.js` (sem backend usado).
- Rotas: `/`, `/categoria/:slug`, `/materia/:slug`.
- framer-motion (reveals, máscara linha a linha, parallax/tilt 3D), lenis (smooth scroll).
- Fontes: Schibsted Grotesk (títulos), Instrument Sans (texto), JetBrains Mono (tags).
- Paleta GemeasLab: #0A1F44, #2563EB, #00C2FF, #6D5EF7.

## User personas
Leitores interessados em marcas, negócios, mercado e tecnologia; equipe editorial GemeasLab.

## Implemented (2026-12-04)
- Header sticky com logo SVG próprio (favicon), 3 categorias com sublinhado animado, busca em tela cheia
- Hero com revelação de título linha a linha, imagem com clip reveal, parallax e tilt 3D, selo giratório
- Marquee editorial lento; grade de 6 cards (foto, tag, título)
- Páginas de categoria e de matéria (barra de progresso, capitular, citação, "Leia também")
- Footer navy com "Um produto GemeasLab"

## Backlog
- P1: CMS/painel para publicar matérias (backend + login admin)
- P1: SEO (meta por matéria, sitemap)
- P2: Newsletter, modo escuro, compartilhamento

## Next tasks
Painel editorial para publicar matérias reais.
