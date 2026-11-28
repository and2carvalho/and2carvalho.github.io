# Narrativa de entrevista — AI/LLM Engineer (Senior/Staff)

**André C.A. de Carvalho** — Full-Stack Engineer na Beezoo Labs (jan/2025–atual), mestrando em Ciência da Computação na UFU. Reposicionamento: engenharia de produção (7+ anos) → sistemas de IA confiáveis em produção (RAG, agentes, avaliação).

---

## 1. Pitch em 60 segundos (o fio condutor)

"Sou engenheiro de software com 7+ anos em produção (SaaS multi-tenant, e-commerce, fintech) e, desde 2025, estou reposicionado para AI/LLM Engineer. A ponte entre esses mundos é a minha pesquisa de mestrado na UFU: publiquei a assinatura (D, δ) — uma assinatura de duas features que detecta degradação de desempenho no mesmo código sem calibração (DOI no Zenodo). Transformei essa pesquisa num quality gate de CI, o seif-guard (SARIF/CI), que bloqueia regressões de complexidade, duplicação e churn. E validei o conceito em produção com seis vitrines: Authority by Selection, Governed Commit Agent, Transparency Protocol, Agent Room Demo, um pipeline OCR com Vision LLM (28% → 75% em 1.138 NF-e reais) e RAG híbrido com avaliação contínua. Cada vitrine substitui um componente customizado do SEIF por ferramentas de mercado (Vercel AI SDK, LangGraph, Cedar/OpenFGA, Sigstore-ideias, etc.), tudo protegido pelo seif-guard em CI."

Três atos, um fio: **pesquisa (DOI) → gate de qualidade (seif-guard) → vitrines protegidas em CI**.

---

## 2. Os três atos com provas

| Ato | Artefato | Prova | O que dizer na entrevista |
|-----|----------|-------|---------------------------|
| Pesquisa | (D, δ): two-feature signature for memory-access traces | DOI 10.5281/zenodo.23198655; implementações TS e Python; hipóteses pré-registradas; CI reproduz resultados | "Detecto degradação O(n log n) → O(n²) no mesmo código, sem calibração por classe, validadas em CI." |
| Gate | seif-guard (SARIF/CI) | CLI + dashboard; upload SARIF para GitHub Security; exit codes 0/1/2; deriva do (D, δ) | "Qualidade de código como gate de CI, não como opinião em PR." |
| Vitrines | 6 repos públicos | github.com/and2carvalho/{authority-by-selection, governed-commit-agent, transparency-protocol, agent-room-demo} + invoice-ocr + seif-guard; todos com CI | "Cada vitrine troca um componente SEIF customizado por stack de mercado e fica protegida pelo seif-guard." |

---

## 3. As quatro vitrines públicas — história para contar

**Authority by Selection (TS/Vercel AI SDK)**
- Padrão de reconciliação de execução que bloqueia prompt injection por design.
- Substitui `seif-agent-runtime` executionReconcile + authority model.
- Demo: ataque de prompt injection que o design bloqueia; CI gate com seif-guard.

**Governed Commit Agent (TS/simple-git/Vercel AI SDK)**
- "O agente só commita o delta que você aprovou, byte a byte." Humano revisa diff + mensagem; reconciliação byte-nível prova correspondência.
- Substitui governed commit + operações git do SEIF.
- Fácil de demonstrar em vídeo com Codex/Claude Code.

**Transparency Protocol (Go/Ed25519/Merkle)**
- Log de transparência estilo Sigstore com provas de inclusão.
- História de paridade: 327 envelopes divergiram por HTML escaping + ordenação aleatória de mapas; corrigido com JSON canônico.
- Substitui protocolo + log de evidências + provas do SEIF.

**Agent Room Demo (TS/WS/Vercel AI SDK)**
- Claude Code + Codex lado a lado, canais privados humano↔agente, proteção contra loop (ping-pong).
- Substitui sala/relay/daemon/identidade/delegação do SEIF.
- Vídeo demo de 3 minutos.

**Bônus (produção real):** Vision LLM OCR (28% → 75%, 1.138 imagens, K8s + vLLM/Ollama) e RAG híbrido LlamaIndex/pgvector + RAGAS/Langfuse, ambos na Beezoo Labs.

---

## 4. Perguntas prováveis e respostas

**Por que sair do full-stack para IA/LLM?**
"Não estou saindo, estou aplicando engenharia de produção a sistemas de IA. O que aprendi de microsserviços Go, gRPC, Kubernetes e CI se transfere diretamente para avaliação, observabilidade e governança de agentes. Meu mestrado e as DOIs formalizam essa transição."

**Como valida que um agente funciona?**
"RAGAS/Langfuse para RAG, LangSmith para benchmarks de agentes, assinatura (D, δ) para regressão de desempenho, seif-guard para regressão de código. Tudo com hipóteses pré-registradas e reprodução em CI."

**O que é seif-guard e por que importa?**
"É o quality gate que nasceu da minha pesquisa: assinatura de traços de execução → sinais de regressão → bloqueio em CI (SARIF). Protege seis vitrines e impede que 'funciona na minha máquina' chegue à produção."

**Qual o seu projeto mais orgulhoso?**
"O pipeline OCR híbrido: levamos acurácia de 28% para 75% em 1.138 notas fiscais reais com QR → Tesseract → PaddleOCR → Vision LLM, em produção no K8s. Métrica de negócio direta."

---

## 5. Objeções e como contornar

- "Pouca experiência vaga em IA em produção." → OCR em produção (K8s, vLLM/Ollama), RAG híbrido com avaliação contínua, observabilidade OpenTelemetry→Langfuse na Beezoo Labs.
- "Pesquisa acadêmica não é engenharia." → Ambas as publicações têm código aberto reproduzível em CI; o seif-guard é um produto de engenharia derivado da pesquisa.
- "Vitrines são demos, não produtos." → Quatro vitrines são substituições diretas de componentes SEIF com stack de mercado; duas (OCR, RAG) estão em produção hoje.

---

## 6. Links para levar na entrevista

- CV EN: /cv/andre-carvalho-developer.pdf · CV PT: /cv/andre-carvalho-desenvolvedor.pdf
- Portfolio: and2carvalho.github.io
- GitHub: github.com/and2carvalho
- DOI livro: 10.5281/zenodo.23476445 · DOI pesquisa: 10.5281/zenodo.23198655
- Vitrines: github.com/and2carvalho/authority-by-selection, governed-commit-agent, transparency-protocol, agent-room-demo, invoice-ocr, seif-guard
