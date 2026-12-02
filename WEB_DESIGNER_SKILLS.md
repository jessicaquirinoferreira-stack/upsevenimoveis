# WEB_DESIGNER_SKILLS — UP Seven Imóveis RJ (Arquitetura Lux Life Miami)

## 1. Direção de Arte e Sistema Visual
- **Referência Estrutural Direta**: `https://luxlifemiamiblog.com/` — reprodução fiel da cadência de seções, contrastes claro/escuro, proporções editoriais, navegação Mega Menu, slider horizontal de 3 colunas, listas de artigos lado a lado, painel analítico geográfico e rodapé institucional de 7 colunas com emblema superior centralizado.
- **Paleta Institucional UP Seven Imóveis RJ**:
  - Azul Marinho Profundo: `#0B192C` e `#132540` (seções de alto contraste, sobre, audiovisual, agendamento, rodapé)
  - Dourado Champanhe: `#C89D46` / `#B08836` (detalhes arquitetônicos, divisórias hairline, indicadores numéricos e CTAs)
  - Alabastro & Branco Editorial: `#FFFFFF` / `#FAF8F5` (catálogo, artigos, FAQ)
  - Calcário Arquitetônico: `#F1EDE5` (depoimentos e contraste editorial suave)
- **Tipografia & Hierarquia**:
  - Títulos Editoriais: `Cormorant Garamond` (`text-wrap: balance`)
  - Navegação & Corpo: `Plus Jakarta Sans`
  - Códigos, Preços & Tabelas Secovi Rio: `JetBrains Mono` com `font-variant-numeric: tabular-nums`

## 2. Motor de Efeitos e Primitivas Motion (`src/components/MotionPrimitives.tsx`)
- **`ParallaxBackdrop`**: Deslocamento suave vinculado ao scroll no Hero cinematográfico (`#homeBanner`).
- **`hero-ken-burns`**: Zoom lento compositor-only (`transform`) respeitando `@media (prefers-reduced-motion: reduce)`.
- **`CounterNumber`**: Contadores progressivos com `tabular-nums` na faixa *Em Números* (*By the numbers*).
- **`ImageMaskReveal`**: Revelação por `clip-path` + `scale` em fotografias institucionais (`#section-about`).
- **`ScrollReveal` & `SplitTextReveal`**: Entradas verticais suaves acionadas por viewport para artigos, tabelas e cards.
- **`AnimatePresence`**: Transições fluidas no Mega Menu, drawer mobile, carrossel de imóveis exclusivos (`#our-listings`) e acordeão FAQ (`#accordionscontent`).
- **`Three.js` (`VirtualTourViewer.tsx`)**: Visualizador panorâmico interativo 360° nas páginas individuais de imóveis.
