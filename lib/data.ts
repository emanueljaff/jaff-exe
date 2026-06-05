export const profile = {
  brand: "jaff.exe",
  name: "Jaff Alves",
  headline: ["Negócios.", "Tecnologia.", "Resultados."],
  subheadline:
    "Transformo processos, vendas e atendimento em produtos digitais, automações e soluções que geram resultado.",
  highlights: ["+15 projetos digitais", "+10 anos de experiência"],
  about: [
    "Comecei minha trajetória no design gráfico, evoluí para o marketing digital e posteriormente para operações de e-commerce.",
    "Ao longo dessa jornada participei da construção de campanhas, estratégias comerciais, experiências digitais e projetos de transformação digital.",
    "Hoje utilizo inteligência artificial, automação e desenvolvimento para criar produtos e ferramentas que resolvem problemas reais de negócio.",
    "Meu foco está na interseção entre tecnologia, processos e crescimento.",
  ],
};

export const metrics = [
  { value: "10+", label: "Anos de experiência" },
  { value: "50+", label: "Campanhas executadas" },
  { value: "15+", label: "Projetos digitais" },
  { value: "500+", label: "Pedidos gerenciados" },
];

export type MainProject = {
  id: string;
  index: string;
  name: string;
  badge: string;
  description: string;
  features: string[];
  stack: string[];
  details: string[];
  visual: "phone" | "browser" | "illustration";
  screenshotNote: string;
};

export const mainProjects: MainProject[] = [
  {
    id: "ibraclube",
    index: "01",
    name: "IbraClube",
    badge: "Produto Full-Stack",
    description:
      "Programa de fidelidade para pintores com acúmulo de pontos por nota fiscal, ranking nacional, níveis e catálogo de resgates.",
    features: [
      "3 perfis de acesso",
      "Aprovação de NF por foto",
      "Ranking nacional",
      "Programa de níveis",
      "Catálogo de prêmios",
      "WhatsApp integrado",
    ],
    stack: ["Next.js 14", "TypeScript", "Supabase", "Tailwind", "Vercel", "WhatsApp API"],
    details: [
      "Pintor envia a NF — R$1 equivale a 1 ponto",
      "Níveis Bronze, Prata e Ouro",
      "Ranking por unidade e nacional",
      "Resgate de prêmios no catálogo",
      "Notificações automáticas via WhatsApp",
      "Domínio próprio · produto completo ponta a ponta",
    ],
    visual: "phone",
    screenshotNote: "Landing page mobile do IbraClube",
  },
  {
    id: "radar",
    index: "02",
    name: "Radar de Preços",
    badge: "Inteligência Competitiva",
    description:
      "Monitoramento automatizado de preços da concorrência utilizando Google Shopping e scraping de lojas.",
    features: [
      "Busca no Google Shopping",
      "Scraping automatizado",
      "Alertas de preço",
      "Histórico acumulado",
      "Exportação CSV / Excel",
    ],
    stack: ["Next.js", "React", "SerpAPI", "Playwright", "Supabase", "Neon", "Vercel"],
    details: [
      "Monitora Suvinil, Coral e Hydronorth",
      "Agrupa produtos equivalentes",
      "Mantém histórico de variação",
      "Exporta relatórios para a equipe",
      "Apoia decisões comerciais em tempo real",
    ],
    visual: "browser",
    screenshotNote: "Tela de login do Radar — futuramente substituir por dashboard",
  },
  {
    id: "ofertabot",
    index: "03",
    name: "OfertaBot",
    badge: "Automação & Afiliados",
    description:
      "Captura promoções automaticamente, converte links afiliados e distribui para Telegram e WhatsApp.",
    features: [
      "Monitoramento de Telegram",
      "Conversão de links afiliados",
      "Integração com WhatsApp",
      "Dashboard de controle",
      "Distribuição automática",
    ],
    stack: ["Python", "Node.js", "Telethon", "Baileys", "Docker", "n8n", "PostgreSQL"],
    details: [
      "Escuta canais de promoção no Telegram",
      "Converte links para formato afiliado",
      "Redistribui para grupos de WhatsApp",
      "Pipeline rodando em container Docker",
      "Orquestração de fluxos com n8n",
    ],
    visual: "illustration",
    screenshotNote: "Ilustração do pipeline Telegram → OfertaBot → WhatsApp",
  },
];

export const otherInitiatives = [
  {
    title: "Calculadora de Rendimento",
    description:
      "Ferramenta para cálculo automático de consumo de produtos por área e demão.",
    tag: "Ferramenta",
  },
  {
    title: "Estratégia Marketplace",
    description:
      "Planejamento e expansão digital em marketplaces, do catálogo à precificação.",
    tag: "Estratégia",
  },
  {
    title: "Comunicação para Arquitetos",
    description:
      "Relacionamento e conteúdo recorrente via WhatsApp para um público especializado.",
    tag: "Relacionamento",
  },
];

export const stackGroups = [
  { label: "Frontend", items: ["Next.js", "TypeScript", "Tailwind"] },
  { label: "Backend", items: ["Supabase", "PostgreSQL"] },
  { label: "Automation", items: ["n8n", "WhatsApp API"] },
  { label: "AI", items: ["ChatGPT", "Claude", "Gemini"] },
];

export const contacts = [
  { label: "LinkedIn", href: "https://linkedin.com/in/jaffemanuel", handle: "/in/jaffemanuel" },
  { label: "GitHub", href: "https://github.com/emanueljaff", handle: "@emanueljaff" },
  { label: "WhatsApp", href: "https://wa.me/5582996518025", handle: "Conversar agora" },
  { label: "E-mail", href: "mailto:emanueljaff@gmail.com", handle: "emanueljaff@gmail.com" },
];
