# JAFF.EXE — Portfólio de Jaff Alves

Landing page / portfólio pessoal com estética SaaS premium (inspirada em Linear,
Vercel e Stripe). Dark mode, grid técnico, noise overlay e detalhes neon
verde/azul.

**Posicionamento:** Negócios · Tecnologia · Resultados.

## Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- TypeScript
- Tailwind CSS
- [Framer Motion](https://www.framer.com/motion/) (animações)
- [Geist](https://vercel.com/font) (tipografia, self-hosted)
- lucide-react (ícones)

## Rodando localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

```bash
npm run build   # build de produção
npm run start   # serve o build
```

## Estrutura

```
app/
├── layout.tsx        # fontes, metadata, grid + noise de fundo
├── page.tsx          # composição das seções
└── globals.css       # tema, grid, noise, utilitários

components/
├── Nav.tsx
├── Hero.tsx
├── About.tsx
├── Metrics.tsx              # contadores animados
├── Projects.tsx            # wrapper dos 3 projetos principais
├── ProjectShowcase.tsx     # seção alternada texto ←→ visual
├── DeviceMockups.tsx       # mockups de celular (IbraClube) e browser (Radar)
├── OfertaBotIllustration.tsx  # pipeline animado Telegram → Bot → WhatsApp
├── OtherInitiatives.tsx
├── StackTerminal.tsx       # stack em estilo terminal
├── Contact.tsx
├── Footer.tsx
└── Reveal.tsx              # animação de entrada no scroll

lib/
└── data.ts            # TODO o conteúdo (textos, projetos, links)
```

## Personalização

- **Conteúdo:** edite `lib/data.ts`. Todos os textos, projetos, métricas,
  stack e links de contato estão centralizados ali.
- **Links de contato:** atualize `contacts` em `lib/data.ts` (LinkedIn, GitHub,
  WhatsApp e e-mail estão com placeholders).
- **Screenshots reais:** os mockups em `DeviceMockups.tsx` são representações
  estilizadas. Para usar imagens reais, coloque os arquivos em `public/` e
  troque o conteúdo do frame por uma tag `<Image>` do `next/image`.
- **Cores:** os tokens (base, verde, azul, etc.) ficam em `tailwind.config.ts`.

## Deploy na Vercel

1. Suba o projeto para um repositório no GitHub.
2. Importe o repositório em [vercel.com/new](https://vercel.com/new).
3. A Vercel detecta o Next.js automaticamente — basta clicar em **Deploy**.

Sem variáveis de ambiente necessárias.
