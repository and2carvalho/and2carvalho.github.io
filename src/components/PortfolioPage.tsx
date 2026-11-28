import { LocaleClient } from "@/components/LocaleClient";
import { NavClient } from "@/components/NavClient";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import {
  education as ptEducation,
  experiences as ptExperiences,
  languages as ptLanguages,
  publications as ptPublications,
  showcaseProjects,
  site as ptSite,
  skillGroups as ptSkillGroups,
  type AtAGlanceItem,
  type EducationItem,
  type Experience,
  type Language,
  type Metric,
  type ProofPill,
  type Publication,
  type ShowcaseProject,
  type SkillGroup,
} from "@/content/site";

type Locale = "pt" | "en";

type PortfolioData = {
  eyebrow: string;
  heroName: string;
  site: typeof ptSite;
  metrics: Metric[];
  proofPills: ProofPill[];
  atAGlance: AtAGlanceItem[];
  publications: Publication[];
  experiences: Experience[];
  education: EducationItem[];
  languages: Language[];
  skillGroups: SkillGroup[];
  showcaseProjects: ShowcaseProject[];
  nav: { research: string; experience: string; skills: string; contact: string; showcase: string };
  copy: {
    researchKicker: string;
    researchTitle: string;
    researchIntro: string;
    publication: string;
    code: string;
    experienceTitle: string;
    experienceIntro: string;
    educationTitle: string;
    educationIntro: string;
    languagesTitle: string;
    skillsTitle: string;
    skillsIntro: string;
    contactTitle: string;
    contactIntro: string;
    contactAction: string;
    researchAction: string;
    cvPt: string;
    cvEn: string;
    featureKicker: string;
    featureAction: string;
    glanceTitle: string;
    metricsLabel: string;
    showcaseTitle: string;
    showcaseIntro: string;
  };
};

const sharedLinks = ptSite.links;

const enData: PortfolioData = {
  eyebrow: "Target roles: AI/LLM Engineer (agents, RAG, evaluation) · Software Engineer Full-Stack — two tracks, same delivery: AI made viable in product on production engineering",
  heroName: "André Carvalho",
  site: {
    ...ptSite,
    eyebrow: "Target roles: AI/LLM Engineer (agents, RAG, evaluation) · Software Engineer Full-Stack — two tracks, same delivery: AI made viable in product on production engineering",
    role: "Software Engineer — AI/LLM & Full-Stack · Agent systems · RAG",
    location: "Uberlândia, Brazil",
    valueProp:
      "Software engineer with 7+ years of production delivery. I build reliable LLM/AI systems **on a production-engineering foundation**: applications, RAG, agents, evaluation, and automation — using Vercel AI SDK, LangGraph, Langfuse, Cedar/OpenFGA, and Kubernetes. AI and full-stack are the same proposition: **reliable infrastructure makes AI viable in product**. **Research-to-production bridge**: published (D, δ) signature (DOI) → CI quality gate → protected reference implementations.",
    summary:
      "M.Sc. student in Computer Science at UFU and author of DOI-registered research on context engineering and systems observability. Applied experience: Vision LLM OCR pipeline (28% → 75% on 1,138 real images), hybrid RAG with LlamaIndex/pgvector evaluated with RAGAS/Langfuse, multi-tenant authorization with Cedar/OpenFGA, and LLM observability with OpenTelemetry/Langfuse. Four reference implementations ready for demonstration.",
  },
  metrics: [
    { label: "Production engineering", value: "7+ years" },
    { label: "Vision LLM OCR", value: "28% → 75%" },
    { label: "DOI publications", value: "2" },
  ],
  proofPills: [
    { label: "Agents & context", detail: "RAG · budgeted retrieval · governance" },
    { label: "Production AI", detail: "Vision LLM · Python · gRPC · Kubernetes · full-stack" },
    { label: "Reproducible research", detail: "TypeScript · Python · preregistration · CI · DOI" },
  ],
  atAGlance: [
    { title: "Positioning", detail: "Software Engineer — AI/LLM & Full-Stack: two tracks, same delivery. Production-grade infrastructure makes AI viable in product (7+ years)." },
    { title: "Current research", detail: "M.Sc. in Computer Science at UFU — AI systems, observability, and agent evaluation." },
    { title: "Published author", detail: "DOI-registered university textbook on context engineering for AI agents." },
    { title: "Proven delivery", detail: "Hybrid Vision LLM OCR: 28% → 75% on 1,138 real images; RAG + continuous evaluation in production." },
    { title: "Reference implementations", detail: "Authority by Selection, Governed Commit, Transparency Protocol, Agent Room." },
  ],
  publications: [
    {
      kind: "University textbook · Zenodo · 2026",
      title: "Contexto para Agentes de IA",
      description:
        "A university textbook on context engineering for LLM-based agents, spanning budgeted selection, RAG, memory, provenance, authorization, multi-agent orchestration, security, and evaluation.",
      date: "19 Oct 2026",
      doi: "10.5281/zenodo.23476445",
      href: "https://doi.org/10.5281/zenodo.23476445",
      codeHref: "https://github.com/and2carvalho/contexto-para-agentes-de-ia",
    },
    {
      kind: "Research software · Zenodo · 2026",
      title: "(D, δ): a two-feature signature for memory-access traces",
      description:
        "A calibration-free, two-feature signature that flags performance degradation in the same code. Independent TypeScript and Python implementations reproduce results under CI, with preregistered validation and robustness analysis.",
      date: "7 Oct 2026 · v0.1.0",
      doi: "10.5281/zenodo.23198655",
      href: "https://doi.org/10.5281/zenodo.23198655",
      codeHref: "https://github.com/and2carvalho/memory-access-signature",
    },
  ],
  experiences: [
    {
      date: "Jan 2025 – Present",
      role: "Full-Stack Engineer",
      company: "Beezoo Labs — Multi-tenant loyalty and digital-commerce SaaS for malls and retail",
      highlights: [
        "Delivered the Showcase microservice from scratch (digital storefronts with QR codes, pricing policies, and catalog enrichment via NATS events) and its mobile-first frontend — end-to-end feature: .proto → Go service → admin panel → public app.",
        "Led the app-whitelabel initiative in the Go microservices monorepo (gRPC, NATS JetStream, Outbox Pattern, PostgreSQL, KrakenD), enabling multi-tier mobile app configuration per tenant.",
        "Developed white-label Flutter apps for consumers and partners — loyalty, campaigns, Eventim integration, biometric login, and a unified design system.",
        "Solo-built an OCR service for Brazilian tax receipts (NF-e/NFC-e) in Python/gRPC, chaining QR → Tesseract → PaddleOCR → Vision LLM (GPT-4o/Claude 3.5 Sonnet via API); raised accuracy from 28% to 75% on 1,138 real images; deployed on Docker + Kubernetes with vLLM/Ollama for local inference.",
        "Implemented hybrid RAG with LlamaIndex + pgvector for product catalog enrichment from invoices; continuous evaluation with RAGAS + Langfuse.",
        "Designed multi-tenant authorization system with Cedar/OpenFGA for granular access control to storefronts, campaigns, and seller data; versioned, auditable policies.",
        "Configured LLM observability with OpenTelemetry → Langfuse: traces of calls, costs, latency, response quality; alerts on RAG metric degradation.",
      ],
      tech: ["Go", "Python", "TypeScript", "Dart", "gRPC", "NATS", "PostgreSQL", "Next.js", "React", "Flutter", "Docker", "Kubernetes", "Vercel AI SDK", "LangChain", "LlamaIndex", "pgvector", "Qdrant", "Cedar", "OpenFGA", "Langfuse", "RAGAS", "OpenTelemetry", "vLLM", "Ollama", "Tesseract", "PaddleOCR"],
    },
    {
      date: "May 2022 – Dec 2024",
      role: "Software Engineer",
      company: "Hubsell — E-commerce integration platform",
      highlights: [
        "Built frontend and integrations for Seller Center, helping sellers operate on Mercado Livre, Amazon, Shopee, and other marketplaces.",
        "Built point-of-sale and shopping-assistant features, integrated payment gateways, and improved slow dashboards with ElasticSearch and React Query.",
        "Shipped a mobile application for Android and iOS using Expo.",
      ],
      tech: ["React", "Next.js", "Node.js", "MongoDB", "ElasticSearch", "Zustand", "React Query", "Expo", "Firebase"],
    },
    {
      date: "Dec 2020 – May 2022",
      role: "Full-Stack Developer",
      company: "3 UP Tech — 3Ponto financial-management platform",
      highlights: [
        "Worked across the React Native app and React web dashboard, from requirements through production delivery.",
        "Developed Node.js/Express microservices with PostgreSQL, migrations, and legacy-system integrations.",
      ],
      tech: ["React", "React Native", "Node.js", "Express", "PostgreSQL", "Microservices"],
    },
    {
      date: "2016 – 2019",
      role: "Freelance Consultant — Data & Business Systems",
      company: "Upwork",
      highlights: [
        "Business-domain expertise in Administration applied to data/BI: ETL pipelines, Power BI dashboards, and data-model automation with SQL and Python.",
        "Odoo/OpenERP implementation with custom business workflows and automations — process modeling turned into code.",
        "Transition from business analysis to building production data systems, focused on help desk and operations.",
      ],
      tech: ["Python", "SQL", "Power BI", "PostgreSQL", "MySQL", "Odoo"],
    },
  ],
  education: [
    {
      degree: "M.Sc. in Computer Science — in progress",
      institution: "Federal University of Uberlândia (PPGCO/UFU)",
      period: "2026 – Present",
      highlights: [
        "Applied research spanning AI systems, agent automation, and software observability, connecting reproducible research to production engineering.",
        "Published research on compact execution-trace signatures that flag O(n log n) to O(n²) degradation without per-class calibration.",
        "Methods include preregistered hypotheses and independent TypeScript and Python implementations reproduced in CI.",
        "Author of a DOI-registered university textbook on designing and evaluating LLM-based agent context, including RAG, memory, authorization, orchestration, and evaluation.",
      ],
      links: [
        { label: "Book · DOI 10.5281/zenodo.23476445", href: "https://doi.org/10.5281/zenodo.23476445" },
        { label: "GitHub: contexto-para-agentes-de-ia", href: "https://github.com/and2carvalho/contexto-para-agentes-de-ia" },
        { label: "Research · DOI 10.5281/zenodo.23198655", href: "https://doi.org/10.5281/zenodo.23198655" },
        { label: "GitHub: memory-access-signature", href: "https://github.com/and2carvalho/memory-access-signature" },
      ],
    },
    { degree: "B.A. in Business Administration", institution: "União de Faculdades Metropolitanas de Maringá", period: "2016" },
  ],
  languages: [
    { language: "Portuguese", level: "Native" },
    { language: "English", level: "C2 Proficient — EF SET certificate", link: { label: "cert.efset.org/en/Eukv37", href: "https://cert.efset.org/en/Eukv37" } },
  ],
  skillGroups: [
    { title: "AI, LLMs & Agents", tags: ["Agent systems", "RAG", "Context engineering", "LLM evaluation", "Vercel AI SDK", "LangGraph", "LlamaIndex", "LangChain", "LangSmith", "Langfuse", "RAGAS", "DeepEval", "MCP", "Vision LLM API", "Ollama", "OpenTelemetry"] },
    { title: "Backend & AI Infrastructure", tags: ["Go", "Python", "gRPC", "NATS JetStream", "Microservices", "Outbox Pattern", "KrakenD", "Docker", "Kubernetes", "vLLM", "Ollama", "Redis", "PostgreSQL (pgvector)", "Qdrant", "Node.js", "REST"] },
    { title: "Frontend & Mobile", tags: ["React", "Next.js", "TypeScript", "Flutter", "React Native", "Expo", "React Query", "Zustand", "Storybook", "Vercel AI SDK (useChat, useCompletion)"] },
    { title: "Data & Infrastructure", tags: ["PostgreSQL", "pgvector", "Qdrant", "MongoDB", "Redis", "ElasticSearch", "Docker", "Kubernetes", "ETL/SQL", "Power BI"] },
    { title: "Auth, Governance & Security", tags: ["Cedar (AWS)", "OpenFGA", "Sigstore (cosign/rekor)"] },
    { title: "Integrations", tags: ["Mercado Livre", "Amazon", "Shopee", "PagarMe", "PinPag", "Eventim", "GitHub Apps", "GitLab API"] },
    { title: "Quality & Evaluation", tags: ["RAGAS", "DeepEval", "LangSmith Evaluation", "OpenTelemetry", "Langfuse", "Jest", "Vitest", "Playwright", "CI/CD"] },
  ],
  showcaseProjects,
  nav: { research: "Research", experience: "Experience", skills: "Skills", contact: "Contact", showcase: "Showcase" },
  copy: {
    researchKicker: "PUBLISHED RESEARCH",
    researchTitle: "From production software to AI systems engineering",
    researchIntro: "This transition rests on production practice and verifiable research. These works show how I reason about and build AI systems, beyond a list of tools.",
    publication: "View publication and DOI ↗",
    code: "View code ↗",
    experienceTitle: "Experience",
    experienceIntro: "Where I have worked and what I have built.",
    educationTitle: "Academic background",
    educationIntro: "M.Sc. in Computer Science at UFU, with research focused on AI systems and observability.",
    languagesTitle: "Languages",
    skillsTitle: "Skills",
    skillsIntro: "Technologies and engineering practices I use to build products.",
    contactTitle: "Contact",
    contactIntro: "Open to collaboration and conversations about AI systems engineering.",
    contactAction: "Contact",
    researchAction: "Explore research",
    cvPt: "CV (PT)",
    cvEn: "Resume (EN)",
    featureKicker: "FEATURED PUBLICATION",
    featureAction: "Read on Zenodo ↗",
    glanceTitle: "At a glance",
    metricsLabel: "Key metrics",
    showcaseTitle: "Featured Projects",
    showcaseIntro: "Four demonstratable projects — each replacing a custom component with production-grade market tools. Research-to-production bridge: (D, δ) DOI → CI quality gate.",
  },
};

const ptData: PortfolioData = {
  eyebrow: "Vagas alvo: Engenheiro de IA/LLM (agentes, RAG, avaliação) · Software Engineer Full-Stack — duas trilhas, mesma entrega: IA viável em produto sobre engenharia de produção",
  heroName: "André Carvalho",
  site: ptSite,
  metrics: ptSite.metrics,
  proofPills: ptSite.proofPills,
  atAGlance: ptSite.atAGlance,
  publications: ptPublications,
  experiences: ptExperiences,
  education: ptEducation,
  languages: ptLanguages,
  skillGroups: ptSkillGroups,
  showcaseProjects,
  nav: { research: "Pesquisa", experience: "Experiência", skills: "Competências", contact: "Contato", showcase: "Vitrines" },
  copy: {
    researchKicker: "PESQUISA PUBLICADA",
    researchTitle: "Da engenharia de software à engenharia de sistemas de IA",
    researchIntro: "Minha transição é construída sobre prática de produção e pesquisa verificável. Estes trabalhos mostram como penso e construo sistemas de IA, não apenas quais ferramentas uso.",
    publication: "Ver publicação e DOI ↗",
    code: "Ver código ↗",
    experienceTitle: "Experiência",
    experienceIntro: "Onde trabalhei e o que construí.",
    educationTitle: "Formação acadêmica",
    educationIntro: "Mestrado em Ciência da Computação na UFU, com pesquisa orientada a sistemas de IA e observabilidade.",
    languagesTitle: "Idiomas",
    skillsTitle: "Competências",
    skillsIntro: "Tecnologias e práticas de engenharia com as quais construo produtos.",
    contactTitle: "Contato",
    contactIntro: "Aberto a colaboração e conversas sobre engenharia de sistemas de IA.",
    contactAction: "Contato",
    researchAction: "Explorar pesquisa",
    cvPt: "Baixar CV (PT)",
    cvEn: "Resume (EN)",
    featureKicker: "PUBLICAÇÃO EM DESTAQUE",
    featureAction: "Ler no Zenodo ↗",
    glanceTitle: "Em resumo",
    metricsLabel: "Indicadores principais",
    showcaseTitle: "Projetos em Destaque",
    showcaseIntro: "Quatro projetos demonstráveis — cada um substituindo um componente customizado por ferramentas de mercado prontas para produção. Ponte pesquisa-produção: (D, δ) DOI → quality gate de CI.",
  },
};

export function PortfolioPage({ locale }: { locale: Locale }) {
  const data = locale === "en" ? enData : ptData;
  const alternateHref = locale === "pt" ? "/en/" : "/pt/";
  const languageLabel = locale === "pt" ? "EN" : "PT";
  const featuredPublication = data.publications[0];

  return (
    <>
      <LocaleClient locale={locale} />
      <NavClient brand={data.site.brand} locale={locale} labels={data.nav} alternateHref={alternateHref} languageLabel={languageLabel} />
      <RevealOnScroll />
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-shell">
            <div className="hero-content">
              <div className="hero-text">
                <p className="hero-eyebrow">{data.eyebrow}</p>
                <h1 id="hero-title">{data.heroName}</h1>
                <p className="role">{data.site.role}</p>
                <p className="location">{data.site.location}</p>
                <p className="value-prop">{data.site.valueProp}</p>
                <div className="hero-links" aria-label={data.copy.contactTitle}>
                  <a href="#research" className="primary-btn">{data.copy.researchAction}</a>
                  <a href="#contact">{data.copy.contactAction}</a>
                  <a href={sharedLinks.cvPt} target="_blank" rel="noreferrer">{data.copy.cvPt}</a>
                  <a href={sharedLinks.cvEn} target="_blank" rel="noreferrer">{data.copy.cvEn}</a>
                </div>
              </div>
              <aside className="hero-aside" aria-label={data.copy.featureKicker}>
                <div className="feature-card">
                  <p className="feature-kicker">{data.copy.featureKicker}</p>
                  <h2>{featuredPublication.title}</h2>
                  <p>{featuredPublication.description}</p>
                  <div className="feature-doi">DOI {featuredPublication.doi}</div>
                  <a href={featuredPublication.href} target="_blank" rel="noreferrer">{data.copy.featureAction}</a>
                </div>
              </aside>
            </div>
            <div className="metrics" aria-label={data.copy.metricsLabel}>
              {data.metrics.map((metric) => (
                <div className="metric" key={metric.label}>
                  <div className="metric-label">{metric.label}</div>
                  <div className="metric-value">{metric.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="research" className="research-section" data-reveal>
          <div className="container">
            <div className="section-kicker">{data.copy.researchKicker}</div>
            <h2>{data.copy.researchTitle}</h2>
            <p className="section-subtitle research-intro">{data.copy.researchIntro}</p>
            <div className="publication-grid">
              {data.publications.map((publication, index) => (
                <article className="publication-card" key={publication.doi}>
                  <div className="publication-index" aria-hidden="true">0{index + 1}</div>
                  <div className="publication-kind">{publication.kind}</div>
                  <h3>{publication.title}</h3>
                  <p>{publication.description}</p>
                  <div className="publication-meta">{publication.date}</div>
                  <div className="publication-links">
                    <a href={publication.href} target="_blank" rel="noreferrer">{data.copy.publication}</a>
                    {publication.codeHref && <a href={publication.codeHref} target="_blank" rel="noreferrer">{data.copy.code}</a>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" data-reveal>
          <div className="container">
            <h2>{data.copy.experienceTitle}</h2>
            <p className="section-subtitle">{data.copy.experienceIntro}</p>
            <div className="exp-list">
              {data.experiences.map((experience) => (
                <article className="exp-item" key={`${experience.date}-${experience.role}`}>
                  <div className="exp-date">{experience.date}</div>
                  <div className="exp-body">
                    <h3>{experience.role}</h3>
                    <div className="company">{experience.company}</div>
                    <ul className="highlights">
                      {experience.highlights.map((highlight, index) => <li key={highlight} className={index === 0 ? "impact" : undefined}>{highlight}</li>)}
                    </ul>
                    <div className="tech">{experience.tech.map((technology) => <span key={technology}>{technology}</span>)}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="showcase" data-reveal>
          <div className="container">
            <h2>{data.copy.showcaseTitle}</h2>
            <p className="section-subtitle">{data.copy.showcaseIntro}</p>
            <div className="showcase-grid">
              {data.showcaseProjects.map((project) => (
                <article key={project.id} className="showcase-card">
                  <div className="showcase-category">{project.category}</div>
                  <h3>{project.title}</h3>
                  <p>{locale === "en" && project.descriptionEn ? project.descriptionEn : project.description}</p>
                  <div className="showcase-tech">
                    {project.tech.map((t) => <span key={t} className="tech-tag">{t}</span>)}
                  </div>
                  <div className="showcase-market-tools" title="Market tools applied">
                    <span className="label">Market tools:</span>
                    {project.marketTools.map((t) => <span key={t} className="market-tag">{t}</span>)}
                  </div>
                  <div className="showcase-links">
                    {project.codeUrl && <a href={project.codeUrl} target="_blank" rel="noreferrer">Code</a>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section-alt" data-reveal>
          <div className="container">
            <h2>{data.copy.educationTitle}</h2>
            <p className="section-subtitle">{data.copy.educationIntro}</p>
            <ul className="edu-list">
              {data.education.map((item) => (
                <li key={`${item.degree}-${item.institution}`} className="edu-item">
                  <div className="edu-degree">{item.degree}</div>
                  <div className="edu-meta">{item.institution} · {item.period}</div>
                  {item.highlights && <ul className="edu-highlights">{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}
                  {item.links && <div className="edu-links">{item.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>)}</div>}
                </li>
              ))}
            </ul>
            <h3 className="lang-title">{data.copy.languagesTitle}</h3>
            <ul className="lang-list">
              {data.languages.map((language) => (
                <li key={language.language}><strong>{language.language}</strong><span>{language.level}{language.link && <> · <a href={language.link.href} target="_blank" rel="noreferrer">{language.link.label}</a></>}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section id="skills" data-reveal>
          <div className="container">
            <h2>{data.copy.skillsTitle}</h2>
            <p className="section-subtitle">{data.copy.skillsIntro}</p>
            <div className="skills-grid">
              {data.skillGroups.map((group) => (
                <article className="skill-group" key={group.title}><h3>{group.title}</h3><div className="tags">{group.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" data-reveal>
          <div className="container">
            <h2>{data.copy.contactTitle}</h2>
            <p>{data.copy.contactIntro}</p>
            <div className="contact-links">
              <a href={`mailto:${sharedLinks.email}`}>{sharedLinks.email}</a>
              <a href={sharedLinks.cvPt} target="_blank" rel="noreferrer">{data.copy.cvPt}</a>
              <a href={sharedLinks.cvEn} target="_blank" rel="noreferrer">{data.copy.cvEn}</a>
              <a href={sharedLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={sharedLinks.github} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </section>
      </main>
      <footer><div className="container">© 2026 André Carvalho</div></footer>
    </>
  );
}
