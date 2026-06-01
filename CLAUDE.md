# CLAUDE.md — Guia do projeto IB Clinic

Contexto para assistentes de IA (e desenvolvedores) que forem trabalhar neste repositório.

## Visão geral

- **Cliente:** IB Clinic — clínica de estética, unidade única, em Jundiaí (SP).
- **Profissional:** Dra. Isabela Testoni (Farmacêutica Esteta, CRF 122725).
- **Objetivo do site:** gerar conversas no WhatsApp; apresentar serviços, profissional, espaço e localização.
- **Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · lucide-react.
- **Hospedagem:** GitHub + Vercel (plano gratuito). **Custo zero.**

## Princípios

1. **Fonte única de conteúdo:** todo texto/contato/serviço fica em `src/data/site-content.ts`. Nunca escreva texto fixo dentro de componentes.
2. **WhatsApp centralizado:** sempre gere links com `src/lib/whatsapp.ts` (`linkWhatsApp` / `linkWhatsAppServico`).
3. **Sem dados inventados:** não criar serviços, preços, depoimentos, formação ou alegações clínicas que não estejam no briefing.
4. **Dependências mínimas:** não adicionar bibliotecas sem necessidade clara. Animações com CSS/Tailwind.
5. **Imagens:** sempre via `next/image`, com `alt` descritivo. Arquivos em `public/images/` com nomes minúsculos e hífens.

## Identidade visual

- **Cores (do logo):** dourado `#D6AC64` (claro `#E4BC6C`, escuro `#C89448`), marrom `#452A18`, creme `#FAF7F1` / `#F1E7D6`. Definidas em `tailwind.config.ts` (`gold`, `brown`, `cream`).
- **Tipografia:** títulos em `Cormorant Garamond` (serifada), texto em `Montserrat` (sans). Carregadas via `next/font` em `src/app/layout.tsx`.
- **Tom:** clean, sofisticado, minimalista, acolhedor. Base clara com seções de contraste em tons quentes; marrom usado pontualmente (CTA final e rodapé). Evitar rosa/vermelho/azul/verde.

## Estrutura

```text
src/
├── app/
│   ├── layout.tsx            Header + Footer + WhatsApp flutuante + fontes + SEO global
│   ├── page.tsx              Home (compõe as seções)
│   ├── servicos/             Lista + [slug] (página por serviço, estática)
│   ├── sobre/ espaco/ contato/ politica-de-privacidade/
│   ├── sitemap.ts robots.ts  SEO técnico (nativo, sem dependência)
│   └── not-found.tsx
├── components/
│   ├── layout/   Header, Footer, WhatsAppFloat
│   ├── sections/ blocos da home
│   └── ui/       Button, ServiceCard, SectionHeading, PageHeader, Accordion
├── data/site-content.ts      ← conteúdo
└── lib/whatsapp.ts
```

## Comandos

```bash
npm install      # instalar
npm run dev      # desenvolvimento (localhost:3000)
npm run lint     # checar erros
npm run build    # build de produção
```

## Seções da home (ordem)

Hero → Apresentação → Serviços em destaque → Diferenciais → Sobre a profissional → Galeria do espaço → Resultados (antes/depois) → FAQ → Localização → CTA final.

## Serviços (6)

Facial: Toxina Botulínica, Preenchimento Labial, Perfiloplastia, Microagulhamento.
Corporal: Harmonização Glútea. Facial e Corporal: Bioestimulador de Colágeno.
5 aparecem na home (`destaqueNaHome: true`); microagulhamento não.

## Antes/depois

Autorizados pelo cliente e em uso (`antesEDepois.ativo = true`). Para ocultar, definir `ativo: false`.
As fotos de resultado estão mapeadas aos serviços via `galeria` em cada serviço.

## Pendências / placeholders

- `site.url` em `site-content.ts`: trocar pelo domínio final (hoje aponta para o domínio Vercel). `[PENDENTE]`
- Fotos próprias dos procedimentos **Bioestimulador**, **Harmonização Glútea** e **Microagulhamento** (hoje usam fotos de ambiente/produtos como placeholder — campo `imagemPlaceholder: true`).
- Depoimentos: estrutura pronta e desativada (`depoimentos.ativo = false`) — ativar quando houver textos autorizados.

## Não fazer agora (2ª etapa, conforme briefing)

Painel admin, login, banco de dados, CMS, agendamento online, formulário, blog, pop-ups, Meta Pixel, Google Analytics, campanhas/promoções.
