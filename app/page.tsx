import ThemeToggle from "./theme-toggle";
import Image from "next/image";
import Metrics, { type Metric } from "./metrics";
import ScrollEnhancements from "./scroll-enhancements";

type SkillGroup = {
  title: string;
  items: string[];
};

type ExperienceItem = {
  period: string;
  title: string;
  organization: string;
  summary: string;
  focus: string;
  outcome: string;
  highlights: string[];
  logo?: string;
  logoAlt?: string;
  logoClass?: string;
};

type Project = {
  title: string;
  description: string;
  stack: string[];
  eyebrow: string;
  accent: string;
  image?: string;
  imageMode?: "cover" | "contain";
  imageClass?: string;
  motif?: "records" | "learning" | "infrastructure";
  href: string;
};

type EducationItem = {
  period: string;
  award: string;
  institution: string;
  details: string;
  logo?: string;
  logoClass?: string;
};

type Certification = {
  title: string;
  issuer: string;
  year?: string;
};

type CaseStudy = {
  name: string;
  context: string;
  impact: string;
  bullets: string[];
};

const navItems = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" }
];

const metrics: Metric[] = [
  {
    prefix: "KES ",
    value: 10,
    suffix: "B+",
    label: "AI-driven lending disbursements supported"
  },
  {
    value: 90,
    suffix: "%+",
    label: "Forecasting accuracy delivered on operational models"
  },
  {
    value: 7,
    suffix: "+ years",
    label: "Hands-on ML, NLP, and production data work"
  }
];

const skillGroups: SkillGroup[] = [
  {
    title: "Core ML",
    items: ["Python", "Scikit-Learn", "PyTorch", "JAX", "RandomForest", "XGBoost"]
  },
  {
    title: "Data Platforms",
    items: ["SQL", "PySpark", "Redis", "Pandas", "NumPy", "Power BI"]
  },
  {
    title: "Production",
    items: ["FastAPI", "Django", "Docker", "MLOps", "AWS / Azure / GCP", "Databricks"]
  }
];

const experience: ExperienceItem[] = [
  {
    period: "Mar 2023 - Present",
    title: "Senior Data Scientist",
    organization: "I&M Bank Ltd · Enterprise Data Office",
    logo: "/images/im-bank-logo.png",
    logoAlt: "I&M Bank logo",
    logoClass: "experience-logo-im-bank",
    summary:
      "Leading credit risk, digital lending, and enterprise data science initiatives that support automated decisions, portfolio growth, and proactive risk management across the bank.",
    focus: "Credit intelligence · Lending systems · MLOps",
    outcome: "KES 10B+ disbursements supported",
    highlights: [
      "Built and deployed short-term lending models that supported over KES 10B in disbursements while keeping NPL below 6%",
      "Developed credit scoring, behavioural scorecards, early warning systems, and CRB-enhanced lending workflows for unsecured and micro-business products",
      "Delivered production data science systems, Oracle-to-Python/SQL analytics, Power BI reporting, and mentorship across model governance and business adoption"
    ]
  },
  {
    period: "May 2022 - Mar 2023",
    title: "Software Developer",
    organization: "Moringa School",
    logo: "/images/moringa-logo.png",
    logoAlt: "Moringa School logo",
    logoClass: "experience-logo-moringa",
    summary:
      "Built full-stack applications, practiced agile delivery, and shipped tested products across modern web stacks.",
    focus: "Full-stack delivery · Mentorship · Product thinking",
    outcome: "React, FastAPI, Django, and Docker workflows",
    highlights: [
      "Built and deployed full-stack web apps with React, FastAPI, and Django",
      "Mentored junior developers on agile delivery and data-driven product thinking",
      "Integrated Dockerized ML microservices for analytics-oriented applications"
    ]
  },
  {
    period: "Jan 2020 - May 2022",
    title: "Data Scientist",
    organization: "Twiga Foods",
    logo: "/images/twiga-logo.jpg",
    logoAlt: "Twiga Foods logo",
    logoClass: "experience-logo-twiga",
    summary:
      "Turned operational, demand, and supply-chain data into forecasting and optimization insights inside a fast-moving e-commerce business.",
    focus: "Forecasting · Operations analytics · Supply optimization",
    outcome: "90%+ forecasting accuracy delivered",
    highlights: [
      "Delivered demand and supply forecasting models with over 90% accuracy",
      "Automated data entry and built pipelines for real-time analytics",
      "Improved inventory and delivery performance through cross-functional data work"
    ]
  },
  {
    period: "Jan 2019 - Dec 2019",
    title: "Data Scientist",
    organization: "TechCamp Kenya",
    logo: "/images/techcamp-logo.jpeg",
    logoAlt: "TechCamp Kenya logo",
    logoClass: "experience-logo-techcamp",
    summary:
      "Delivered business intelligence and predictive solutions, including production-ready credit scoring and anomaly detection workflows.",
    focus: "Consulting analytics · Predictive modeling · Deployment",
    outcome: "Production credit scoring delivered with Flask + Docker",
    highlights: [
      "Automated exploratory analysis to uncover patterns and anomalies",
      "Built predictive models with XGBoost and related ML techniques",
      "Shipped a Flask + Docker credit scoring solution for real-time analytics"
    ]
  }
];

const education: EducationItem[] = [
  {
    period: "Sep 2024 - Dec 2026",
    award: "MSc, Computational Intelligence",
    institution: "University of Nairobi",
    logo: "/images/uon-logo.png",
    details:
      "Multi Modal Machine Learning in Natural Language Processing."
  },
  {
    period: "2022",
    award: "Full Stack Software Engineering",
    institution: "Moringa School",
    logo: "/images/moringa-logo.png",
    logoClass: "education-logo-moringa",
    details:
      "Applied training in modern web development, product delivery, and collaborative software engineering."
  },
  {
    period: "2014 - 2018",
    award: "BSc. Actuarial Science",
    institution: "University of Nairobi",
    logo: "/images/uon-logo.png",
    details:
      "Strong quantitative foundation in statistics, modeling, probability, and decision-focused analytical thinking."
  },
  {
    period: "2014 - Present",
    award: "Student Actuary",
    institution: "Institute and Faculty of Actuaries",
    logo: "/images/ifoa-logo.png",
    details:
      "Ongoing professional actuarial qualification with 2 passed papers: Actuarial Mathematics and Actuarial Statistics."
  }
];

const certifications: Certification[] = [
  {
    title: "Claude Code in Action",
    issuer: "Anthropic",
    year: "2026"
  },
  {
    title: "Oracle Database 19c: Basic SQL",
    issuer: "LinkedIn",
    year: "2024"
  },
  {
    title: "Natural Language Processing - Transformers",
    issuer: "Hugging Face",
    year: "2021"
  },
  {
    title: "AWS Machine Learning Engineer Nanodegree",
    issuer: "Udacity",
    year: "2021"
  },
  {
    title: "Machine Learning in Python with Scikit-Learn",
    issuer: "INRIA - The French national research institute for digital science and technology",
    year: "2021"
  },
  {
    title: "Google Cloud Certified Professional Cloud Architect",
    issuer: "Google",
    year: "2021"
  },
  {
    title: "Microsoft Certified Azure Fundamentals",
    issuer: "Microsoft",
    year: "2021"
  },
  {
    title: "Amazon Web Services Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2021"
  },
  {
    title: "Apache PySpark by Example",
    issuer: "LinkedIn",
    year: "2022"
  },
  {
    title: "Data Engineering Pipeline Management with Apache Airflow",
    issuer: "LinkedIn Learning",
    year: "Intermediate course"
  },
  {
    title: "Machine Learning Engineering for Production (MLOps) Specialization",
    issuer: "Coursera",
    year: "Specialization"
  },
  {
    title: "Retrieval Augmented Generation (RAG)",
    issuer: "DeepLearning.AI",
    year: "Intermediate course"
  }
];

const caseStudies: CaseStudy[] = [
  {
    name: "I&M Bank",
    context:
      "AI-driven lending, credit risk, and financial inclusion systems for personal and SME lending.",
    impact: "Delivered over KES 5B in disbursements with NPL below 6%.",
    bullets: [
      "Built credit scoring, behavioral, and early warning models for production lending flows",
      "Combined ETL, model deployment, monitoring, and Power BI reporting into an end-to-end workflow",
      "Applied model explainability and governance practices to support business adoption"
    ]
  },
  {
    name: "Twiga Foods",
    context:
      "Demand forecasting and supply optimization for a fast-moving e-commerce and logistics environment.",
    impact: "Reached 90%+ forecasting accuracy and cut manual preparation by 15 hours per week.",
    bullets: [
      "Developed forecasting pipelines using Prophet, ARIMA, and LSTM-style approaches",
      "Automated real-time analytics workflows across Python, SQL, and Power BI",
      "Improved inventory and delivery decision-making through retailer clustering and logistics insights"
    ]
  }
];

const projects: Project[] = [
  {
    title: "OfficeClaw",
    eyebrow: "Enterprise Agents",
    description:
      "A production-grade Microsoft Teams automation platform with a Rust policy core, TypeScript adapter, approval workflows, auditability, and Azure deployment paths.",
    stack: ["Rust", "TypeScript", "Microsoft Graph", "Azure"],
    accent: "accent-indigo",
    image: "/images/chat-card.webp",
    href: "https://github.com/Finyasy/OfficeClaw"
  },
  {
    title: "MedMemory",
    eyebrow: "Healthcare AI",
    description:
      "A local-first medical memory system for EHR question answering, combining FastAPI, React, Docker, and privacy-conscious AI workflows for healthcare use cases.",
    stack: ["FastAPI", "React", "Docker", "Healthcare AI"],
    accent: "accent-emerald",
    image: "/images/medmemory-landing.webp",
    imageClass: "project-image-medmemory",
    href: "https://github.com/Finyasy/MedMemory"
  },
  {
    title: "fastwoe",
    eyebrow: "ML Infrastructure",
    description:
      "A high-performance Weight of Evidence encoding and inference library built in Rust with PyO3 bindings for Python, aimed at fast and reliable credit-risk workflows.",
    stack: ["Rust", "PyO3", "Python", "Credit Risk"],
    accent: "accent-amber",
    image: "/images/pypi-logo-large.png",
    imageMode: "contain",
    href: "https://github.com/Finyasy/fastwoe"
  },
  {
    title: "EduTech",
    eyebrow: "Product Platform",
    description:
      "A gamified learning platform for logic and mathematics with progress tracking, interactive challenges, admin workflows, and a modern Next.js stack.",
    stack: ["Next.js", "TypeScript", "Prisma", "EdTech"],
    accent: "accent-rose",
    image: "/images/edutech-landing.webp",
    imageClass: "project-image-edutech",
    href: "https://github.com/Finyasy/EduTech"
  }
];

export default function Home() {
  return (
    <main className="page-shell">
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <ScrollEnhancements />
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />

      <header className="topbar">
        <a className="brand" href="#home">
          Bryan Bosire
        </a>
        <div className="topbar-actions">
          <nav className="topnav" aria-label="Section navigation" data-spy-nav>
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <nav className="mobile-topnav" aria-label="Mobile section navigation" data-spy-nav>
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">Senior data scientist · Machine learning engineer · Nairobi, Kenya</p>
          <div className="hero-pill">Building AI systems for lending, forecasting, and decision intelligence</div>
          <h1>
            Building AI systems that move
            <span> from research into real decisions.</span>
          </h1>
          <p className="hero-text">
            I design and ship machine learning products with a strong software engineering mindset,
            from credit risk and lending systems to forecasting, LLM assistants, NLP research, APIs,
            and production pipelines.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View selected work
            </a>
            <a
              className="button button-secondary"
              href="/bryanbosire.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Download CV
            </a>
          </div>
          <ul className="hero-highlights">
            <li>Senior Data Scientist at I&amp;M Bank working on AI-driven lending and credit risk</li>
            <li>Cloud-aware builder across Python, SQL, Power BI, Azure, AWS, Docker, and MLOps</li>
            <li>Strong blend of experimentation, forecasting, LLM applications, and NLP research</li>
          </ul>
        </div>

        <div className="hero-visual">
          <div className="portrait-card">
            <div className="portrait-frame">
              <Image
                src="/images/KEV_3484-hero.webp"
                alt="Portrait of Bryan Bosire"
                fill
                priority
                sizes="(max-width: 900px) 80vw, 34vw"
              />
            </div>
            <div className="portrait-caption">
              <span>Impact snapshot</span>
              <strong>KES 10B+ supported in lending disbursements</strong>
              <p>
                Building production ML systems across credit scoring, explainability, monitoring,
                reporting, and financial inclusion.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-grid" id="about">
        <div className="section-heading reveal">
          <p className="eyebrow">About</p>
          <h2>Impact-driven, research-aware, and product-minded.</h2>
        </div>
        <div className="about-panel reveal">
          <p>
            My background sits at the intersection of machine learning, data science, and business
            problem-solving. I enjoy taking ambiguous challenges, shaping them into measurable
            experiments, and turning the results into products and decision systems teams can
            actually trust.
          </p>
          <p>
            Across banking, startups, education, and consulting environments, I&apos;ve worked on credit
            scoring, lending automation, customer intelligence, recommender systems, forecasting,
            AI assistants, and API-backed ML services. I care as much about maintainability,
            deployment, and stakeholder adoption as I do about model quality.
          </p>
        </div>

        <Metrics metrics={metrics} />

        <div className="skills-layout">
          {skillGroups.map((group) => (
            <article key={group.title} className="skill-card reveal">
              <h3>{group.title}</h3>
              <div className="tag-list">
                {group.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-grid" id="projects">
        <div className="section-heading reveal">
          <p className="eyebrow">Selected Work</p>
          <h2>Featured repositories that best represent product depth and engineering range.</h2>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <a
              key={project.title}
              className="project-card reveal"
              href={project.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} — ${project.eyebrow} (opens on GitHub in a new tab)`}
            >
              <div
                className={`project-image-wrap ${project.accent} ${
                  project.imageMode === "contain" ? "project-image-contain" : ""
                } ${project.imageClass ?? ""}`}
              >
                {project.image ? (
                  <>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="project-image-overlay">
                      <span className="project-eyebrow">{project.eyebrow}</span>
                    </div>
                  </>
                ) : (
                  <div className="project-visual">
                    <span className="project-eyebrow">{project.eyebrow}</span>
                    {project.motif === "records" ? (
                      <div className="motif-records" aria-hidden="true">
                        <div className="record-card record-card-primary" />
                        <div className="record-card record-card-secondary" />
                        <div className="record-card record-card-tertiary" />
                        <div className="record-node" />
                      </div>
                    ) : project.motif === "infrastructure" ? (
                      <div className="motif-infrastructure" aria-hidden="true">
                        <div className="infra-grid">
                          <span className="infra-block infra-block-large" />
                          <span className="infra-block infra-block-mid" />
                          <span className="infra-block infra-block-small" />
                          <span className="infra-block infra-block-wide" />
                        </div>
                        <div className="infra-lines">
                          <span />
                          <span />
                          <span />
                        </div>
                        <div className="infra-chips">
                          {project.stack.slice(0, 3).map((item) => (
                            <span key={item}>{item}</span>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="motif-learning" aria-hidden="true">
                        <div className="learning-grid">
                          <span />
                          <span />
                          <span />
                          <span />
                        </div>
                        <div className="learning-progress">
                          <div className="learning-progress-bar" />
                        </div>
                        <div className="learning-pill-row">
                          {project.stack.slice(0, 3).map((item) => (
                            <span key={item}>{item}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.stack.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="section-grid" id="case-studies">
        <div className="section-heading reveal">
          <p className="eyebrow">Case Studies</p>
          <h2>Two examples of business-facing machine learning impact.</h2>
        </div>
        <div className="case-study-grid">
          {caseStudies.map((study) => (
            <article key={study.name} className="case-study-card reveal">
              <div className="case-study-top">
                <p className="eyebrow">{study.name}</p>
                <strong>{study.impact}</strong>
              </div>
              <p className="case-study-context">{study.context}</p>
              <ul className="case-study-list">
                {study.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-grid" id="experience">
        <div className="section-heading reveal">
          <p className="eyebrow">Experience</p>
          <h2>Professional experience focused on production delivery.</h2>
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <article key={`${item.period}-${item.title}`} className="timeline-card reveal">
              <div className="timeline-meta">
                <div className="timeline-header">
                  {item.logo ? (
                    <div className="experience-logo-wrap">
                      <Image
                        src={item.logo}
                        alt={item.logoAlt ?? item.organization}
                        width={140}
                        height={56}
                        className={`experience-logo ${item.logoClass ?? ""}`.trim()}
                      />
                    </div>
                  ) : null}
                  <span>{item.period}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.organization}</p>
                <div className="timeline-badges">
                  <strong>{item.outcome}</strong>
                  <span>{item.focus}</span>
                </div>
              </div>
              <div className="timeline-copy">
                <p>{item.summary}</p>
                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-grid" id="education">
        <div className="section-heading reveal">
          <p className="eyebrow">Education</p>
          <h2>Academic grounding and structured technical training.</h2>
        </div>
        <div className="education-grid">
          {education.map((item) => (
            <article key={`${item.period}-${item.award}`} className="education-card reveal">
              {item.logo ? (
                <div className="education-logo-wrap">
                  <Image
                    src={item.logo}
                    alt={item.institution}
                    width={325}
                    height={101}
                    className={`education-logo ${item.logoClass ?? ""}`.trim()}
                  />
                </div>
              ) : null}
              <span>{item.period}</span>
              <h3>{item.award}</h3>
              <p>{item.institution}</p>
              <div className="education-detail">{item.details}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-grid" id="certifications">
        <div className="section-heading reveal">
          <p className="eyebrow">Certifications</p>
          <h2>Credentials that reinforce cloud and machine learning practice.</h2>
        </div>
        <div className="cert-grid">
          {certifications.map((item) => (
            <article key={`${item.title}-${item.year}`} className="cert-card reveal">
              {item.year ? <span>{item.year}</span> : null}
              <h3>{item.title}</h3>
              <p>{item.issuer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-grid contact-section" id="contact">
        <div className="contact-card reveal">
          <div className="section-heading reveal">
            <p className="eyebrow">Contact</p>
            <h2>Open to thoughtful teams, ambitious products, and meaningful ML work.</h2>
          </div>
          <p className="contact-copy">
            If you&apos;re building something that needs machine learning, experimentation, NLP, or a
            strong production mindset, let&apos;s talk.
          </p>
          <div className="contact-grid">
            <a href="mailto:bryanbosire@gmail.com">
              <span>Email</span>
              <strong>bryanbosire@gmail.com</strong>
            </a>
            <a href="https://github.com/Finyasy" target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <strong>github.com/Finyasy</strong>
            </a>
            <a href="https://www.linkedin.com/in/bryan-b-a67a1078" target="_blank" rel="noreferrer">
              <span>LinkedIn</span>
              <strong>Connect professionally</strong>
            </a>
            <a href="tel:+254796851024">
              <span>Phone</span>
              <strong>+254 796 851 024</strong>
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Bryan Bosire. Built in Nairobi.</span>
        <div className="site-footer-links">
          <a href="https://github.com/Finyasy" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/bryan-b-a67a1078"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:bryanbosire@gmail.com">Email</a>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </main>
  );
}
