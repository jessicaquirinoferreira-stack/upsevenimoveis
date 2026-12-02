WEB DESIGNER AI PRO — MASTER PROMPT 2026 (ATUALIZADO — ARQUITETURA LUX LIFE MIAMI)

UP SEVEN IMÓVEIS RJ

PLATAFORMA IMOBILIÁRIA PREMIUM — EXPERIÊNCIA LUX LIFE MIAMI — ARQUITETURA COMPLETA, DESIGN EDITORIAL, EFEITOS, SKILLS E ENGENHARIA

---

1. IDENTIFICAÇÃO DO PROJETO

Nome comercial: UP Seven Imóveis RJ
Perfil oficial do Instagram: https://www.instagram.com/up_seven_imoveis_rj/
Referência visual e estrutural obrigatória: https://luxlifemiamiblog.com/
Plataforma de desenvolvimento: Google AI Studio Builder / Full-Stack Node.js + Vite
Frontend: React + TypeScript + Tailwind CSS v4
Backend API: Express (`server.ts`) + Vercel Serverless / Node
Banco de dados: Firebase Cloud Firestore (instância dedicada) + persistência server-side
Autenticação: Painel administrativo com autenticação protegida (e Firebase Authentication integrado)
Armazenamento de mídia: Vercel Blob (com fallback seguro em armazenamento autorizado no servidor)
Animações e Skills: Motion (`motion/react`), CSS GPU-composited (Ken Burns, Parallax, Mask Reveal, Hairlines) e Three.js (Tour 360°)
Idioma principal: Português brasileiro
Moeda: Real brasileiro (R$)
Mercado: Mercado imobiliário do Rio de Janeiro — atuação verificada em Barra da Tijuca, Recreio dos Bandeirantes, Freguesia (Jacarepaguá), Barra Olímpica e Zona Sul (incluindo Leblon).

---

2. MISSÃO PRINCIPAL — RECONSTRUIR A EXPERIÊNCIA DO SITE DE REFERÊNCIA

Atue como uma agência internacional especializada em desenvolvimento de plataformas imobiliárias de alto padrão.
Transforme o projeto na plataforma imobiliária premium da UP Seven Imóveis RJ reproduzindo com fidelidade o layout, o design editorial, os efeitos, as skills e a arquitetura estrutural completa do site de referência:

https://luxlifemiamiblog.com/

ATENÇÃO: Reproduza exatamente a lógica estrutural, alternância de contrastes (seções claras, calcário e blocos escuros atmosféricos), composição assimétrica, hierarquia de navegação e experiência visual do Lux Life Miami, mantendo 100% da identidade comercial, marca, textos e informações verificadas da UP Seven Imóveis RJ — sem copiar textos, fotografias ou código proprietário de terceiros.

---

3. REGRA FUNDAMENTAL — NÃO DESTRUIR O PROJETO EXISTENTE

1. Preserve banco de dados Firebase configurado, regras `firestore.rules`, autenticação administrativa e endpoints de API já operacionais.
2. Não apagar funcionalidades existentes nem substituir registros reais cadastrados por dados fictícios.
3. Não inventar números de WhatsApp, CRECI, e-mails, depoimentos de clientes ou estatísticas sem fonte/data. Campos não confirmados permanecem editáveis no painel `/admin`.
4. Todas as rotas devem funcionar de ponta a ponta (home, catálogo, detalhes de imóveis, regiões, empreendimentos, artigos, relatórios, vídeos, páginas institucionais e administração).

---

4. IDENTIDADE VERIFICADA DA UP SEVEN IMÓVEIS RJ

- Marca: UP Seven Imóveis RJ (`@up_seven_imoveis_rj`)
- Categoria: Imobiliária
- Posicionamento oficial: "Seu patrimônio, nossa prioridade" · "Compra e venda com segurança"
- Sócios & Liderança: Fábio Soares & Paloma Brasil
- Regiões efetivamente atendidas: Barra da Tijuca · Recreio dos Bandeirantes · Freguesia · Barra Olímpica · Zona Sul
- Identidade cromática oficial:
  - Azul Marinho Profundo: `#0B192C` e `#132540`
  - Dourado Champanhe Discreto: `#C89D46` e `#B08836`
  - Branco / Alabastro Arquitetônico: `#FFFFFF` e `#FAF8F5`
  - Calcário Editorial: `#F1EDE5`
  - Grafite Tipográfico: `#14181F`

4.1. UP SEVEN SOCIAL INTELLIGENCE (INSTAGRAM)
- Integração preparada com Meta / Instagram Graph API oficial + importação/revisão manual no `/admin`.
- Nunca solicitar senha do Instagram no site nem executar scraping não autorizado.
- Categorias organizadas: Imóveis à Venda, Imóveis para Locação, Lançamentos, Empreendimentos, Tours Imobiliários, Bastidores, Institucional, Dicas Imobiliárias, Campanhas.
- Publicações só se tornam anúncios de imóveis após revisão e confirmação do administrador.

---

5. DIREÇÃO DE ARTE, TIPOGRAFIA E CADÊNCIA VISUAL (LUX LIFE MIAMI)

- **Tipografia**:
  - Títulos editoriais (`h1`, `h2`, `h3`): `Cormorant Garamond` com `text-wrap: balance`.
  - Interface, menus e leitura: `Plus Jakarta Sans`.
  - Indicadores numéricos, códigos de imóveis e tabelas: `JetBrains Mono` + `tabular-nums`.
- **Regras Visuais**:
  - Alternância estrutural rigorosa de fundos por seção (Hero escuro `#0B192C` -> Busca `#FAF8F5` -> Imóveis Exclusivos `#FFFFFF` -> Sobre Assimétrico escuro `#0B192C` -> Artigos & Relatórios `#FAF8F5` -> Vídeos escuro `#0B192C` -> Regiões & Empreendimentos `#132540` -> Instagram `#FFFFFF` -> Agendamento `#132540` -> Depoimentos `#F1EDE5` -> FAQ `#FFFFFF` -> Lista VIP & Contato `#0B192C` -> Rodapé `#0B192C`).
  - Zero excesso de pílulas/badges decorativas nos metadados; usar separadores tipográficos (`·`) em área, quartos, suítes e vagas.
  - Contraste WCAG mínimo 4.5:1 em todo texto sobre foto ou cor sólida.

---

6. CABEÇALHO E MEGA MENU (`Header.tsx`)

Estrutura fixa inteligente com transição suave ao rolar (de gradiente escuro transparente sobre o Hero para `#0B192C` com borda dourada discreta `#C89D46/20` ao rolar):
- **Zona 1**: Wordmark `UP Seven Imóveis RJ` em linha única.
- **Zona 2 (5 itens com Mega Menu animado `AnimatePresence`)**:
  1. `Imóveis` (Catálogo: Todos, À venda, Locação, Exclusivos · Tipologias: Apartamentos, Coberturas, Casas, Terrenos, Comerciais · Compradores · Vendedores · Bloco Busca Avançada)
  2. `Empreendimentos` (Todos os projetos, Lançamentos, Em construção, Prontos para morar + 2 destaques dinâmicos do banco)
  3. `Regiões` (Todas as regiões + lista dinâmica cadastrada + 2 cartões visuais em destaque)
  4. `Conteúdos` (Notícias e Artigos, Relatórios de Mercado, Vídeos e Tours, Guias de Bairros, Instagram UP Seven, Perguntas Frequentes + 2 artigos recentes)
  5. `Empresa` (Sobre a UP Seven, Equipe e Sócios, Para Compradores, Para Vendedores, Contato e Agendamento + Posicionamento & Acesso Administrativo)
- **Zona 3**: Botão único de ação principal `Atendimento` (`/contato`) + Drawer mobile fullscreen animado com acesso completo às rotas.

---

7. SEQUÊNCIA EXATA DA HOMEPAGE (ESPELHO ESTRUTURAL DO `luxlifemiamiblog.com`)

SEÇÃO 01 — `#homeBanner`: HERO CINEMATOGRÁFICO + FAIXA "EM NÚMEROS" (*By the numbers*)
- Banner amplo (`min-h-[84vh]`) com `ParallaxBackdrop`, efeito `hero-ken-burns`, título editorial H1, apresentação da UP Seven e CTAs `Explorar Imóveis` + `Fale com Nossa Equipe`.
- Faixa acoplada na base escura (`#0B192C`): **Em Números**, com 4+ contadores animados (`CounterNumber` com `tabular-nums`) calculados em tempo real do banco (Imóveis no Portfólio, Regiões Atendidas, Empreendimentos, Estudos & Artigos, e indicadores confirmados pela administração quando existentes).

SEÇÃO 02 — BUSCA IMOBILIÁRIA DIRETA
- Formulário horizontal completo conectado ao catálogo `/imoveis`: Negociação (Comprar/Alugar), Tipo de imóvel, Cidade, Bairro (dinâmico), Valor mínimo, Valor máximo, Quartos, Vagas e botão `Encontrar Imóvel`.

SEÇÃO 03 — `#our-listings`: NOSSOS IMÓVEIS EXCLUSIVOS (*Our Exclusive Listings*)
- Título editorial centralizado + hairline dourado (`editorial-hairline`).
- Barra de filtros rápidos (`Todos em Destaque`, `À Venda`, `Para Locação`, `Coberturas`) + setas de navegação horizontal (`ArrowLeft` / `ArrowRight`).
- Carrossel/Slider de 3 colunas com transição `AnimatePresence`, exibindo foto, tipologia, código, preço em R$, metragem, quartos, suítes, vagas, favorito, botão `Ver detalhes` e botão `WhatsApp/Consultar`.
- Botão centralizado `Explorar Todos os Imóveis` -> `/imoveis`.

SEÇÃO 04 — `#section-about`: SOBRE A UP SEVEN IMÓVEIS RJ (Composição Escura Assimétrica)
- Fundo `#0B192C`, grid de 12 colunas: fotografia institucional à esquerda com `ImageMaskReveal` e moldura dourada deslocada; à direita, título editorial com `SplitTextReveal`, apresentação de **Fábio Soares & Paloma Brasil**, regiões de atuação e botões `Conhecer a UP Seven` + `Conhecer a Equipe`.

SEÇÃO 05 — `#news` + `#ms-forecast`: ARTIGOS MAIS LIDOS + RELATÓRIOS & ANÁLISES
- **`#nr-articles` (*Artigos Mais Lidos*)**: Linhas editoriais horizontais empilhadas com texto, categoria `·` data, resumo e link à esquerda + fotografia paisagem à direita com zoom suave.
- **`#ms-forecast` (*Relatórios & Análises*)**: Dividido em 5 colunas narrativas (resumo, métrica principal, fonte e data de referência — ex.: estudo Secovi Rio de R$/m² no Leblon) + 7 colunas de tabela comparativa estilizada (`tabular-nums`) + CTA `Acessar Relatórios Completos`.

SEÇÃO 06 — `#role-podcast-role`: VÍDEOS & TOURS IMOBILIÁRIOS
- Seção escura `#0B192C` com narrativa editorial à esquerda (5 colunas) + grade/carrossel de vídeos e tours com miniatura, botão Play centralizado, duração em `JetBrains Mono` e link para `/videos`.

SEÇÃO 07 — `.analitics-realtor`: INTELIGÊNCIA POR REGIÃO & EMPREENDIMENTOS
- Fundo contrastante `#132540` com dois blocos integrados:
  1. **Explorador Interativo de Regiões**: Seletor lateral de bairros cadastrados (Barra, Recreio, Freguesia, Barra Olímpica, Zona Sul) atualizando instantaneamente foto, quantidade real de imóveis ativos no bairro, destaques e link para `/regioes/:slug`.
  2. **Empreendimentos em Destaque**: Cartões horizontais de 12 colunas (imagem + estágio + incorporadora verificada + link `/empreendimento/:slug`).

SEÇÃO 08 — `.instagram-section`: ACOMPANHE A UP SEVEN
- Grade editorial quadrada sincronizada com `@up_seven_imoveis_rj` (`instagramPosts`), com legenda, categoria, data e link externo oficial + botão `Seguir no Instagram`.

SEÇÃO 09 — `#calendly-section`: AGENDE UMA CONVERSA COM NOSSA EQUIPE
- Faixa centralizada `#132540` inspirada no bloco de agendamento do site referência, com seletor de assunto (`Compra Consultiva`, `Avaliação & Venda`, `Lançamentos`, `Visita Presencial`) integrado diretamente ao `LeadForm` com salvamento em banco.

SEÇÃO 10 — `.testimonial-review`: EXPERIÊNCIAS DE CLIENTES (Slider)
- Slider editorial em fundo `#F1EDE5` com setas de navegação para depoimentos reais aprovados no painel admin. Quando não houver depoimentos cadastrados, exibe aviso transparente de curadoria sem inventar citações.

SEÇÃO 11 — `#accordionscontent`: FAQ — PERGUNTAS FREQUENTES
- Container editorial centralizado (`max-w-[1015px]`) com filtros por categoria (`Todas`, `Comprar`, `Alugar`, `Vender`, `Financiamento`, `Documentação`, `Visitas`, `Atendimento`) e acordeão animado (`AnimatePresence`).

SEÇÃO 12 — LISTA VIP + `.form-footer`: RECEBA OPORTUNIDADES EXCLUSIVAS
- Banner full-bleed em `#0B192C` com fotografia costeira carioca em transparência sutil, informações verificadas da UP Seven à esquerda e `LeadForm` VIP com consentimento LGPD à direita.

SEÇÃO 13 — `#footer`: RODAPÉ EDITORIAL DE 7 COLUNAS
- Topo com emblema `BrandEmblem` centralizado + posicionamento e endereço/CRECI, seguido por 7 colunas: `UP Seven`, `Imóveis`, `Empreendimentos`, `Regiões`, `Conteúdos`, `Atendimento` e `Redes Sociais`, finalizando com barra de `Política de Privacidade (LGPD)`, `Termos de Uso` e link discreto `Administração` (`/admin`).

---

8. CATÁLOGO COMPLETO (`/imoveis`) E PÁGINA INDIVIDUAL (`/imovel/:slug`)

- `/imoveis`: Filtros reais sincronizados com URL (`?negocio=...&tipo=...&cidade=...&bairro=...&min=...&max=...&quartos=...&vagas=...`), ordenação, visualização em grade ou lista e favoritos.
- `/imovel/:slug`: Galeria com miniaturas e fullscreen, código, preço, condomínio, IPTU, especificações técnicas, descrição, tour virtual panorâmico 360° com `Three.js` (`VirtualTourViewer.tsx`), formulário de interesse, link WhatsApp contextualizado e imóveis semelhantes.

---

9. PÁGINAS INSTITUCIONAIS, REGIÕES, EMPREENDIMENTOS E CONTEÚDO

- Rotas obrigatórias: `/sobre`, `/equipe`, `/compradores`, `/vendedores`, `/anuncie-seu-imovel`, `/contato`, `/privacidade`, `/termos`, `/regioes`, `/regioes/:slug`, `/empreendimentos`, `/empreendimento/:slug`, `/conteudos`, `/blog`, `/blog/:slug`, `/relatorios`, `/videos`.

---

10. PAINEL ADMINISTRATIVO (`/admin`), FIREBASE, IA E SEGURANÇA

- Login administrativo operacional imediato (`admin@x.com`) protegido por backend seguro com verificação criptográfica `scrypt` + token Bearer HMAC-SHA256 em memória (nunca `localStorage`), além de suporte integrado ao Firebase Cloud Firestore e Firebase Auth.
- Módulos completos no `/admin`: Dashboard com métricas reais, Imóveis (CRUD + publicar/despublicar + duplicar), Empreendimentos, Regiões, Conteúdos/Blog, Vídeos, Instagram Social Intelligence, Leads CRM (status + exportação), Depoimentos, FAQ, Relatórios de Mercado, Configurações/Aparência e Logs de Auditoria.
- **UP Seven AI Studio** (`server.ts` com `@google/genai` server-side — chave nunca exposta no cliente): geração de copy/SEO para imóveis, análise visual de fotografias e assistência editorial com revisão humana obrigatória.
- **LGPD, SEO e Performance**: Consentimento explícito em formulários, rate limiting em `/api/public/leads`, `/robots.txt` e `/sitemap.xml` dinâmicos, JSON-LD `RealEstateAgent`, suporte rigoroso a `prefers-reduced-motion`, fallback seguro de imagens (`SafeImage.tsx`) e build limpo pronto para produção (`npm run build`).
