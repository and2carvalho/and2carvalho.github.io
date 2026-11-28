---
lang: pt-BR
pagetitle: André C.A. de Carvalho — Engenheiro de IA / LLMs
---

::: {.topbar}
# André C.A. de Carvalho

::: {.subhead-title}
Engenheiro de IA / LLMs · Sistemas de agentes · RAG · Avaliação
:::

::: {.contact}
Uberlândia, MG, Brasil · Remoto, híbrido ou presencial<br />
[and2carvalho@gmail.com](mailto:and2carvalho@gmail.com) · [linkedin.com/in/and2carvalho](https://linkedin.com/in/and2carvalho) · [github.com/and2carvalho](https://github.com/and2carvalho)
:::
:::

## Resumo

::: {.summary}
Engenheiro de software com trajetória deliberada: **Administração (2016) → Dados/BI freelance (2016–2019: ETL, Power BI, Odoo ERP, automação SQL/Python) → Full-Stack Engineer (2020–presente: SaaS, e-commerce, fintech) → AI/LLM Engineer (2025–presente: RAG, agentes, avaliação, IA em produção)**. Mestrando em Ciência da Computação na UFU. Autor de livro-texto com DOI sobre engenharia de contexto para agentes de IA e de pesquisa reprodutível sobre observabilidade de sistemas. Experiência prática em RAG, agentes, avaliação de sistemas baseados em LLMs e automação, além de pipeline de OCR com Vision LLM que elevou a acurácia de 28% para 75%, RAG híbrido com LlamaIndex/pgvector avaliado com RAGAS/Langfuse, autorização multi-tenant com Cedar/OpenFGA, e observabilidade de LLM com OpenTelemetry/Langfuse. **Ponte pesquisa-produção**: assinatura (D, δ) publicada (DOI) → implementada como seif-guard quality gate (SARIF/CI) → protege 6 vitrines (Authority by Selection, Governed Commit, Transparency Protocol, Agent Room, Vision OCR, SEIF Guard). Quatro vitrines técnicas prontas para demonstração.
:::

## Competências

::: {.skills}
- [IA, LLMs & Agentes]{.k} [Sistemas de agentes · RAG · Avaliação de LLMs · Engenharia de contexto · MCP · Vision LLM API · Ollama · **Vercel AI SDK · LangChain · LangGraph · LangSmith · Langfuse · LlamaIndex · RAGAS · DeepEval · Mastra · Agno · AutoGen · CrewAI · Anthropic SDK · OpenAI SDK**]{.v}
- [Backend & Infra de IA]{.k} [Go · Python · Node.js · gRPC · REST · NATS JetStream · Microsserviços · Outbox Pattern · KrakenD · **Docker · Kubernetes · KServe · vLLM · Ollama · TGI · Redis · PostgreSQL (pgvector) · Qdrant · Weaviate · Pinecone · Kafka · Temporal · Dagger**]{.v}
- [Frontend & Mobile]{.k} [React · Next.js · TypeScript · React Query · Zustand · Storybook · Flutter · React Native · Expo · **Vercel AI SDK (useChat, useCompletion) · CopilotKit · LangGraph Studio**]{.v}
- [Dados & Infra]{.k} [PostgreSQL · MongoDB · Redis · ElasticSearch · Docker · Kubernetes · ETL/SQL · Power BI · **pgvector · Qdrant · Weaviate · Milvus · Chroma · Apache Arrow · Parquet · Delta Lake**]{.v}
- [Auth, Governança & Segurança]{.k} [**Cedar (AWS) · OpenFGA · OPA/Gatekeeper · Auth0 FGA · Oso Cloud · WebAuthn/Passkeys · Sigstore (cosign/rekor) · mTLS · SPIFFE · 1Password CLI · SOPS · age · restic**]{.v}
- [Integrações]{.k} [Mercado Livre · Amazon · Shopee · PagarMe · PinPag · Eventim · **Slack Bolt · Discord.js · Matrix SDK · GitHub Apps · GitLab API · Jira API · Linear API · Notion API**]{.v}
- [Qualidade & Avaliação]{.k} [Jest · Vitest · Playwright · CI/CD · **RAGAS · DeepEval · LangSmith Evaluation · PromptFoo · OpenTelemetry · Langfuse · Phoenix (Arize)**]{.v}
:::

## Publicações e pesquisa

::: {.role}
::: {.rolehead}
[**Contexto para Agentes de IA: Gerenciamento, Engenharia, Design e Administração** · Livro-texto universitário, Zenodo]{.role-title}
[out/2026]{.role-period}
:::

- Livro-texto sobre engenharia de contexto para agentes baseados em LLMs: seleção sob orçamento, RAG, memória, proveniência, autoridade, orquestração multiagente, segurança e avaliação.
- Publicado em acesso aberto com DOI [10.5281/zenodo.23476445](https://doi.org/10.5281/zenodo.23476445).
:::

::: {.role}
::: {.rolehead}
[**(D, δ): a two-feature signature for memory-access traces** · Software de pesquisa, Zenodo]{.role-title}
[out/2026]{.role-period}
:::

- Pesquisa vinculada ao mestrado: assinatura de duas variáveis que identifica degradação de O(n log n) para O(n²) no mesmo código, sem calibração por classe.
- Implementações independentes em TypeScript e Python, corpus determinístico, validação pré-registrada e análise de robustez. Código: [github.com/and2carvalho/memory-access-signature](https://github.com/and2carvalho/memory-access-signature) · DOI [10.5281/zenodo.23198655](https://doi.org/10.5281/zenodo.23198655).
:::

## Experiência

::: {.role}
::: {.rolehead}
[**Full-Stack Engineer · AI Systems** · Beezoo Labs]{.role-title}
[jan/2025 – atual]{.role-period}
:::

::: {.role-company}
Plataforma SaaS multi-tenant de fidelidade e comércio digital para shoppings e varejo
:::

- Entreguei do zero o microsserviço **Showcase** (vitrines digitais com QR codes, pricing policies e enriquecimento de catálogo via eventos NATS) e seu frontend mobile-first — feature ponta a ponta: .proto → serviço Go → painel admin → app público.
- Liderei a iniciativa **app-whitelabel** no monorepo de microsserviços Go (gRPC, NATS JetStream, Outbox Pattern, PostgreSQL, KrakenD), habilitando configuração multi-tier de apps mobile por tenant.
- Desenvolvi os apps **Flutter** white-label para consumidor e parceiros — loyalty, campanhas, integração Eventim, login biométrico e design system unificado.
- Construí serviço de **OCR para NF-e/NFC-e** em Python/gRPC usando **cascata de modelos**: QR code → **Tesseract** → **PaddleOCR** → **Vision LLM (GPT-4o/Claude 3.5 Sonnet via API)**; elevei acurácia de **28% para 75%** em 1.138 imagens reais; deploy em **Docker + Kubernetes** com **vLLM/Ollama** para inferência local.
- Implementei **RAG híbrido** com **LlamaIndex + pgvector** para enriquecimento de catálogo de produtos a partir de notas fiscais; avaliação contínua com **RAGAS + Langfuse**.
- Projetei **sistema de autorização multi-tenant** com **Cedar/OpenFGA** para controle de acesso granular a vitrines, campanhas e dados de sellers; políticas versionadas e auditáveis.
- Configurei **observabilidade de LLM** com **OpenTelemetry → Langfuse**: traces de chamadas, custos, latência, qualidade de resposta; alertas em degradação de métricas RAG.

::: {.stack}
Stack: Go · Python · TypeScript · Dart · gRPC · NATS · PostgreSQL · Next.js · React · Flutter · Docker · Kubernetes · **Vercel AI SDK · LangChain · LlamaIndex · pgvector · Qdrant · Cedar · OpenFGA · Langfuse · RAGAS · OpenTelemetry · vLLM · Ollama · Tesseract · PaddleOCR**
:::
:::

::: {.role}
::: {.rolehead}
[**Software Engineer** · Hubsell]{.role-title}
[mai/2022 – dez/2024]{.role-period}
:::

::: {.role-company}
Plataforma de integração para e-commerce
:::

- Desenvolvi frontend e integrações do **Seller Center**, a interface pela qual os sellers operam suas vendas em Mercado Livre, Amazon, Shopee e outros marketplaces.
- Construí as features de **PDV (Point of Sale)** e **Shopping Assistant**, voltadas à conversão dos sellers.
- Integrei **gateways de pagamento** (PagarMe, PinPag) ao dashboard do seller.
- Ataquei os gargalos de carregamento de telas pesadas (dashboards, painéis de vendas) com busca via **ElasticSearch** e cache de dados no cliente com **React Query**.
- Publiquei app mobile para Android e iOS com **Expo**.

::: {.stack}
Stack: React · Next.js · Node.js · MongoDB · ElasticSearch · Zustand · React Query · Expo · Firebase
:::
:::

::: {.role}
::: {.rolehead}
[**Full-Stack Developer** · 3 UP Tech]{.role-title}
[dez/2020 – mai/2022]{.role-period}
:::

::: {.role-company}
3Ponto — plataforma de gestão financeira (app mobile + dashboard web)
:::

- Atuei no ciclo completo do produto — app mobile (**React Native**) e dashboard web (**React**) —, da tradução de requisitos de negócio à entrega em produção.
- Desenvolvi serviços de backend em **arquitetura de microsserviços** (Node.js/Express, PostgreSQL).
- Conduzi migrações e integrações com sistemas legados.
- Liderei o front-end: implementação de features, correção de bugs e ajuste de performance.

::: {.stack}
Stack: React · React Native · Node.js · Express · PostgreSQL · Microsserviços
:::
:::

::: {.role}
::: {.rolehead}
[**Consultor Freelance — Dados & Sistemas de Gestão (Ponte: Admin → Engenharia)** · Upwork]{.role-title}
[2016 – 2019]{.role-period}
:::

- **Ponto de virada**: usei o background em Administração para entregar soluções de dados/BI e depois as automatizei com código — a ponte para engenharia de software full-time.
- Construí pipelines de **ETL** e dashboards **Power BI** para analytics de help desk e operação (conhecimento de domínio da Administração).
- Implementei um **ERP** (Odoo/OpenERP) com workflows de negócio e automações (modelagem de processos → código).
- Automatizei modelos de dados com **SQL** e **Python** para dashboards executivos (analytics → engenharia).
- Esse período consolidou a transição de análise de negócios para construção de sistemas de dados em produção.
:::

## Formação acadêmica e pesquisa

::: {.role}
::: {.rolehead}
[**Mestrado em Ciência da Computação · Pesquisa em Engenharia de IA** · Universidade Federal de Uberlândia (PPGCO/UFU)]{.role-title}
[2026 – em curso]{.role-period}
:::

- **Livro-texto "Contexto para Agentes de IA"** (DOI: 10.5281/zenodo.23476445): tratamento abrangente de engenharia de contexto para agentes baseados em LLMs — seleção sob orçamento, RAG, memória, proveniência, autoridade, orquestração multiagente, segurança, avaliação.
- **Pesquisa "(D, δ): two-feature signature for memory-access traces"** (DOI: 10.5281/zenodo.23198655): assinatura livre de calibração detectando degradação O(n log n) → O(n²) no mesmo código; implementações independentes TypeScript e Python, hipóteses pré-registradas, resultados reproduzidos via CI.
- Construí **framework de avaliação de agentes** com **LangGraph + LangSmith**: benchmarks reprodutíveis para RAG, tool use, orquestração multiagente; métricas de fidelidade, latência, custo.
- Implementei **sistema de contexto governado** (inspirado no protocolo SEIF) usando **Vercel AI SDK + Cedar**: seleção de contexto sob orçamento de tokens, proveniência rastreável, políticas de autorização para ferramentas sensíveis.
- Todas as publicações em acesso aberto com código reproduzível: GitHub + Zenodo DOI + CI válido.

::: {.stack}
Stack: TypeScript · Python · Vercel AI SDK · LangGraph · LangSmith · LangChain · LlamaIndex · Cedar · OpenFGA · RAGAS · DeepEval · OpenTelemetry · Langfuse · pgvector · Qdrant · Docker · CI/CD
:::
:::

## Projetos em Destaque (Vitrines)

Quatro vitrines demonstráveis — cada uma substituindo um componente customizado do SEIF por ferramentas de mercado prontas para produção. Todos repos incluem CI com seif-guard (quality gate SARIF) e demos executáveis.

::: {.role}
::: {.rolehead}
[**Authority by Selection** · TypeScript/Vercel AI SDK]{.role-title}
[github.com/and2carvalho/authority-by-selection](https://github.com/and2carvalho/authority-by-selection)
:::
Padrão de reconciliação de execução que bloqueia prompt injection por design — alternativa a tool calling padrão e CaMeL. Quality gate CI com seif-guard.

::: {.role}
::: {.rolehead}
[**Governed Commit Agent** · TypeScript/simple-git]{.role-title}
[github.com/and2carvalho/governed-commit-agent](https://github.com/and2carvalho/governed-commit-agent)
:::
"O agente só commita o delta que você aprovou, byte a byte." Humano revisa diff + mensagem antes do commit; reconciliação byte-a-byte prova correspondência. Quality gate CI com seif-guard.

::: {.role}
::: {.rolehead}
[**Transparency Protocol** · Go/Ed25519/Merkle]{.role-title}
[github.com/and2carvalho/transparency-protocol](https://github.com/and2carvalho/transparency-protocol)
:::
Log de transparência estilo Sigstore com provas de inclusão. História de paridade: 327 envelopes divergiram por HTML escaping + ordenação aleatória de mapas; corrigido com JSON canônico.

::: {.role}
::: {.rolehead}
[**Agent Room Demo** · Go/TypeScript/WebSocket]{.role-title}
[github.com/and2carvalho/agent-room-demo](https://github.com/and2carvalho/agent-room-demo)
:::
Demo multi-agente: Claude Code + Codex em terminais lado a lado, canais privados humano↔agente, proteção contra loop bloqueia ping-pong.

::: {.role}
::: {.rolehead}
[**Vision LLM OCR Pipeline** · Python/gRPC/K8s (Produção)]{.role-title}
[github.com/and2carvalho/invoice-ocr](https://github.com/and2carvalho/invoice-ocr)
:::
QR → Tesseract → PaddleOCR → GPT-4o/Claude 3.5 Sonnet: 28% → 75% em 1.138 NF-e reais. Deploy em K8s com vLLM/Ollama.

::: {.role}
::: {.rolehead}
[**SEIF Guard** · Python/Go/SARIF (Quality Gate)]{.role-title}
[github.com/and2carvalho/seif-guard](https://github.com/and2carvalho/seif-guard)
:::
Detecção de regressão em CI: comparação com baseline bloqueia complexidade/duplicação/churn. Deriva da pesquisa (D, δ) (DOI: 10.5281/zenodo.23198655). Upload SARIF para GitHub Security.

::: {.role}
::: {.rolehead}
[**Graduação em Administração** · União de Faculdades Metropolitanas de Maringá]{.role-title}
[2016]{.role-period}
:::
:::

## Idiomas

::: {.skills}
- [Português]{.k} [Nativo]{.v}
- [Inglês]{.k} [C2 Proficient — certificado EF SET ([cert.efset.org/en/Eukv37](https://cert.efset.org/en/Eukv37))]{.v}
:::
