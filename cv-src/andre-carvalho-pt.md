---
lang: pt-BR
pagetitle: André C.A. de Carvalho — Engenheiro de IA / LLMs
---

::: {.topbar}
# André C.A. de Carvalho

::: {.subhead-title}
Engenheiro de Software — IA/LLM & Full-Stack · Sistemas de agentes · RAG
:::

::: {.contact}
Uberlândia, MG, Brasil · Remoto, híbrido ou presencial<br />
[and2carvalho@gmail.com](mailto:and2carvalho@gmail.com) · [linkedin.com/in/and2carvalho](https://linkedin.com/in/and2carvalho) · [github.com/and2carvalho](https://github.com/and2carvalho)
:::
:::

## Resumo

::: {.summary}
Engenheiro de software com 7+ anos em produção. Construo sistemas de IA/LLM confiáveis **sobre uma base de engenharia de produção**: aplicações LLM, RAG, agentes, avaliação contínua e automação — usando Vercel AI SDK, LangGraph, Langfuse, Cedar/OpenFGA e infra Kubernetes. IA e full-stack são a mesma proposta: infra confiável torna a IA viável em produto. Mestrando em Ciência da Computação na UFU. Autor de livro-texto com DOI sobre engenharia de contexto para agentes de IA e de pesquisa reprodutível sobre observabilidade de sistemas. Experiência aplicada: pipeline OCR com Vision LLM (28% → 75% em 1.138 imagens), RAG híbrido com LlamaIndex/pgvector avaliado com RAGAS/Langfuse, autorização multi-tenant com Cedar/OpenFGA, observabilidade de LLM com OpenTelemetry/Langfuse. Quatro implementações de referência prontas para demonstração.
:::

## Competências

::: {.skills}
- [IA, LLMs & Agentes]{.k} [Sistemas de agentes · RAG · Avaliação de LLMs · Engenharia de contexto · MCP · Vision LLM API · Ollama · **Vercel AI SDK · LangChain · LangGraph · LangSmith · Langfuse · LlamaIndex · RAGAS · DeepEval · OpenTelemetry**]{.v}
- [Backend & Infra de IA]{.k} [Go · Python · Node.js · gRPC · REST · NATS JetStream · Microsserviços · Outbox Pattern · KrakenD · **Docker · Kubernetes · vLLM · Ollama · Redis · PostgreSQL (pgvector) · Qdrant**]{.v}
- [Frontend & Mobile]{.k} [React · Next.js · TypeScript · React Query · Zustand · Storybook · Flutter · React Native · Expo · **Vercel AI SDK (useChat, useCompletion)**]{.v}
- [Dados & Infra]{.k} [PostgreSQL · MongoDB · Redis · ElasticSearch · Docker · Kubernetes · ETL/SQL · Power BI · **pgvector · Qdrant**]{.v}
- [Auth, Governança & Segurança]{.k} [**Cedar (AWS) · OpenFGA · Sigstore (cosign/rekor)**]{.v}
- [Integrações]{.k} [Mercado Livre · Amazon · Shopee · PagarMe · PinPag · Eventim · **GitHub Apps · GitLab API**]{.v}
- [Qualidade & Avaliação]{.k} [Jest · Vitest · Playwright · CI/CD · **RAGAS · DeepEval · LangSmith Evaluation · OpenTelemetry · Langfuse**]{.v}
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

- Entreguei do zero o microsserviço **Showcase** (vitrines digitais com políticas de preços e enriquecimento de catálogo via eventos NATS) e seu frontend mobile-first — feature ponta a ponta: .proto → serviço Go → painel admin → app público.
- Liderei a iniciativa **app-whitelabel** no monorepo de microsserviços Go (gRPC, NATS JetStream, Outbox Pattern, PostgreSQL, KrakenD), habilitando configuração multi-tier de apps mobile por tenant.
- Desenvolvi os apps **Flutter** white-label para consumidor e parceiros — loyalty, campanhas, integração Eventim, login biométrico e design system unificado.- Construí serviço de **OCR para NF-e/NFC-e** em Python/gRPC usando **cascata de modelos**: QR code → **Tesseract** → **PaddleOCR** → **Vision LLM (GPT-4o/Claude 3.5 Sonnet via API)**; elevei acurácia de **28% para 75%** em 1.138 imagens reais; deploy em **Docker + Kubernetes** com **vLLM/Ollama** para inferência local.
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
[**Consultor Freelance — Dados & Sistemas de Gestão** · Upwork]{.role-title}
[2016 – 2019]{.role-period}
:::

- Domínio de negócio em Administração aplicado a dados/BI: pipelines **ETL**, dashboards **Power BI** e automação de modelos de dados com **SQL** e **Python**.
- Implementação de **ERP** (Odoo/OpenERP) com workflows de negócio e automações — modelagem de processo virando código.
- Transição de análise de negócios para construção de sistemas de dados em produção, com foco em help desk e operações.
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
- Implementei **sistema de contexto governado** usando **Vercel AI SDK + Cedar**: seleção de contexto sob orçamento de tokens, proveniência rastreável, políticas de autorização para ferramentas sensíveis.
- Todas as publicações em acesso aberto com código reproduzível: GitHub + Zenodo DOI + CI válido.

::: {.stack}
Stack: TypeScript · Python · Vercel AI SDK · LangGraph · LangSmith · LangChain · LlamaIndex · Cedar · OpenFGA · RAGAS · DeepEval · OpenTelemetry · Langfuse · pgvector · Qdrant · Docker · CI/CD
:::
:::

## Projetos em Destaque (Vitrines)

Cinco implementações de referência — cada uma construída com ferramentas de mercado prontas para produção e protegidas por quality gates de CI.

::: {.role}
::: {.rolehead}
[**Invoice OCR Service** · Python/gRPC]{.role-title}
[github.com/and2carvalho/invoice-ocr](https://github.com/and2carvalho/invoice-ocr)
:::
Pipeline híbrido QR Code → Tesseract → PaddleOCR → Vision LLM para notas fiscais brasileiras (NF-e/NFC-e). Acurácia de 28% para 75% em 1.138 imagens reais, com benchmark reproduzível e código aberto. Deploy em Docker + Kubernetes com vLLM/Ollama.

::: {.role}
::: {.rolehead}
[**Authority by Selection** · TypeScript/Vercel AI SDK]{.role-title}
[github.com/and2carvalho/authority-by-selection](https://github.com/and2carvalho/authority-by-selection)
:::
Padrão de reconciliação de execução que bloqueia prompt injection por design — alternativa ao tool calling padrão e ao CaMeL. Quality gate de CI.

::: {.role}
::: {.rolehead}
[**Governed Commit Agent** · TypeScript/simple-git]{.role-title}
[github.com/and2carvalho/governed-commit-agent](https://github.com/and2carvalho/governed-commit-agent)
:::
O agente commita apenas o delta aprovado, byte a byte. Humano revisa diff + mensagem antes do commit; reconciliação byte-a-byte prova correspondência. Quality gate de CI.

::: {.role}
::: {.rolehead}
[**Transparency Protocol** · Go/Ed25519/Merkle]{.role-title}
[github.com/and2carvalho/transparency-protocol](https://github.com/and2carvalho/transparency-protocol)
:::
Log de transparência estilo Sigstore com provas de inclusão. História de paridade: 327 envelopes divergiram por escape de HTML + ordenação aleatória de mapas; corrigido com JSON canônico.

::: {.role}
::: {.rolehead}
[**Agent Room** · Go/TypeScript/WebSocket]{.role-title}
[github.com/and2carvalho/agent-room-demo](https://github.com/and2carvalho/agent-room-demo)
:::
Implementação de referência multi-agente: dois agentes conversam, canais privados humano↔agente, proteção contra loop bloqueia ping-pong.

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
