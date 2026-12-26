import { LocaleClient } from "@/components/LocaleClient";
import { NavClient } from "@/components/NavClient";
import { PersonalSection } from "@/components/PersonalSection";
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
  type PersonalItem,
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
  personal: PersonalItem[];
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
  eyebrow: "Software, people and good ideas.",
  heroName: "André Carvalho",
  site: { ...ptSite, role: "Software Engineer · Full-stack & AI Applications", location: "Uberlândia, Brazil", valueProp: "I turn problems into digital products: web and mobile applications, backend services and AI experiments. I enjoy bringing careful engineering, curiosity and collaboration together.", summary: "Software engineer with experience in digital products, integrations and AI applications. Computer Science master's student at UFU." },
  metrics: [
    { label: "Technology experience", value: "7+ years" },
    { label: "Focus", value: "Full-stack + AI" },
    { label: "Education", value: "M.Sc. at UFU" },
  ],
  proofPills: [],
  atAGlance: [],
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
      date: "Jan 2025 – Dec 2026",
      role: "Full-Stack Engineer",
      company: "Beezoo Labs — Loyalty and digital commerce SaaS",
      highlights: [
        "Digital storefronts: Go service and mobile-first frontend, with pricing policies and event-driven catalog enrichment using NATS.",
        "White-label Flutter applications for consumers and partners, including campaigns, Eventim integration and biometric authentication.",
        "Tenant-specific application configuration in a microservices architecture using gRPC, NATS and PostgreSQL.",
        "Invoice access-key extraction with OCR; a public adaptation is available on GitHub.",
      ],
      tech: ["Go", "Python", "gRPC", "NATS", "PostgreSQL", "React", "Flutter", "Docker"],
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
    { title: "AI applications and research", tags: ["Agents", "RAG", "Context engineering", "MCP", "LangChain", "LangGraph", "Langfuse", "Vercel AI SDK", "OCR", "Python", "TypeScript"] },
    { title: "Backend and data", tags: ["Go", "Python", "Node.js", "gRPC", "REST", "NATS", "PostgreSQL", "MongoDB", "Elasticsearch", "Docker"] },
    { title: "Frontend and mobile", tags: ["React", "Next.js", "TypeScript", "Flutter", "React Native", "Expo"] },
    { title: "Integrations", tags: ["Mercado Livre", "Amazon", "Shopee", "PagarMe", "Eventim"] },
  ],
  showcaseProjects,
  nav: { research: "Research", experience: "Experience", skills: "Skills", contact: "Contact", showcase: "Showcase" },
  copy: {
    researchKicker: "PUBLISHED RESEARCH",
    researchTitle: "Software engineering and AI research",
    researchIntro: "Research and publications developed alongside my software engineering work.",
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
    contactIntro: "Open to full-stack and AI application engineering opportunities.",
    contactAction: "Contact",
    researchAction: "View projects",
    cvPt: "CV (PT)",
    cvEn: "Resume (EN)",
    featureKicker: "FEATURED PUBLICATION",
    featureAction: "Read on Zenodo ↗",
    glanceTitle: "At a glance",
    metricsLabel: "Key metrics",
    showcaseTitle: "Featured Projects",
    showcaseIntro: "A few ideas brought to life through product, research and code.",
  },
  personal: [
    { title: "Frequency", detail: "Harmony between the rhythm of the code and the rhythm of the project. Every line carries its own frequency.", icon: "frequency" },
    { title: "Wave", detail: "A current that switches off autopilot. Sea, sun, and the pause that lets the mind breathe.", icon: "wave" },
    { title: "Root", detail: "Earth, soil, and what grows without rush. What comes from the ground heals what the screen burns.", icon: "root" },
    { title: "Essence", detail: "More than syntax: purpose, connection, and what a terminal cannot measure.", icon: "essence" },
  ],
};

const ptData: PortfolioData = {
  eyebrow: "Software, pessoas e boas ideias.",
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
  personal: ptSite.personal,
  nav: { research: "Pesquisa", experience: "Experiência", skills: "Competências", contact: "Contato", showcase: "Projetos" },
  copy: {
    researchKicker: "PESQUISA PUBLICADA",
    researchTitle: "Engenharia de software e pesquisa em IA",
    researchIntro: "Pesquisa e publicações desenvolvidas em paralelo à minha atuação em engenharia de software.",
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
    contactIntro: "Aberto a oportunidades em desenvolvimento fullstack e aplicações de IA.",
    contactAction: "Contato",
    researchAction: "Ver projetos",
    cvPt: "Baixar CV (PT)",
    cvEn: "Resume (EN)",
    featureKicker: "PUBLICAÇÃO EM DESTAQUE",
    featureAction: "Ler no Zenodo ↗",
    glanceTitle: "Em resumo",
    metricsLabel: "Indicadores principais",
    showcaseTitle: "Projetos em Destaque",
    showcaseIntro: "Algumas ideias que ganharam forma em produto, pesquisa e código.",
  },
};

export function PortfolioPage({ locale }: { locale: Locale }) {
  const data = locale === "en" ? enData : ptData;
  const alternateHref = locale === "pt" ? "/en/" : "/pt/";
  const languageLabel = locale === "pt" ? "EN" : "PT";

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
                  <a href="#showcase" className="primary-btn">{data.copy.researchAction}</a>
                  <a href="#contact">{data.copy.contactAction}</a>
                </div>
              </div>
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
                  {project.imageUrl ? <div className="project-image"><img src={project.imageUrl} alt={locale === "pt" ? `Tela do projeto ${project.title}` : `${project.title} project screen`} loading="lazy" /></div> : <div className="project-image project-code" aria-hidden="true"><div><span>invoice-ocr</span><pre>{`$ invoice-ocr extract nota.jpg\n\n{\n  "method": "qr / ocr",\n  "requires_review": true\n}`}</pre></div></div>}
                  <div className="project-body">
                  {(locale === "en" ? project.imageCaptionEn : project.imageCaption) && <p className="project-caption">{locale === "en" ? project.imageCaptionEn : project.imageCaption}</p>}
                  <h3>{project.title}</h3>
                  <p>{locale === "en" && project.descriptionEn ? project.descriptionEn : project.description}</p>
                  {(locale === "en" ? project.caseDetailEn : project.caseDetail) && <p className="project-detail">{locale === "en" ? project.caseDetailEn : project.caseDetail}</p>}
                  {(locale === "en" ? project.contributionEn : project.contribution) && <p className="project-detail">{locale === "en" ? project.contributionEn : project.contribution}</p>}
                  <div className="showcase-tech">
                    {(locale === "en" && project.techEn ? project.techEn : project.tech).map((t) => <span key={t} className="tech-tag">{t}</span>)}
                  </div>
                  <div className="showcase-links">
                    {project.siteUrl && <a href={project.siteUrl} target="_blank" rel="noreferrer">{locale === "pt" ? "Visitar projeto" : "Visit project"}</a>}
                    {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">{locale === "pt" ? "Ver demonstração" : "View demonstration"}</a>}
                    {project.codeUrl && <a href={project.codeUrl} target="_blank" rel="noreferrer">{locale === "pt" ? "Ver repositório" : "View repository"}</a>}
                  </div>
                  </div>
                </article>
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

        <PersonalSection locale={locale} />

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
            <p><a href={locale === "pt" ? "/diagnostico-contexto-agente/" : "/ai-agent-context-audit/"}>{locale === "pt" ? "Diagnóstico de contexto para agentes de IA · piloto a R$ 2.500" : "AI agent context audit · pilot at R$ 2,500"}</a></p>
            <div className="contact-links">
              <a href={`mailto:${sharedLinks.email}`}>{sharedLinks.email}</a>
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
