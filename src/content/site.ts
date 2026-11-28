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
  role: "AI / LLM Engineer · Sistemas de agentes · RAG · Avaliação",
  location: "Uberlândia, MG, Brasil · Disponível para trabalho remoto global",
  valueProp:
    "Engenheiro de software com 7+ anos em produtos de produção. Hoje, construo sistemas de IA confiáveis em produção: aplicações LLM, RAG, agentes, avaliação contínua e automação — usando Vercel AI SDK, LangGraph, Langfuse, Cedar/OpenFGA, e infra Kubernetes. **Ponte pesquisa-produção**: assinatura (D, δ) publicada (DOI) → seif-guard quality gate (SARIF/CI) → protege 6 vitrines.",
  summary:
    "Mestrando em Ciência da Computação na UFU. Autor de livro-texto com DOI sobre engenharia de contexto para agentes de IA e de pesquisa reprodutível sobre observabilidade de sistemas. Experiência aplicada inclui: pipeline OCR com Vision LLM (28% → 75% em 1.138 imagens), RAG híbrido com LlamaIndex/pgvector avaliado com RAGAS/Langfuse, autorização multi-tenant com Cedar/OpenFGA, observabilidade LLM com OpenTelemetry/Langfuse. **Ponte pesquisa-produção**: assinatura (D, δ) publicada (DOI) → seif-guard quality gate (SARIF/CI) → protege 6 vitrines (Authority by Selection, Governed Commit, Transparency Protocol, Agent Room, Vision OCR, SEIF Guard). Quatro vitrines técnicas prontas para demonstração.",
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
    { label: "Quality Gates & CI", detail: "seif-guard (SARIF) · baseline comparison · GitHub Security" },
  ] satisfies ProofPill[],
  atAGlance: [
    { title: "Posicionamento", detail: "Engenharia de IA/LLMs com base forte em software de produção (7+ anos)." },
    { title: "Pesquisa atual", detail: "Mestrado em Ciência da Computação na UFU: IA systems, observabilidade, avaliação de agentes." },
    { title: "Autor publicado", detail: "Livro-texto DOI sobre engenharia de contexto para agentes de IA (RAG, memória, autoridade, orquestração)." },
    { title: "Entrega comprovada", detail: "OCR híbrido Vision LLM: 28% → 75% em 1.138 imagens reais; RAG + avaliação contínua em produção." },
    { title: "Ponte pesquisa→produção", detail: "(D, δ) DOI → seif-guard SARIF gate → 6 vitrines protegidas em CI." },
    { title: "Vitrines demonstráveis", detail: "Authority by Selection, Governed Commit, Transparency Protocol, Agent Room, Vision OCR, SEIF Guard." },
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
      "Entreguei do zero o microsserviço Showcase (vitrines digitais com QR codes, pricing policies e enriquecimento de catálogo via eventos NATS) e seu frontend mobile-first — feature ponta a ponta: .proto → serviço Go → painel admin → app público.",
      "Liderei a iniciativa app-whitelabel no monorepo de microsserviços Go (gRPC, NATS JetStream, Outbox Pattern, PostgreSQL, KrakenD), habilitando configuração multi-tier de apps mobile por tenant.",
      "Desenvolvi os apps Flutter white-label para consumidor e parceiros — loyalty, campanhas, integração Eventim, login biométrico e design system unificado.",
      "Construí serviço de OCR para NF-e/NFC-e em Python/gRPC usando cascata de modelos: QR code → Tesseract → PaddleOCR → Vision LLM (GPT-4o/Claude 3.5 Sonnet via API); elevei acurácia de 28% para 75% em 1.138 imagens reais; deploy em Docker + Kubernetes com vLLM/Ollama para inferência local.",
      "Implementei RAG híbrido com LlamaIndex + pgvector para enriquecimento de catálogo de produtos a partir de notas fiscais; avaliação contínua com RAGAS + Langfuse.",
      "Projetei sistema de autorização multi-tenant com Cedar/OpenFGA para controle de acesso granular a vitrines, campanhas e dados de sellers; políticas versionadas e auditáveis.",
      "Configurei observabilidade de LLM com OpenTelemetry → Langfuse: traces de chamadas, custos, latência, qualidade de resposta; alertas em degradação de métricas RAG.",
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
      "Implementei sistema de contexto governado (inspirado no SEIF) usando Vercel AI SDK + Cedar: seleção de contexto sob orçamento de tokens, proveniência rastreável, políticas de autorização para ferramentas sensíveis.",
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
    role: "Consultor Freelance — Dados & Sistemas de Gestão (Ponte: Admin → Engenharia)",
    company: "Upwork",
    highlights: [
      "Ponto de virada: usei background em Administração para entregar soluções de dados/BI e depois as automatizei com código — a ponte para engenharia de software full-time.",
      "Construí pipelines de ETL e dashboards Power BI para analytics de help desk e operação (conhecimento de domínio da Administração).",
      "Implementei um ERP (Odoo/OpenERP) com workflows de negócio e automações (modelagem de processos → código).",
      "Automatizei modelos de dados com SQL e Python para dashboards executivos (analytics → engenharia).",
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
    tags: ["Sistemas de agentes", "RAG", "Avaliação de LLMs", "Engenharia de contexto", "MCP", "Vision LLM via API", "Ollama",
      "Vercel AI SDK", "LangChain", "LangGraph", "LangSmith", "Langfuse",
      "LlamaIndex", "RAGAS", "DeepEval", "OpenTelemetry",
      "Mastra", "Agno", "AutoGen", "CrewAI",
      "Anthropic SDK", "OpenAI SDK", "Google GenAI SDK"],
  },
  {
    title: "Backend & Infra de IA",
    tags: ["Go", "Python", "Node.js", "gRPC", "REST", "NATS JetStream", "Microsserviços", "Outbox Pattern", "KrakenD",
      "Docker", "Kubernetes", "KServe", "vLLM", "Ollama", "TGI",
      "Redis", "PostgreSQL (pgvector)", "Qdrant", "Weaviate", "Pinecone",
      "Kafka", "NATS", "Temporal", "Dagger"],
  },
  {
    title: "Frontend & Mobile",
    tags: ["React", "Next.js", "TypeScript", "React Query", "Zustand", "Storybook", "Flutter", "React Native", "Expo",
      "Vercel AI SDK (useChat, useCompletion)", "CopilotKit", "LangGraph Studio"],
  },
  {
    title: "Dados & Infra",
    tags: ["PostgreSQL", "MongoDB", "Redis", "ElasticSearch", "Docker", "Kubernetes", "ETL/SQL", "Power BI",
      "pgvector", "Qdrant", "Weaviate", "Milvus", "Chroma",
      "Apache Arrow", "Parquet", "Delta Lake"],
  },
  {
    title: "Auth, Governança & Segurança",
    tags: ["Cedar (AWS)", "OpenFGA", "OPA/Gatekeeper", "Auth0 FGA", "Oso Cloud",
      "WebAuthn/Passkeys", "Sigstore (cosign/rekor)", "mTLS", "SPIFFE",
      "1Password CLI", "SOPS", "age", "restic"],
  },
  {
    title: "Integrações",
    tags: ["Mercado Livre", "Amazon", "Shopee", "PagarMe", "PinPag", "Eventim",
      "Slack Bolt", "Discord.js", "Matrix SDK", "GitHub Apps", "GitLab API",
      "Jira API", "Linear API", "Notion API"],
  },
  {
    title: "Qualidade & Avaliação",
    tags: ["Jest", "Vitest", "Playwright", "CI/CD",
      "RAGAS", "DeepEval", "LangSmith Evaluation", "PromptFoo",
      "OpenTelemetry", "Langfuse", "Phoenix (Arize)"],
  },
];

export type ShowcaseProject = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  marketTools: string[];
  seifEquivalent: string;
  demoUrl?: string;
  codeUrl?: string;
  videoUrl?: string;
  status: "live" | "demo-ready" | "in-progress";
  category: "authority" | "governed-commit" | "transparency" | "agent-room" | "rag-eval" | "ocr" | "authz" | "quality-gate";
};

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: "authority-by-selection",
    title: "Authority by Selection (TS)",
    description: "Execution reconciliation pattern that blocks prompt injection by design — alternative to standard tool calling and CaMeL.",
    longDescription: "Extracts the `executionReconcile` primitive from SEIF. Compares against standard tool calling and CaMeL approach. Includes a demonstrated prompt injection attack that the design blocks. Built with Vercel AI SDK + TypeScript. CI gate with seif-guard (SARIF + baseline) prevents regressions in complexity/duplication.",
    tech: ["TypeScript", "Vercel AI SDK", "Zod", "Vitest"],
    marketTools: ["Vercel AI SDK (tool calling)", "Zod (schema validation)", "Prompt injection defenses", "seif-guard (CI quality gate)"],
    seifEquivalent: "Substitui `seif-agent-runtime` executionReconcile + authority model",
    codeUrl: "https://github.com/and2carvalho/authority-by-selection",
    status: "demo-ready",
    category: "authority",
  },
  {
    id: "governed-commit-agent",
    title: "Governed Commit for Code Agents (TS)",
    description: "Agent only commits the exact byte-level delta you approved — demo with Codex/Claude Code.",
    longDescription: "After fixing the three bugs (removal handling, push verification, git filter diffs), published as a focused tool: 'the agent only commits the delta you approved, byte by byte.' Hot topic, easy to demo on video with Codex or Claude Code. CI gate with seif-guard ensures commit logic stays clean.",
    tech: ["TypeScript", "Node.js", "simple-git", "Vercel AI SDK"],
    marketTools: ["Vercel AI SDK", "simple-git", "GitHub CLI", "pre-commit hooks", "seif-guard (CI quality gate)"],
    seifEquivalent: "Substitui `seif-application` governed commit + `seif-core` git operations",
    codeUrl: "https://github.com/and2carvalho/governed-commit-agent",
    videoUrl: "https://youtube.com/...",
    status: "demo-ready",
    category: "governed-commit",
  },
  {
    id: "transparency-protocol",
    title: "Transparency Protocol & Inclusion Verifier (Go)",
    description: "Sigstore-style transparency log with inclusion proofs — parity stories: 327 envelopes diverged due to HTML escaping, random map ordering.",
    longDescription: "The `protocol` package with inclusion verifier. Parity stories (327 divergent envelopes due to HTML escaping, random map ordering) are great for interviews. Key fix: server-registered keys before publishing. Go 1.22+ canonical JSON for cross-language parity.",
    tech: ["Go", "Ed25519", "Merkle trees", "Sigstore concepts"],
    marketTools: ["Sigstore (cosign/rekor/fulcio)", "OpenTelemetry", "Rekor transparency log"],
    seifEquivalent: "Substitui `seif-core` protocol + evidence log + transparency proofs",
    codeUrl: "https://github.com/and2carvalho/transparency-protocol",
    status: "demo-ready",
    category: "transparency",
  },
  {
    id: "agent-room-demo",
    title: "Agent Room — Multi-Agent Comm Demo (Go/TS)",
    description: "3-min video: Claude Code + Codex in side-by-side terminals talking in the room, loop protection retaining ping-pong.",
    longDescription: "Demonstration (not full integration): two agents in a room, you speak privately with one, loop protection blocks ping-pong. Shows the differential without exposing code. Fix identity/injection items (X.6) before any external access.",
    tech: ["Go", "TypeScript", "WebSocket", "Ed25519", "PTY"],
    marketTools: ["LangGraph multi-agent", "Mastra agents", "Agno teams", "AutoGen", "WebSocket/Relay"],
    seifEquivalent: "Substitui sala do SEIF (room.jsonl, relay, daemon, identity, delegation)",
    videoUrl: "https://youtube.com/...",
    status: "demo-ready",
    category: "agent-room",
  },
  {
    id: "ocr-vision-llm",
    title: "Vision LLM OCR Pipeline (Production)",
    description: "QR → Tesseract → PaddleOCR → GPT-4o/Claude 3.5 Sonnet: 28% → 75% accuracy on 1,138 real NF-e/NFC-e images.",
    longDescription: "Production service at Beezoo Labs. Cascading fallback chain with Vision LLM as final arbiter. Deployed on Kubernetes with vLLM/Ollama for cost-controlled local inference. Continuous evaluation with RAGAS/Langfuse. Source: invoice-ocr repo.",
    tech: ["Python", "gRPC", "Docker", "Kubernetes", "vLLM", "Ollama"],
    marketTools: ["Tesseract", "PaddleOCR", "GPT-4o Vision", "Claude 3.5 Sonnet Vision", "vLLM", "Ollama", "RAGAS", "Langfuse", "OpenTelemetry"],
    seifEquivalent: "N/A — projeto de produção real",
    codeUrl: "https://github.com/and2carvalho/invoice-ocr",
    status: "live",
    category: "ocr",
  },
  {
    id: "rag-eval-production",
    title: "Hybrid RAG + Continuous Evaluation (Production)",
    description: "LlamaIndex + pgvector + Qdrant for catalog enrichment; RAGAS + Langfuse for continuous quality monitoring.",
    longDescription: "Product catalog enrichment from invoices using hybrid RAG (dense + sparse + keyword). Evaluation pipeline runs nightly: faithfulness, answer relevance, context precision. Alerts on metric drift.",
    tech: ["Python", "LlamaIndex", "pgvector", "Qdrant", "FastAPI"],
    marketTools: ["LlamaIndex", "LangChain", "pgvector", "Qdrant", "RAGAS", "DeepEval", "Langfuse", "LangSmith", "OpenTelemetry"],
    seifEquivalent: "Substitui context selection + projection do SEIF",
    status: "live",
    category: "rag-eval",
  },
  {
    id: "cedar-authz-multitenant",
    title: "Multi-Tenant Authorization with Cedar/OpenFGA",
    description: "Granular policies for storefronts, campaigns, seller data — versioned, auditable, policy-as-code.",
    longDescription: "Authorization layer replacing custom RBAC. Cedar policies stored in Git, validated in CI, deployed via OpenFGA. Supports hierarchical tenants, delegated admin, time-bound access.",
    tech: ["Go", "Cedar", "OpenFGA", "PostgreSQL", "KrakenD"],
    marketTools: ["Cedar (AWS)", "OpenFGA", "OPA/Gatekeeper", "Auth0 FGA", "Oso Cloud"],
    seifEquivalent: "Substitui motor de autorização próprio do SEIF",
    status: "live",
    category: "authz",
  },
  {
    id: "seif-guard",
    title: "SEIF Guard — Regression Detection in CI (Python/Go)",
    description: "SARIF-based quality gate: baseline comparison blocks complexity/duplication/churn regressions. Derives from (D, δ) research paper (DOI).",
    longDescription: "CLI + web dashboard for code regression detection. Integrates in CI as SARIF upload to GitHub Security. Baseline comparison with exit codes 0/1/2. Detects: decision complexity, nesting, long functions, import cycles, method concentration, Git churn. Research bridge: (D, δ) two-feature signature for memory-access traces (DOI: 10.5281/zenodo.23198655) → instrumented execution traces → regression signals.",
    tech: ["Python", "Go", "Docker", "SARIF", "GitHub Actions"],
    marketTools: ["GitHub Code Scanning (SARIF)", "Docker", "GitHub Actions", "seif-guard (custom)"],
    seifEquivalent: "Produto próprio — pesquisa (D, δ) aplicada a quality gates",
    codeUrl: "https://github.com/and2carvalho/seif-guard",
    status: "live",
    category: "quality-gate",
  },
];
