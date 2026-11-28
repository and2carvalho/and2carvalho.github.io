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

export const site = {
  brand: "and2carvalho",
  name: "Andre C.A. de Carvalho",
  role: "Engenheiro de Software — IA/LLM & Full-Stack · Sistemas de agentes · RAG",
  eyebrow:
    "Engenheiro de software com 7+ anos. IA/LLM e full-stack em uma mesma trilha: a camada de engenharia que torna a IA viável no produto.",
  location: "Uberlândia, MG, Brasil",
  valueProp:
    "7+ anos de software entregue. Construo a camada de engenharia que torna IA/LLM viável no produto — RAG, agentes, avaliação contínua e automação — sobre a base full-stack que entrega. Stack: Vercel AI SDK, LangGraph, Langfuse, Cedar/OpenFGA e infra Kubernetes.",
  summary:
    "Engenheiro de software com 7+ anos em produção. Mestrando em Ciência da Computação na UFU. Autor de livro-texto com DOI sobre engenharia de contexto para agentes de IA e de pesquisa reprodutível sobre observabilidade de sistemas. Experiência aplicada: pipeline OCR com Vision LLM (28% → 75% em 1.138 imagens), RAG híbrido com LlamaIndex/pgvector avaliado com RAGAS/Langfuse, autorização multi-tenant com Cedar/OpenFGA, observabilidade LLM com OpenTelemetry/Langfuse. Quatro implementações de referência prontas para demonstração.",
  links: {
    github: "https://github.com/and2carvalho",
    linkedin: "https://linkedin.com/in/and2carvalho",
    email: "and2carvalho@gmail.com",
    cvPt: "/cv/andre-carvalho-desenvolvedor.pdf",
    cvEn: "/cv/andre-carvalho-developer.pdf",
  },
  metrics: [
    { label: "Engenharia em produção", value: "7+ anos" },
    { label: "OCR com Vision LLM", value: "28% → 75%" },
    { label: "Publicações com DOI", value: "2" },
  ] satisfies Metric[],
  proofPills: [
    { label: "Agentes & contexto", detail: "RAG · seleção sob orçamento · governança · Vercel AI SDK · LangGraph" },
    { label: "IA em produção", detail: "Vision LLM · Python · gRPC · Kubernetes · vLLM · Ollama · Langfuse" },
    { label: "Pesquisa reprodutível", detail: "TypeScript · Python · pré-registro · CI · DOI publications" },
    { label: "Avaliação & Observabilidade de IA", detail: "RAGAS · DeepEval · LangSmith · OpenTelemetry · Phoenix" },
  ] satisfies ProofPill[],
  atAGlance: [
    { title: "Posicionamento", detail: "Engenheiro de Software — IA/LLM & Full-Stack: duas trilhas, mesma entrega. Infra de produção confiável torna a IA viável em produto (7+ anos)." },
    { title: "Pesquisa atual", detail: "Mestrado em Ciência da Computação na UFU: sistemas de IA, observabilidade e avaliação de agentes." },
    { title: "Autor publicado", detail: "Livro-texto DOI sobre engenharia de contexto para agentes de IA (RAG, memória, autoridade, orquestração)." },
    { title: "Entrega comprovada", detail: "OCR híbrido Vision LLM: 28% → 75% em 1.138 imagens reais; RAG + avaliação contínua em produção." },
    { title: "Implementações de referência", detail: "Authority by Selection, Governed Commit, Transparency Protocol, Agent Room." },
  ] satisfies AtAGlanceItem[],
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
    date: "jan/2025 – atual",
    role: "Full-Stack Engineer · AI Systems",
    company: "Beezoo Labs — Plataforma SaaS multi-tenant de fidelidade e comércio digital para shoppings e varejo",
    highlights: [
      "Construí serviço de OCR para NF-e/NFC-e em Python/gRPC usando cascata de modelos: QR code → Tesseract → PaddleOCR → Vision LLM (GPT-4o/Claude 3.5 Sonnet via API); elevei acurácia de 28% para 75% em 1.138 imagens reais; deploy em Docker + Kubernetes com vLLM/Ollama para inferência local. Código aberto: github.com/and2carvalho/invoice-ocr.",
      "Implementei RAG híbrido com LlamaIndex + pgvector para enriquecimento de catálogo de produtos a partir de notas fiscais; avaliação contínua com RAGAS + Langfuse.",
      "Projetei sistema de autorização multi-tenant com Cedar/OpenFGA para controle de acesso granular a vitrines, campanhas e dados de sellers; políticas versionadas e auditáveis.",
      "Configurei observabilidade de LLM com OpenTelemetry → Langfuse: traces de chamadas, custos, latência, qualidade de resposta; alertas em degradação de métricas RAG.",
      "Entreguei do zero o microsserviço Showcase (vitrines digitais com QR codes, políticas de preços e enriquecimento de catálogo via eventos NATS) e seu frontend mobile-first — feature ponta a ponta: .proto → serviço Go → painel admin → app público.",
      "Liderei a iniciativa app-whitelabel no monorepo de microsserviços Go (gRPC, NATS JetStream, Outbox Pattern, PostgreSQL, KrakenD), habilitando configuração multi-tier de apps mobile por tenant.",
      "Desenvolvi os apps Flutter white-label para consumidor e parceiros — loyalty, campanhas, integração Eventim, login biométrico e design system unificado.",
    ],
    tech: ["Go", "Python", "TypeScript", "Dart", "gRPC", "NATS", "PostgreSQL", "Next.js", "React", "Flutter", "Docker", "Kubernetes", "Vercel AI SDK", "LangChain", "LlamaIndex", "pgvector", "Qdrant", "Cedar", "OpenFGA", "Langfuse", "RAGAS", "OpenTelemetry", "vLLM", "Ollama", "Tesseract", "PaddleOCR"],
  },
  {
    date: "2026 – atual",
    role: "Mestrando em Ciência da Computação · Pesquisa em Engenharia de IA",
    company: "PPGCO/UFU — Universidade Federal de Uberlândia",
    highlights: [
      "Livro-texto 'Contexto para Agentes de IA' (DOI: 10.5281/zenodo.23476445): fundamentos, algoritmos e sistemas para gerenciamento, engenharia, design e administração do contexto de agentes baseados em LLMs — cobre seleção sob orçamento, RAG, memória, proveniência, autoridade, orquestração multiagente, segurança e avaliação.",
      "Pesquisa publicada '(D, δ): two-feature signature for memory-access traces' (DOI: 10.5281/zenodo.23198655): assinatura calibração-livre que detecta degradação O(n log n) → O(n²) no mesmo código; implementações independentes TypeScript e Python reproduzem resultados via CI com hipóteses pré-registradas.",
      "Desenvolvi framework de avaliação de agentes com LangGraph + LangSmith: benchmarks reprodutíveis para RAG, tool use, multi-agent orchestration; métricas de fidelidade, latência, custo.",
      "Implementei sistema de contexto governado usando Vercel AI SDK + Cedar: seleção de contexto sob orçamento de tokens, proveniência rastreável, políticas de autorização para ferramentas sensíveis.",
      "Publicações abertas com código reproduzível: GitHub + Zenodo DOI + CI válido.",
    ],
    tech: ["TypeScript", "Python", "Vercel AI SDK", "LangGraph", "LangSmith", "LangChain", "LlamaIndex", "Cedar", "OpenFGA", "RAGAS", "DeepEval", "OpenTelemetry", "Langfuse", "pgvector", "Qdrant", "Docker", "CI/CD"],
  },
  {
    date: "mai/2022 – dez/2024",
    role: "Software Engineer",
    company: "Hubsell — Plataforma de integração para e-commerce",
    highlights: [
      "Desenvolvi frontend e integrações do Seller Center, a interface pela qual os sellers operam suas vendas em Mercado Livre, Amazon, Shopee e outros marketplaces.",
      "Construí as features de PDV (Point of Sale) e Shopping Assistant, voltadas à conversão dos sellers.",
      "Integrei gateways de pagamento (PagarMe, PinPag) ao dashboard do seller.",
      "Ataquei os gargalos de carregamento de telas pesadas (dashboards, painéis de vendas) com busca via ElasticSearch e cache de dados no cliente com React Query.",
      "Publiquei app mobile para Android e iOS com Expo.",
    ],
    tech: ["React", "Next.js", "Node.js", "MongoDB", "ElasticSearch", "Zustand", "React Query", "Expo", "Firebase"],
  },
  {
    date: "dez/2020 – mai/2022",
    role: "Full-Stack Developer",
    company: "3 UP Tech — 3Ponto, plataforma de gestão financeira (app mobile + dashboard web)",
    highlights: [
      "Atuei no ciclo completo do produto — app mobile (React Native) e dashboard web (React) —, da tradução de requisitos de negócio à entrega em produção.",
      "Desenvolvi serviços de backend em arquitetura de microsserviços (Node.js/Express, PostgreSQL).",
      "Conduzi migrações e integrações com sistemas legados.",
      "Liderei o front-end: implementação de features, correção de bugs e ajuste de performance.",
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
  {
    title: "IA, LLMs & Agentes",
    tags: ["Sistemas de agentes", "RAG", "Engenharia de contexto", "Avaliação de LLMs", "Vercel AI SDK", "LangGraph", "LlamaIndex",
      "LangChain", "LangSmith", "Langfuse", "RAGAS", "DeepEval", "MCP", "Vision LLM via API", "Ollama", "OpenTelemetry"],
  },
  {
    title: "Backend & Infra de IA",
    tags: ["Go", "Python", "gRPC", "NATS JetStream", "Microsserviços", "Outbox Pattern", "KrakenD",
      "Docker", "Kubernetes", "vLLM", "Ollama",
      "Redis", "PostgreSQL (pgvector)", "Qdrant", "Node.js", "REST"],
  },
  {
    title: "Frontend & Mobile",
    tags: ["React", "Next.js", "TypeScript", "Flutter", "React Native", "Expo",
      "React Query", "Zustand", "Vercel AI SDK (useChat, useCompletion)"],
  },
  {
    title: "Dados & Infra",
    tags: ["PostgreSQL", "pgvector", "Qdrant", "MongoDB", "Redis", "ElasticSearch", "Docker", "Kubernetes",
      "ETL/SQL", "Power BI"],
  },
  {
    title: "Auth, Governança & Segurança",
    tags: ["Cedar (AWS)", "OpenFGA", "Sigstore (cosign/rekor)"],
  },
  {
    title: "Integrações",
    tags: ["Mercado Livre", "Amazon", "Shopee", "PagarMe", "PinPag", "Eventim",
      "GitHub Apps", "GitLab API"],
  },
  {
    title: "Qualidade & Avaliação",
    tags: ["RAGAS", "DeepEval", "LangSmith Evaluation", "OpenTelemetry", "Langfuse",
      "Jest", "Vitest", "Playwright", "CI/CD"],
  },
];

export type ShowcaseProject = {
  id: string;
  title: string;
  description: string;
  descriptionEn?: string;
  longDescription: string;
  longDescriptionEn?: string;
  tech: string[];
  marketTools: string[];
  codeUrl?: string;
  status: "live" | "reference" | "in-progress";
  category: "authority" | "governed-commit" | "transparency" | "agent-room" | "ocr";
};

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: "authority-by-selection",
    title: "Authority by Selection (TS)",
    description: "Padrão de reconciliação de execução que bloqueia prompt injection por design — alternativa ao tool calling padrão e ao CaMeL.",
    descriptionEn: "Execution reconciliation pattern that blocks prompt injection by design — alternative to standard tool calling and CaMeL.",
    longDescription: "Extrai o primitive `executionReconcile`. Compara contra tool calling padrão e a abordagem CaMeL. Inclui um ataque de prompt injection demonstrado que o design bloqueia. Construído com Vercel AI SDK + TypeScript. Quality gate de CI impede regressões de complexidade/duplicação.",
    tech: ["TypeScript", "Vercel AI SDK", "Zod", "Vitest"],
    marketTools: ["Vercel AI SDK (tool calling)", "Zod (schema validation)", "Prompt injection defenses"],
    codeUrl: "https://github.com/and2carvalho/authority-by-selection",
    status: "reference",
    category: "authority",
  },
  {
    id: "governed-commit-agent",
    title: "Governed Commit for Code Agents (TS)",
    description: "O agente commita apenas o delta de nível de byte que você aprovou — implementação de referência para agentes de código.",
    descriptionEn: "The agent commits only the byte-level delta you approved — reference implementation for code agents.",
    longDescription: "Após corrigir os três bugs (remoção, verificação de push, diffs de git filter), publicado como ferramenta focada: 'o agente commita apenas o delta aprovado, byte a byte.' Tema atual. Quality gate de CI mantém a lógica de commit limpa.",
    tech: ["TypeScript", "Node.js", "simple-git", "Vercel AI SDK"],
    marketTools: ["Vercel AI SDK", "simple-git", "GitHub CLI", "pre-commit hooks"],
    codeUrl: "https://github.com/and2carvalho/governed-commit-agent",
    status: "reference",
    category: "governed-commit",
  },
  {
    id: "transparency-protocol",
    title: "Transparency Protocol & Inclusion Verifier (Go)",
    description: "Log de transparência estilo Sigstore com provas de inclusão — história de paridade: 327 envelopes divergiram por escape de HTML e ordenação aleatória de mapas.",
    descriptionEn: "Sigstore-style transparency log with inclusion proofs — parity story: 327 envelopes diverged due to HTML escaping and random map ordering.",
    longDescription: "Pacote `protocol` com verificador de inclusão. História de paridade (327 envelopes divergentes por escape de HTML e ordenação aleatória de mapas), excelente para entrevistas. Correção-chave: chaves registradas no servidor antes de publicar. JSON canônico Go 1.22+ para paridade entre linguagens.",
    tech: ["Go", "Ed25519", "Merkle trees", "Sigstore concepts"],
    marketTools: ["Sigstore (cosign/rekor/fulcio)", "OpenTelemetry", "Rekor transparency log"],
    codeUrl: "https://github.com/and2carvalho/transparency-protocol",
    status: "reference",
    category: "transparency",
  },
  {
    id: "agent-room-demo",
    title: "Agent Room — Multi-Agent Comm (Go/TS)",
    description: "Comunicação multi-agente em sala — dois agentes conversam, canais privados humano↔agente, proteção contra loop bloqueia ping-pong.",
    descriptionEn: "Multi-agent room communication — two agents converse, private human↔agent channels, loop protection blocks ping-pong.",
    longDescription: "Implementação de referência: dois agentes em uma sala, você fala privadamente com cada um, proteção contra loop bloqueia ping-pong. Mostra o diferencial sem expor o código-base.",
    tech: ["Go", "TypeScript", "WebSocket", "Ed25519", "PTY"],
    marketTools: ["LangGraph multi-agent", "Mastra agents", "Agno teams", "AutoGen", "WebSocket/Relay"],
    codeUrl: "https://github.com/and2carvalho/agent-room-demo",
    status: "reference",
    category: "agent-room",
  },
  {
    id: "invoice-ocr-service",
    title: "Invoice OCR Service (NF-e/NFC-e)",
    description: "Serviço de extração de chave de acesso de notas fiscais brasileiras com pipeline híbrido QR Code → Tesseract → PaddleOCR → Vision LLM. Acurácia de 28% → 75% em 1.138 imagens reais, com benchmark reproduzível e código aberto.",
    descriptionEn: "Invoice OCR service for Brazilian tax receipts (NF-e/NFC-e) with hybrid pipeline QR Code → Tesseract → PaddleOCR → Vision LLM. Accuracy 28% → 75% on 1,138 real images, with reproducible benchmark and open source code.",
    longDescription: "Microsserviço Python/gRPC para extração de chave de acesso de 44 dígitos de notas fiscais. Pipeline híbrido com QR Code como prioridade (~99%+) e OCR como fallback. Inclui benchmark com 1.138 imagens reais, validação Modulo 11, pre-processamento de imagem (deskew, denoise, CLAHE) e deploy em Docker/Kubernetes. Código aberto com dataset sintético para reprodução dos resultados.",
    longDescriptionEn: "Python/gRPC microservice for extracting 44-digit access keys from Brazilian tax invoices. Hybrid pipeline with QR Code priority (~99%+) and OCR fallback. Includes benchmark on 1,138 real images, Modulo 11 validation, image preprocessing (deskew, denoise, CLAHE), and Docker/Kubernetes deployment. Open source with synthetic dataset to reproduce results.",
    tech: ["Python", "gRPC", "Tesseract", "PaddleOCR", "OpenCV", "Docker", "Kubernetes"],
    marketTools: ["Tesseract OCR", "PaddleOCR", "Vision LLM API", "Docker", "Kubernetes", "vLLM", "Ollama"],
    codeUrl: "https://github.com/and2carvalho/invoice-ocr",
    status: "live",
    category: "ocr",
  },
];
