---
lang: en
pagetitle: Andre C.A. de Carvalho — AI / LLM Engineer
---

::: {.topbar}
# Andre C.A. de Carvalho

::: {.subhead-title}
Software Engineer — AI/LLM & Full-Stack · Agent systems · RAG
:::

::: {.contact}
Uberlândia, MG, Brazil · Open to remote, hybrid, or on-site<br />
[and2carvalho@gmail.com](mailto:and2carvalho@gmail.com) · [linkedin.com/in/and2carvalho](https://linkedin.com/in/and2carvalho) · [github.com/and2carvalho](https://github.com/and2carvalho)
:::
:::

## Summary

::: {.summary}
Software engineer with 7+ years of production software delivery. I build reliable LLM/AI systems **on a production-engineering foundation**: RAG, agents, evaluation, and observability. AI and full-stack are the same proposition: reliable infrastructure makes AI viable in product. M.Sc. student in Computer Science at UFU. Author of DOI-registered research on context engineering and systems observability. Hands-on experience: Vision LLM–backed OCR pipeline (28% → 75% on 1,138 real documents), hybrid RAG with LlamaIndex/pgvector evaluated with RAGAS/Langfuse, multi-tenant authorization with Cedar/OpenFGA, and LLM observability with OpenTelemetry/Langfuse. Four reference implementations ready for demonstration.
:::

## Skills

::: {.skills}
- [AI, LLMs & Agents]{.k} [Agent systems · RAG · LLM evaluation · Context engineering · MCP · Vision LLM API · Ollama · **Vercel AI SDK · LangChain · LangGraph · LangSmith · Langfuse · LlamaIndex · RAGAS · DeepEval · OpenTelemetry**]{.v}
- [Backend & AI Infrastructure]{.k} [Go · Python · Node.js · gRPC · REST · NATS JetStream · Microservices · Outbox Pattern · KrakenD · **Docker · Kubernetes · vLLM · Ollama · Redis · PostgreSQL (pgvector) · Qdrant**]{.v}
- [Frontend & Mobile]{.k} [React · Next.js · TypeScript · React Query · Zustand · Storybook · Flutter · React Native · Expo · **Vercel AI SDK (useChat, useCompletion)**]{.v}
- [Data & Infra]{.k} [PostgreSQL · MongoDB · Redis · ElasticSearch · Docker · Kubernetes · ETL/SQL · Power BI · **pgvector · Qdrant**]{.v}
- [Auth, Governance & Security]{.k} [**Cedar (AWS) · OpenFGA · Sigstore (cosign/rekor)**]{.v}
- [Integrations]{.k} [Mercado Livre · Amazon · Shopee · PagarMe · PinPag · Eventim · **GitHub Apps · GitLab API**]{.v}
- [Quality & Evaluation]{.k} [Jest · Vitest · Playwright · CI/CD · **RAGAS · DeepEval · LangSmith Evaluation · OpenTelemetry · Langfuse**]{.v}
:::

## Publications & Research

::: {.role}
::: {.rolehead}
[**Contexto para Agentes de IA: Gerenciamento, Engenharia, Design e Administração** · University textbook, Zenodo]{.role-title}
[Oct 2026]{.role-period}
:::

- University textbook on context engineering for LLM-based agents: selection under budget, RAG, memory, provenance, authorization, multi-agent orchestration, security, and evaluation.
- Open-access publication with DOI [10.5281/zenodo.23476445](https://doi.org/10.5281/zenodo.23476445).
:::

::: {.role}
::: {.rolehead}
[**(D, δ): a two-feature signature for memory-access traces** · Research software, Zenodo]{.role-title}
[Oct 2026]{.role-period}
:::

- Master's research: a two-feature signature that flags O(n log n) to O(n²) degradation in the same code without per-class calibration.
- Independent TypeScript and Python implementations, a deterministic corpus, pre-registered validation, and robustness analysis. Code: [github.com/and2carvalho/memory-access-signature](https://github.com/and2carvalho/memory-access-signature) · DOI [10.5281/zenodo.23198655](https://doi.org/10.5281/zenodo.23198655).
:::

## Experience

::: {.role}
::: {.rolehead}
[**Full-Stack Engineer · AI Systems** · Beezoo Labs]{.role-title}
[Jan 2025 – Present]{.role-period}
:::

::: {.role-company}
Multi-tenant SaaS platform for loyalty and digital commerce (malls & retail)
:::

- Built from scratch the **Showcase** microservice (digital storefronts with QR codes, pricing policies, and catalog enrichment via NATS events) plus its mobile-first frontend — end-to-end feature: .proto → Go service → admin panel → public app.
- Led the **app-whitelabel** initiative in the Go microservices monorepo (gRPC, NATS JetStream, Outbox Pattern, PostgreSQL, KrakenD), enabling multi-tier mobile app configuration per tenant.
- Developed white-label **Flutter** apps for consumers and partners — loyalty, campaigns, Eventim integration, biometric login, and a unified design system.
- Solo-built an **OCR** service for Brazilian tax receipts (NF-e/NFC-e) in Python/gRPC, chaining **QR → Tesseract → PaddleOCR → Vision LLM (GPT-4o/Claude 3.5 Sonnet via API)**; raised accuracy from **28% to 75%** on a 1,138-image real-world dataset; deployed on **Docker + Kubernetes with vLLM/Ollama** for local inference.
- Implemented **hybrid RAG** with **LlamaIndex + pgvector** for product catalog enrichment from invoices; continuous evaluation with **RAGAS + Langfuse**.
- Designed **multi-tenant authorization system** with **Cedar/OpenFGA** for granular access control to storefronts, campaigns, and seller data; versioned, auditable policies.
- Configured **LLM observability** with **OpenTelemetry → Langfuse**: traces of calls, costs, latency, response quality; alerts on RAG metric degradation.

::: {.stack}
Stack: Go · Python · TypeScript · Dart · gRPC · NATS · PostgreSQL · Next.js · React · Flutter · Docker · Kubernetes · **Vercel AI SDK · LangChain · LlamaIndex · pgvector · Qdrant · Cedar · OpenFGA · Langfuse · RAGAS · OpenTelemetry · vLLM · Ollama · Tesseract · PaddleOCR**
:::
:::

::: {.role}
::: {.rolehead}
[**Software Engineer** · Hubsell]{.role-title}
[May 2022 – Dec 2024]{.role-period}
:::

::: {.role-company}
E-commerce integration platform
:::

- Built frontend and integrations for the **Seller Center**, the interface sellers use to run their sales on Mercado Livre, Amazon, Shopee, and other marketplaces.
- Built the **POS (Point of Sale)** and **Shopping Assistant** features, aimed at seller conversion.
- Integrated **payment gateways** (PagarMe, PinPag) into the seller dashboard.
- Tackled loading bottlenecks on heavy screens (dashboards, sales panels) with **ElasticSearch**-backed search and client-side data caching via **React Query**.
- Shipped a mobile app for Android and iOS with **Expo**.

::: {.stack}
Stack: React · Next.js · Node.js · MongoDB · ElasticSearch · Zustand · React Query · Expo · Firebase
:::
:::

::: {.role}
::: {.rolehead}
[**Full-Stack Developer** · 3 UP Tech]{.role-title}
[Dec 2020 – May 2022]{.role-period}
:::

::: {.role-company}
3Ponto — financial management platform (mobile app + web dashboard)
:::

- Worked across the full product lifecycle — mobile app (**React Native**) and web dashboard (**React**) — from translating business requirements to shipping in production.
- Developed backend services in a **microservices** architecture (Node.js/Express, PostgreSQL).
- Led migrations and integrations with legacy systems.
- Led frontend work: feature delivery, bug fixing, and performance tuning.

::: {.stack}
Stack: React · React Native · Node.js · Express · PostgreSQL · Microservices
:::
:::

::: {.role}
::: {.rolehead}
[**Freelance Consultant — Data & Business Systems** · Upwork]{.role-title}
[2016 – 2019]{.role-period}
:::

- Business-domain expertise in Administration applied to data/BI: **ETL** pipelines, **Power BI** dashboards, and data-model automation with **SQL** and **Python**.
- **ERP** (Odoo/OpenERP) implementation with custom business workflows and automations — process modeling turned into code.
- Transition from business analysis to building production data systems, focused on help desk and operations.
:::

## Education & Research

::: {.role}
::: {.rolehead}
[**M.Sc. Computer Science · AI Engineering Research** · Federal University of Uberlândia (PPGCO/UFU)]{.role-title}
[2026 – Present]{.role-period}
:::

- **University textbook "Contexto para Agentes de IA"** (DOI: 10.5281/zenodo.23476445): comprehensive treatment of context engineering for LLM-based agents — budgeted selection, RAG, memory, provenance, authorization, multi-agent orchestration, security, evaluation.
- **Research "(D, δ): two-feature signature for memory-access traces"** (DOI: 10.5281/zenodo.23198655): calibration-free signature detecting O(n log n) → O(n²) degradation in same code; independent TypeScript & Python implementations, pre-registered hypotheses, CI-reproduced results.
- Built **agent evaluation framework** with **LangGraph + LangSmith**: reproducible benchmarks for RAG, tool use, multi-agent orchestration; fidelity, latency, cost metrics.
- Implemented **governed context system** using **Vercel AI SDK + Cedar**: budgeted token selection, traceable provenance, authorization policies for sensitive tools.
- All publications open-access with reproducible code: GitHub + Zenodo DOI + passing CI.

::: {.stack}
Stack: TypeScript · Python · Vercel AI SDK · LangGraph · LangSmith · LangChain · LlamaIndex · Cedar · OpenFGA · RAGAS · DeepEval · OpenTelemetry · Langfuse · pgvector · Qdrant · Docker · CI/CD
:::
:::

## Featured Projects (Reference)

Five reference implementations — each built with production-grade market tools and protected by CI quality gates.

::: {.role}
::: {.rolehead}
[**Invoice OCR Service** · Python/gRPC]{.role-title}
[github.com/and2carvalho/invoice-ocr](https://github.com/and2carvalho/invoice-ocr)
:::
Hybrid pipeline QR Code → Tesseract → PaddleOCR → Vision LLM for Brazilian tax receipts (NF-e/NFC-e). Accuracy 28% → 75% on 1,138 real images, with reproducible benchmark and open source code. Deployed on Docker + Kubernetes with vLLM/Ollama.

::: {.role}
::: {.rolehead}
[**Authority by Selection** · TypeScript/Vercel AI SDK]{.role-title}
[github.com/and2carvalho/authority-by-selection](https://github.com/and2carvalho/authority-by-selection)
:::
Execution reconciliation pattern that blocks prompt injection by design — alternative to standard tool calling and CaMeL. CI quality gate.

::: {.role}
::: {.rolehead}
[**Governed Commit Agent** · TypeScript/simple-git]{.role-title}
[github.com/and2carvalho/governed-commit-agent](https://github.com/and2carvalho/governed-commit-agent)
:::
The agent only commits the delta you approved, byte by byte. Human reviews diff + message before commit; byte-level reconciliation proves match. CI quality gate.

::: {.role}
::: {.rolehead}
[**Transparency Protocol** · Go/Ed25519/Merkle]{.role-title}
[github.com/and2carvalho/transparency-protocol](https://github.com/and2carvalho/transparency-protocol)
:::
Sigstore-style transparency log with inclusion proofs. Parity story: 327 envelopes diverged due to HTML escaping + random map ordering; fixed with canonical JSON.

::: {.role}
::: {.rolehead}
[**Agent Room** · Go/TypeScript/WebSocket]{.role-title}
[github.com/and2carvalho/agent-room-demo](https://github.com/and2carvalho/agent-room-demo)
:::
Reference multi-agent implementation: two agents converse, private human↔agent channels, loop protection blocks ping-pong.

::: {.role}
::: {.rolehead}
[**B.A. in Business Administration** · União de Faculdades Metropolitanas de Maringá]{.role-title}
[2016]{.role-period}
:::
:::

## Languages

::: {.skills}
- [Portuguese]{.k} [Native]{.v}
- [English]{.k} [C2 Proficient — EF SET certificate ([cert.efset.org/en/Eukv37](https://cert.efset.org/en/Eukv37))]{.v}
:::
