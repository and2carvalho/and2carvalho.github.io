export type Experience = {
  date: string;
  role: string;
  company: string;
  highlights: string[];
  tech: string[];
};

export type SkillGroup = {
  title: string;
  tags: string[];
};

export type Metric = {
  label: string;
  value: string;
};

export type ProofPill = {
  label: string;
  detail: string;
};

export type AtAGlanceItem = {
  title: string;
  detail: string;
};

export type Publication = {
  kind: string;
  title: string;
  description: string;
  date: string;
  doi: string;
  href: string;
  codeHref?: string;
};

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  highlights?: string[];
  links?: Array<{ label: string; href: string }>;
};

export type Language = {
  language: string;
  level: string;
  link?: { label: string; href: string };
};

export type PersonalItem = {
  title: string;
  detail: string;
  icon: string;
};

export const site = {
  brand: "and2carvalho",
  name: "Andre C.A. de Carvalho",
  role: "Engenheiro de Software · Fullstack & Aplicações de IA",
  eyebrow: "Software, pessoas e boas ideias.",
  location: "Uberlândia, MG, Brasil",
  valueProp: "Transformo problemas em produtos digitais: aplicações web e mobile, serviços backend e experimentos com IA. Gosto de unir engenharia cuidadosa, curiosidade e colaboração.",
  summary: "Engenheiro de software com experiência em produtos digitais, integrações e aplicações de IA. Mestrando em Ciência da Computação na UFU.",
  links: {
    github: "https://github.com/and2carvalho",
    linkedin: "https://linkedin.com/in/and2carvalho",
    email: "and2carvalho@gmail.com",
    cvPt: "/cv/andre-carvalho-desenvolvedor.pdf",
    cvEn: "/cv/andre-carvalho-developer.pdf",
    cvAiPt: "/cv/andre-carvalho-ia.pdf",
    cvAiEn: "/cv/andre-carvalho-ai.pdf",
  },
  metrics: [
    { label: "Experiência em tecnologia", value: "7+ anos" },
    { label: "Atuação", value: "Fullstack + IA" },
    { label: "Formação", value: "Mestrado UFU" },
  ] satisfies Metric[],
  proofPills: [] satisfies ProofPill[],
  atAGlance: [] satisfies AtAGlanceItem[],
  personal: [
    { title: "Frequência", detail: "Harmonia entre o ritmo do código e o ritmo do projeto. Cada linha tem sua própria frequência.", icon: "frequency" },
    { title: "Onda", detail: "Fluxo que desliga o piloto automático. Mar, sol e a pausa que deixa a mente respirar.", icon: "wave" },
    { title: "Raiz", detail: "Terra, solo e o que cresce sem pressa. O que vem da terra cura o que o ecrã queima.", icon: "root" },
    { title: "Essência", detail: "Mais que sintaxe: propósito, conexão e o que um terminal não consegue medir.", icon: "essence" },
  ] satisfies PersonalItem[],
};

export const publications: Publication[] = [
  {
    kind: "Livro-texto · Zenodo · 2026",
    title: "Contexto para Agentes de IA",
    description:
      "Fundamentos, algoritmos e sistemas para gerenciamento, engenharia, design e administração do contexto que agentes baseados em LLMs recebem para agir. O livro cobre seleção sob orçamento, memória, proveniência, autoridade, orquestração multiagente, segurança e avaliação.",
    date: "19 out. 2026",
    doi: "10.5281/zenodo.23476445",
    href: "https://doi.org/10.5281/zenodo.23476445",
    codeHref: "https://github.com/and2carvalho/contexto-para-agentes-de-ia",
  },
  {
    kind: "Software de pesquisa · Zenodo · 2026",
    title: "(D, δ): a two-feature signature for memory-access traces",
    description:
      "Assinatura de duas variáveis para detectar degradação de desempenho no mesmo código sem calibração por classe. Implementações TypeScript e Python reproduzem os resultados, com validação pré-registrada e análise de robustez.",
    date: "7 out. 2026 · versão v0.1.0",
    doi: "10.5281/zenodo.23198655",
    href: "https://doi.org/10.5281/zenodo.23198655",
    codeHref: "https://github.com/and2carvalho/memory-access-signature",
  },
];

export const experiences: Experience[] = [
  {
    date: "jan/2025 – dez/2026",
    role: "Full-Stack Engineer",
    company: "Beezoo Labs — Plataforma SaaS de fidelidade e comércio digital",
    highlights: [
      "Vitrines digitais: serviço em Go e frontend mobile-first, com políticas de preços e enriquecimento de catálogo por eventos NATS.",
      "Aplicativos white-label para consumidores e parceiros, com Flutter, campanhas, integração Eventim e autenticação biométrica.",
      "Configuração de aplicativos por cliente em arquitetura de microsserviços, com gRPC, NATS e PostgreSQL.",
      "Extração de chaves de notas fiscais com OCR; uma adaptação do projeto está disponível no GitHub.",
    ],
    tech: ["Go", "Python", "gRPC", "NATS", "PostgreSQL", "React", "Flutter", "Docker"],
  },
  {
    date: "mai/2022 – dez/2024",
    role: "Software Engineer",
    company: "Hubsell — Plataforma de integração para e-commerce",
    highlights: [
      "Seller Center: frontend e integrações para operações em Mercado Livre, Amazon, Shopee e outros marketplaces.",
      "Funcionalidades de PDV e Shopping Assistant para operações de venda.",
      "Integrações de pagamentos com PagarMe e PinPag no painel do vendedor.",
      "Desempenho de dashboards e painéis de vendas: busca com Elasticsearch e cache no cliente com React Query.",
      "Aplicativo Android e iOS desenvolvido com Expo.",
    ],
    tech: ["React", "Next.js", "Node.js", "MongoDB", "ElasticSearch", "Zustand", "React Query", "Expo", "Firebase"],
  },
  {
    date: "dez/2020 – mai/2022",
    role: "Full-Stack Developer",
    company: "3 UP Tech — 3Ponto, plataforma de gestão financeira (app mobile + dashboard web)",
    highlights: [
      "Produto financeiro: app React Native e dashboard React, dos requisitos à entrega em produção.",
      "Serviços backend em microsserviços com Node.js, Express e PostgreSQL.",
      "Migrações e integrações com sistemas legados.",
      "Liderança de frontend: funcionalidades, correções e desempenho.",
    ],
    tech: ["React", "React Native", "Node.js", "Express", "PostgreSQL", "Microsserviços"],
  },
  {
    date: "2016 – 2019",
    role: "Consultor Freelance — Dados & Sistemas de Gestão",
    company: "Upwork",
    highlights: [
      "Domínio de negócio em Administração aplicado a dados/BI: pipelines ETL, dashboards Power BI e automação de modelos de dados com SQL e Python.",
      "Implementação de ERP (Odoo/OpenERP) com workflows de negócio e automações — modelagem de processo virando código.",
      "Transição de análise de negócios para construção de sistemas de dados em produção, com foco em help desk e operações.",
    ],
    tech: ["Python", "SQL", "Power BI", "PostgreSQL", "MySQL", "Odoo"],
  },
];

export const education: EducationItem[] = [
  {
    degree: "Mestrado em Ciência da Computação — em curso",
    institution: "Universidade Federal de Uberlândia (PPGCO/UFU)",
    period: "2026 – atual",
    highlights: [
      "Linha aplicada: sistemas de IA, automação de agentes e observabilidade de software, unindo experimentos reprodutíveis à engenharia de produção.",
      "Pesquisa publicada: representações mínimas de traços de execução para observabilidade. A assinatura (D, δ) detecta degradação de O(n log n) para O(n²) no mesmo código, sem calibração por classe.",
      "Método: hipóteses pré-registradas e implementações independentes em TypeScript e Python que reproduzem os resultados via CI.",
      "Livro-texto publicado: Contexto para Agentes de IA, sobre como projetar e avaliar o contexto de sistemas baseados em LLMs, com ênfase em RAG, memória, autoridade, orquestração e avaliação.",
    ],
    links: [
      { label: "Livro · DOI 10.5281/zenodo.23476445", href: "https://doi.org/10.5281/zenodo.23476445" },
      { label: "GitHub: contexto-para-agentes-de-ia", href: "https://github.com/and2carvalho/contexto-para-agentes-de-ia" },
      { label: "Pesquisa · DOI 10.5281/zenodo.23198655", href: "https://doi.org/10.5281/zenodo.23198655" },
      { label: "GitHub: memory-access-signature", href: "https://github.com/and2carvalho/memory-access-signature" },
    ],
  },
  {
    degree: "Graduação em Administração",
    institution: "União de Faculdades Metropolitanas de Maringá",
    period: "2016",
  },
];

export const languages: Language[] = [
  { language: "Português", level: "Nativo" },
  {
    language: "Inglês",
    level: "C2 Proficient — certificado EF SET",
    link: { label: "cert.efset.org/en/Eukv37", href: "https://cert.efset.org/en/Eukv37" },
  },
];

export const skillGroups: SkillGroup[] = [
  { title: "Aplicações de IA e pesquisa", tags: ["Agentes", "RAG", "Engenharia de contexto", "MCP", "LangChain", "LangGraph", "Langfuse", "Vercel AI SDK", "OCR", "Python", "TypeScript"] },
  { title: "Backend e dados", tags: ["Go", "Python", "Node.js", "gRPC", "REST", "NATS", "PostgreSQL", "MongoDB", "Elasticsearch", "Docker"] },
  { title: "Frontend e mobile", tags: ["React", "Next.js", "TypeScript", "Flutter", "React Native", "Expo"] },
  { title: "Integrações", tags: ["Mercado Livre", "Amazon", "Shopee", "PagarMe", "Eventim"] },
];

export type ShowcaseProject = {
  id: string;
  title: string;
  description: string;
  descriptionEn?: string;
  longDescription: string;
  longDescriptionEn?: string;
  tech: string[];
  techEn?: string[];
  contribution?: string;
  contributionEn?: string;
  marketTools: string[];
  codeUrl?: string;
  imageUrl?: string;
  siteUrl?: string;
  demoUrl?: string;
  caseDetail?: string;
  caseDetailEn?: string;
  imageCaption?: string;
  imageCaptionEn?: string;
  status: "live" | "reference" | "in-progress";
  category: "authority" | "governed-commit" | "transparency" | "agent-room" | "ocr";
};

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: "carimbo", title: "carimbó", category: "agent-room", status: "reference",
    description: "Plataforma para explorar e comparar coberturas de notícias, reunir fontes e conectar agentes de IA por MCP.",
    descriptionEn: "A platform for exploring and comparing news coverage, bringing sources together and connecting AI agents through MCP.",
    longDescription: "Produto web para investigação e comparação de notícias.", contribution: "Projeto pessoal: desenvolvimento da aplicação web, integração de fontes e ferramentas MCP.", contributionEn: "Personal project: web application development, source integrations and MCP tools.", caseDetail: "Reúne manchetes por tema, apresenta a evolução da cobertura e oferece ferramentas MCP para investigar com agentes de IA.", caseDetailEn: "Groups headlines by topic, shows coverage over time and offers MCP tools for investigation with AI agents.", imageCaption: "Comparação pública de cobertura", imageCaptionEn: "Public coverage comparison", tech: ["TypeScript", "MCP", "APIs", "Web"], marketTools: [], imageUrl: "/projects/carimbo.png", siteUrl: "https://carimbo.seifprotocol.com/",
  },
  {
    id: "diva", title: "Diva", category: "agent-room", status: "reference",
    description: "Assistente de WhatsApp para apoiar a rotina administrativa de profissionais de psicologia, com agenda e encaminhamento para atendimento humano.",
    descriptionEn: "A WhatsApp assistant designed to support administrative workflows for psychology practices, including scheduling and human escalation.",
    longDescription: "Aplicação de agentes e automação para atendimento administrativo.", contribution: "Projeto pessoal: desenvolvimento fullstack, integração de mensagens e fluxos de agentes.", contributionEn: "Personal project: full-stack development, messaging integration and agent workflows.", caseDetail: "O projeto integra conversas, agenda e ferramentas de atendimento; situações sensíveis são encaminhadas para uma pessoa.", caseDetailEn: "The project brings together conversations, scheduling and administrative tools, with sensitive situations routed to a person.", imageCaption: "Página pública com conversa ilustrativa", imageCaptionEn: "Public page with an illustrative conversation", tech: ["TypeScript", "Next.js", "PostgreSQL", "Agentes de IA"], techEn: ["TypeScript", "Next.js", "PostgreSQL", "AI agents"], marketTools: [], imageUrl: "/projects/diva.png", siteUrl: "https://diva.seifprotocol.com/",
  },
  {
    id: "vigilia", title: "Vigília", category: "transparency", status: "reference",
    description: "Ferramenta para acompanhar alterações em páginas da web, preservar versões e consultar registros verificáveis.",
    descriptionEn: "A tool for tracking changes to web pages, preserving versions and viewing verifiable records.",
    longDescription: "Monitoramento de páginas e registro de evidências.", contribution: "Projeto pessoal: aplicação web, monitoramento de mudanças e verificação de registros.", contributionEn: "Personal project: web application, change monitoring and record verification.", caseDetail: "Compara versões e apresenta alterações; a demonstração usa uma página fictícia e permite examinar os arquivos de verificação.", caseDetailEn: "Compares versions and highlights changes; the demonstration uses a fictional page and provides verification files.", imageCaption: "Demonstração com dados fictícios", imageCaptionEn: "Demonstration with fictional data", demoUrl: "https://vigilia.seifprotocol.com/demonstracao", tech: ["TypeScript", "MCP", "Criptografia", "Web"], techEn: ["TypeScript", "MCP", "Cryptography", "Web"], marketTools: [], imageUrl: "/projects/vigilia.png", siteUrl: "https://vigilia.seifprotocol.com/",
  },
  {
    id: "invoice-ocr", title: "Invoice OCR", category: "ocr", status: "reference",
    description: "Extração de chaves de notas fiscais brasileiras com QR Code, OCR e validação, sinalizando casos incertos para revisão.",
    descriptionEn: "Extracts Brazilian invoice access keys using QR decoding, OCR and validation, flagging uncertain cases for review.",
    longDescription: "Adaptação pública de um projeto de extração de documentos fiscais.", tech: ["Python", "Tesseract", "PaddleOCR"], marketTools: [], codeUrl: "https://github.com/and2carvalho/invoice-ocr",
  },
  {
    id: "seif", title: "SEIF", category: "authority", status: "reference",
    description: "Uma experiência digital para explorar a criação e o contexto de agentes de IA. Projeto ligado à minha pesquisa em engenharia de software e IA.",
    descriptionEn: "A digital experience for exploring the creation and context of AI agents, connected to my research in software engineering and AI.",
    longDescription: "Projeto de pesquisa aplicado a sistemas de IA.", tech: ["Aplicações de IA", "Engenharia de contexto", "Web"], techEn: ["AI applications", "Context engineering", "Web"], marketTools: [], imageUrl: "/projects/seif.png", siteUrl: "https://seifprotocol.com/",
  },
];
