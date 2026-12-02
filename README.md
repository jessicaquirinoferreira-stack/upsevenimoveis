# UP Seven Imóveis RJ — Plataforma Imobiliária Editorial

Plataforma imobiliária de alto padrão desenvolvida em React, TypeScript, Express, Tailwind CSS, Three.js, Motion e Firebase (Cloud Firestore + Authentication).

## Arquitetura Principal
- **Frontend SPA**: React 19 + TypeScript + Vite (`src/pages/`, `src/components/`, `src/context/`)
- **Backend Full-Stack**: Express (`server.ts`) com autenticação administrativa `scrypt` + token HMAC-SHA256 `Bearer`, captura de leads com validação LGPD e rate limiting, upload de mídia (Vercel Blob / armazenamento local validado), sincronização oficial com Instagram Graph API e integração server-side com Gemini (`@google/genai`).
- **Firebase Isolado**: Configurado via `firebase-applet-config.json` com instância dedicada do Cloud Firestore e regras endurecidas em `firestore.rules`.
- **SEO Dinâmico**: `/robots.txt`, `/sitemap.xml` e JSON-LD (`RealEstateAgent`).

## Painel Administrativo (`/admin`)
- Acesso configurado para `admin@x.com` (ou via Google Admin para sincronização direta com o Cloud Firestore).
- Gerenciamento completo de imóveis, empreendimentos, regiões, artigos, vídeos, Instagram Social Intelligence, leads (com exportação CSV), depoimentos, FAQ, relatórios de mercado, configurações e UP Seven AI Studio.
