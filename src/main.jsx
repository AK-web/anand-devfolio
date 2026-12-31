import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const work = [
  {
    title: "Making complex workflows feel simple.",
    label: "Compliance & risk",
    company: "GlobalLogic · NAVEX",
    role: "Software Engineer · React",
    date: "2022–2023",
    tag: "03 / FRONTEND",
    type: "frontend",
    color: "violet",
    description:
      "A case-management and risk platform where clarity and consistency matter. Built reusable, responsive React components and integrated them with REST services.",
    stack: ["React.js", "JavaScript ES6+", "Styled Components", "REST APIs"],
    details: [
      "Built responsive UI components for incident reporting, risk and compliance workflows.",
      "Collaborated with backend engineers on API contracts and integration.",
      "Contributed to Agile delivery and Jenkins build/deployment activities.",
    ],
  },
  {
    title: "Reliable systems behind the screen.",
    label: "Digital banking",
    company: "HCLTech · United Overseas Bank (UOB)",
    role: "Senior Software Developer",
    date: "2025–2026",
    tag: "01 / BANKING",
    type: "backend",
    color: "green",
    description:
      "Developed resilient banking middleware and integration APIs connecting digital channels to multiple host systems across Singapore, Malaysia and Thailand.",
    stack: [
      "Java 17",
      "Spring Boot",
      "Apache Camel",
      "ActiveMQ",
      "Drools",
      "Redis",
      "Resilience4j",
      "WireMock",
    ],
    details: [
      "Designed and developed 25+ REST APIs using Spring Boot and Apache Camel.",
      "Improved performance using Redis caching; implemented circuit breakers and asynchronous messaging.",
      "Automated integration setup using WireMock, implemented business rules with Drools, and supported backward-compatible API migrations.",
      "Worked with ActiveMQ messaging, MapStruct mappings, Jenkins pipelines, SonarQube and JUnit/Mockito.",
    ],
  },
  {
    title: "From product catalog to order.",
    label: "E-commerce",
    company: "Sourcbox Solution",
    role: "Software Engineer · Backend",
    date: "2023–2025",
    tag: "04 / PRODUCT",
    type: "commerce",
    color: "amber",
    description:
      "Developed backend services that support product, user and order flows, with secure authentication, database design and efficient queries.",
    stack: ["Spring Boot", "REST APIs", "JPA", "MySQL"],
    details: [
      "Implemented business logic for products, courses, users and orders.",
      "Designed entities and optimized SQL queries using JPA.",
      "Collaborated with clients across the software development lifecycle.",
    ],
  },
  {
    title: "Engineering for uptime.",
    label: "Financial services",
    company: "Virtusa · JPMorgan Chase & Co.",
    role: "Software Engineer",
    date: "2021–2022",
    tag: "02 / BANKING",
    type: "ops",
    color: "blue",
    description:
      "Supported critical banking applications, investigated distributed logs, documented root causes and implemented fixes that helped prevent recurring incidents.",
    stack: ["Java", "Spring MVC", "Splunk", "Jenkins", "Production support"],
    details: [
      "Supported ATM and transaction-processing applications.",
      "Diagnosed high-priority incidents with distributed log analysis and root-cause analysis.",
      "Implemented permanent fixes to reduce repeat incidents, and supported operational tasks such as SSL certificate rotation.",
    ],
  },
];
const skills = [
  {
    title: "Backend",
    desc: "Core engineering",
    values: [
      "Java 8 / 11 / 17",
      "Kafka",
      "Redis",
      "AWS",
      "Spring Boot",
      "Spring MVC",
      "REST APIs",
      "Microservices concepts",
      "Spring Data JPA",
      "Hibernate",
      "Spring Security",
      "SQL",
      "MySQL",
      "Maven",
      "MapStruct",
    ],
    code: "java / services / API design",
  },
  {
    title: "Integration",
    desc: "Resilience & messaging",
    values: [
      "Apache Camel",
      "ActiveMQ",
      "Drools",
      "Redis",
      "Resilience4j",
      "Circuit breakers",
      "Async messaging",
      "API versioning",
      "Event-driven architecture",
      "Fault tolerance",
    ],
    code: "banking middleware / integration",
  },
  {
    title: "Testing & delivery",
    desc: "Development to deployment",
    values: [
      "JUnit",
      "Mockito",
      "WireMock",
      "Postman",
      "JaCoCo",
      "SonarQube",
      "Jenkins",
      "Git",
      "Bitbucket",
      "IntelliJ IDEA",
      "Jira",
      "Confluence",
      "Agile / Scrum",
    ],
    code: "quality / CI-CD / delivery",
  },
  {
    title: "Frontend",
    desc: "Product experiences",
    values: [
      "React.js",
      "JavaScript (ES6+)",
      "Styled Components",
      "Responsive UI",
      "REST integration",
      "HTML & CSS",
      "Node.js",
    ],
    code: "components / experiences",
  },
  {
    title: "Operations",
    desc: "Reliability & readiness",
    values: [
      "Splunk",
      "Log analysis",
      "Root-cause analysis",
      "Production support",
      "SSL certificate rotation",
      "Linux",
    ],
    code: "observability / troubleshooting",
  },
  {
    title: "Expanding toolkit",
    desc: "Projects & learning",
    values: [
      "Docker (personal projects)",
      "AWS foundations",
      "Kafka fundamentals",
      "Python basics",
      "LLMs & GenAI",
      "RAG",
      "LangChain",
      "AI agents",
      "Streamlit",
    ],
    code: "exploration / applied learning",
  },
];
const socials = [
  {
    label: "GitHub",
    handle: "AK-web",
    url: "https://github.com/AK-web",
    icon: "github",
  },
  {
    label: "LinkedIn",
    handle: "anand-kanti",
    url: "https://www.linkedin.com/in/anand-kanti/",
    icon: "linkedin",
  },
  {
    label: "X / Twitter",
    handle: "@kanti_anand",
    url: "https://x.com/kanti_anand",
    icon: "x",
  },
  {
    label: "Instagram",
    handle: "@mr.anand_kanti",
    url: "https://www.instagram.com/mr.anand_kanti/",
    icon: "instagram",
  },
];
const personalProjects = [
  {
    title: "T-shirt e-commerce",
    description: "A full-stack web application for selling custom T-shirts.",
    stack: ["MERN", "JavaScript"],
    url: "https://github.com/AK-web/MERN-Ecommerce",
    icon: "commerce",
  },
  {
    title: "Blogger backend",
    description:
      "Backend services for a blogging platform, focused on security and scalability.",
    stack: ["TypeScript", "Backend"],
    url: "https://github.com/AK-web/Blogger-Backend",
    icon: "code",
  },
  {
    title: "Rebate management",
    description:
      "Django-based rebate program, transaction, claims and reporting APIs, with Docker setup.",
    stack: ["Python", "Django", "Docker"],
    url: "https://github.com/AK-web/rebate-system",
    icon: "layers",
  },
  {
    title: "Website-building chatbot",
    description:
      "An experimental chatbot project with separate frontend and backend applications.",
    stack: ["TypeScript", "AI exploration"],
    url: "https://github.com/AK-web/chat-bot-for-creating-websites",
    icon: "spark",
  },
];
const timeline = [
  [
    "2025–2026",
    "HCLTech",
    "Senior Software Developer",
    "United Overseas Bank (UOB) · banking middleware",
  ],
  [
    "2023–2025",
    "Sourcbox Solution",
    "Software Engineer",
    "E-commerce services",
  ],
  [
    "2022–2023",
    "GlobalLogic",
    "Software Engineer",
    "React & risk management platform",
  ],
  [
    "2021–2022",
    "Virtusa",
    "Software Engineer",
    "JPMorgan Chase & Co. · transaction platform",
  ],
];
function Icon({ name, size = 18 }) {
  const paths = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    up: (
      <>
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </>
    ),
    code: (
      <>
        <path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    close: <path d="m6 6 12 12M6 18 18 6" />,
    copy: (
      <>
        <rect x="8" y="8" width="12" height="12" rx="2" />
        <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
      </>
    ),
    check: <path d="m4 12 5 5L20 6" />,
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" />
      </>
    ),
    moon: <path d="M20.5 14a8.5 8.5 0 0 1-10.5-10.5A9 9 0 1 0 20.5 14Z" />,
    github: (
      <>
        <path d="M9 19c-4 1-4-2-6-2m12 4v-3.4c0-1 .1-1.8-.5-2.5 4-.5 7-2 7-6A5 5 0 0 0 20 5.5c.2-1-.1-2.5-.5-3.3-1.5 0-3.5 1.2-4 1.6a14 14 0 0 0-7 0C8 3.4 6 2.2 4.5 2.2c-.4.8-.7 2.3-.5 3.3A5 5 0 0 0 2.5 9.1c0 4 3 5.5 7 6-.6.7-.5 1.5-.5 2.5V21" />
      </>
    ),
    linkedin: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 10v7m0-10v.1M12 17v-7m0 3c0-3 5-4 5 0v4" />
      </>
    ),
    x: (
      <>
        <path d="M4 4h4l12 16h-4L4 4Z" />
        <path d="m4 20 6-7m4-3 6-6" />
      </>
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
    commerce: (
      <>
        <path d="M3 3h2l2 12h12l2-8H6" />
        <circle cx="9" cy="20" r="1" />
        <circle cx="18" cy="20" r="1" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5" />
      </>
    ),
    spark: (
      <>
        <path d="M12 2v5m0 10v5M2 12h5m10 0h5M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
function Reveal({ children, className = "", as: Tag = "div" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.classList.add("shown");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("shown");
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <Tag className={"reveal " + className} ref={ref}>
      {children}
    </Tag>
  );
}
function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("ak-portfolio-theme") === "light"
        ? "light"
        : "dark";
    } catch {
      return "dark";
    }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta)
      meta.setAttribute("content", theme === "light" ? "#f4f7f1" : "#101419");
    try {
      localStorage.setItem("ak-portfolio-theme", theme);
    } catch {}
  }, [theme]);
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      className="theme-toggle"
      onClick={() => setTheme(next)}
      aria-label={"Switch to " + next + " theme"}
      title={"Switch to " + next + " theme"}
    >
      <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
      <span>{theme === "dark" ? "Light" : "Dark"}</span>
    </button>
  );
}
function SocialLinks({ className = "" }) {
  return (
    <div className={"social-links " + className} aria-label="Social profiles">
      {socials.map((s) => (
        <a
          key={s.label}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label + " profile"}
        >
          <Icon name={s.icon} size={18} />
          <span>{s.label}</span>
        </a>
      ))}
    </div>
  );
}
function Nav() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const tick = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    tick();
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick);
    return () => {
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", tick);
    };
  }, []);
  return (
    <header className="nav">
      <div className="nav-inner">
        <a
          className="brand"
          href="#top"
          onClick={() => setOpen(false)}
          aria-label="Anand Kanti home"
        >
          <span className="mark">
            ak<span>.</span>
          </span>
          <span className="brand-name">ANAND KANTI</span>
        </a>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav
          id="nav-links"
          className={open ? "nav-links open" : "nav-links"}
          aria-label="Main navigation"
        >
          {[
            ["Banking", "banking"],
            ["Work", "work"],
            ["Skills", "skills"],
            ["Journey", "journey"],
          ].map(([label, id]) => (
            <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a
            href="#contact"
            className="nav-contact"
            onClick={() => setOpen(false)}
          >
            Contact <Icon name="up" size={14} />
          </a>
        </nav>
        <ThemeToggle />
      </div>
      <div
        className="progress"
        style={{ transform: "scaleX(" + progress + ")" }}
      />
    </header>
  );
}
function InterfaceArt() {
  return (
    <div className="interface-art" aria-hidden="true">
      <div className="art-sidebar">
        <span className="art-logo">a.</span>
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="art-content">
        <div className="art-top">
          <span>CASE OVERVIEW</span>
          <span className="art-badge">● ACTIVE</span>
        </div>
        <div className="art-head">Workspaces</div>
        <div className="art-stats">
          <div>
            <small>OPEN</small>
            <strong>24</strong>
            <i />
          </div>
          <div>
            <small>IN REVIEW</small>
            <strong>08</strong>
            <i />
          </div>
        </div>
        <div className="art-graph">
          {[30, 55, 42, 68, 55, 80, 61, 90, 77, 98, 69, 88].map((v, i) => (
            <i
              key={i}
              style={{ height: v + "%", animationDelay: i * 0.06 + "s" }}
            />
          ))}
        </div>
        <div className="art-line">
          <span />
          <span />
          <span />
        </div>
        <div className="art-line">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}
function SystemArt() {
  return (
    <div className="system-art" aria-hidden="true">
      <div className="signal s1" />
      <div className="signal s2" />
      <div className="signal s3" />
      <div className="system-node node-ui">
        <Icon name="code" size={16} />
        <span>React UI</span>
      </div>
      <div className="system-node node-api">
        <span className="node-icon">J</span>
        <span>REST API</span>
      </div>
      <div className="system-node node-cache">Redis</div>
      <div className="system-node node-host">Services</div>
      <span className="signal-label">REQUEST → RESPONSE</span>
    </div>
  );
}
function Hero() {
  const [mode, setMode] = useState("ui");
  return (
    <section id="top" className="hero shell">
      <div className="hero-copy">
        <div className="hero-kicker">
          <span className="status-dot" /> BENGALURU, INDIA{" "}
          <span className="divider" /> OPEN TO ONSITE
        </div>
        <p className="intro">Hi, I'm Anand Kanti.</p>
        <h1>
          Reliable systems.
          <br />
          <span>Real impact.</span>
        </h1>
        <p className="hero-text">
          A Java-first software engineer with 6+ years of combined experience,
          including freelance work and international banking at United Overseas
          Bank and JPMorgan Chase & Co. I build reliable services and thoughtful
          React interfaces, and I'm learning applied AI engineering.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#work">
            Explore my work <Icon name="arrow" />
          </a>
          <a className="button secondary" href="#contact">
            Get in touch <Icon name="up" />
          </a>
        </div>
        <SocialLinks className="hero-socials" />
        <div className="hero-stack">
          <span>JAVA 17</span>
          <span>SPRING BOOT</span>
          <span>APACHE CAMEL</span>
          <span>REACT.JS</span>
        </div>
      </div>
      <div className="hero-art">
        <div className="art-frame">
          <div className="frame-top">
            <div className="window-dots">
              <i />
              <i />
              <i />
            </div>
            <span>anand.engineering / playground</span>
            <Icon name="code" size={15} />
          </div>
          <div className="frame-main">
            <div className="frame-header">
              <span className="eyebrow">INTERACTIVE DEMO</span>
              <div
                className="switch"
                role="group"
                aria-label="Switch demo view"
              >
                <button
                  onClick={() => setMode("ui")}
                  aria-pressed={mode === "ui"}
                >
                  Interface
                </button>
                <button
                  onClick={() => setMode("system")}
                  aria-pressed={mode === "system"}
                >
                  System
                </button>
              </div>
            </div>
            <div className="art-viewport" key={mode}>
              {mode === "ui" ? <InterfaceArt /> : <SystemArt />}
            </div>
            <div className="frame-foot">
              <span>
                <i />{" "}
                {mode === "ui" ? "COMPONENTS READY" : "SERVICES CONNECTED"}
              </span>
              <span>ILLUSTRATIVE CONCEPT</span>
            </div>
          </div>
        </div>
        <div className="float-tag">
          <span className="float-circle">
            <Icon name="check" size={16} />
          </span>
          <div>
            <b>Design to delivery</b>
            <small>Full-stack perspective</small>
          </div>
        </div>
      </div>
      <div className="scroll-note">
        <span className="scroll-track" /> SCROLL TO EXPLORE
      </div>
    </section>
  );
}
function Banking() {
  return (
    <section id="banking" className="banking shell">
      <Reveal className="banking-panel">
        <div className="banking-intro">
          <span className="eyebrow accent">DOMAIN EXPERTISE</span>
          <h2>International banking.</h2>
          <p>
            I’ve worked on enterprise banking systems for global financial
            institutions, from digital account-opening integrations to critical
            transaction platforms. Banking is a domain I know and would be
            excited to return to.
          </p>
          <div className="domain-tags">
            <span>Retail banking</span>
            <span>Enterprise middleware</span>
            <span>Financial transaction systems</span>
            <span>Production reliability</span>
          </div>
        </div>
        <div className="banking-cards">
          <a className="bank-card" href="#project-backend">
            <span className="bank-eyebrow">HCLTECH · CLIENT PROJECT</span>
            <strong>
              United Overseas
              <br />
              Bank (UOB)
            </strong>
            <small>Singapore · Malaysia · Thailand</small>
            <div className="bank-topics">
              Digital onboarding · cross-country integration{" "}
              <Icon name="arrow" />
            </div>
          </a>
          <a className="bank-card alt" href="#project-ops">
            <span className="bank-eyebrow">VIRTUSA · CLIENT PROJECT</span>
            <strong>
              JPMorgan Chase
              <br />
              &amp; Co.
            </strong>
            <small>International banking platform</small>
            <div className="bank-topics">
              ATM & transaction services · reliability <Icon name="arrow" />
            </div>
          </a>
        </div>
      </Reveal>
      <Reveal className="mobility">
        <div>
          <span className="eyebrow accent">OPEN TO OPPORTUNITIES</span>
          <h3>Ready for the next challenge.</h3>
        </div>
        <div className="mobility-tags">
          <span>
            <Icon name="check" /> Immediate joiner
          </span>
          <span>
            <Icon name="check" /> Banking & fintech
          </span>
          <span>
            <Icon name="check" /> Onsite / international travel
          </span>
          <span>
            <Icon name="check" /> Java & React engineering
          </span>
        </div>
      </Reveal>
    </section>
  );
}
function ProjectGraphic({ type }) {
  if (type === "frontend")
    return (
      <div className="project-visual pv-front">
        <div className="mini-browser">
          <div className="mini-top">
            <i />
            <i />
            <i />
            <span>Incident workspace</span>
          </div>
          <div className="mini-main">
            <div className="mini-nav">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="mini-work">
              <b>Case activity</b>
              <div className="mini-chart">
                {[25, 55, 40, 70, 58, 89, 75, 94].map((v, i) => (
                  <i key={i} style={{ height: v + "%" }} />
                ))}
              </div>
              <div className="mini-row" />
              <div className="mini-row" />
            </div>
          </div>
        </div>
        <span className="visual-caption">
          UI CONCEPT · NOT A CLIENT SCREENSHOT
        </span>
      </div>
    );
  if (type === "backend")
    return (
      <div className="project-visual pv-back">
        <div className="route-flow">
          <div>Channels</div>
          <span>···</span>
          <div className="route-core">
            Camel
            <br />
            <small>router</small>
          </div>
          <span>···</span>
          <div>Services</div>
        </div>
        <div className="route-bottom">
          Cache <span>·</span> Resilience <span>·</span> REST
        </div>
        <span className="visual-caption">CONCEPTUAL SERVICE FLOW</span>
      </div>
    );
  if (type === "commerce")
    return (
      <div className="project-visual pv-commerce">
        <div className="commerce-grid">
          {["Catalog", "Users", "Orders", "Data"].map((p, i) => (
            <div key={p}>
              <span>{["▦", "◉", "▤", "◫"][i]}</span>
              {p}
            </div>
          ))}
        </div>
        <span className="visual-caption">DOMAIN SERVICE CONCEPT</span>
      </div>
    );
  return (
    <div className="project-visual pv-ops">
      <div className="log-art">
        <div>
          <span>●</span> request received
        </div>
        <div>
          <span>●</span> service trace
        </div>
        <div>
          <span>◆</span> investigate event
        </div>
        <div>
          <span>●</span> root cause identified
        </div>
        <div>
          <span>●</span> fix verified
        </div>
      </div>
      <span className="visual-caption">ILLUSTRATIVE LOG FLOW</span>
    </div>
  );
}
function ProjectCard({ p, i }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <Reveal as="article" className={"project-card " + p.color}>
      <div id={"project-" + p.type} className="project-top">
        <span className="eyebrow">{p.tag}</span>
        <span className="project-date">{p.date}</span>
      </div>
      <ProjectGraphic type={p.type} />
      <div className="project-meta">
        <span>{p.company}</span>
        <span>{p.label}</span>
      </div>
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <div className="chips">
        {p.stack.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <button
        className="details-button"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        aria-controls={"case-" + i}
      >
        {expanded ? "Close contribution details" : "Explore contributions"}{" "}
        <Icon name={expanded ? "minus" : "plus"} />
      </button>
      <div id={"case-" + i} hidden={!expanded} className="details">
        <p className="detail-role">{p.role}</p>
        <ul>
          {p.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
function Work() {
  return (
    <section id="work" className="section shell">
      <Reveal className="section-heading">
        <div>
          <span className="eyebrow accent">SELECTED EXPERIENCE</span>
          <h2>Work with purpose.</h2>
        </div>
        <p>
          From international banking middleware to React products, a look at the
          problems I've helped solve.
        </p>
      </Reveal>
      <div className="projects">
        {[work[1], work[3], work[0], work[2]].map((p, i) => (
          <ProjectCard key={p.company} p={p} i={i} />
        ))}
      </div>
      <Reveal className="impact">
        <div>
          <span className="eyebrow">A FEW RESULTS</span>
          <h3>Built to perform.</h3>
        </div>
        <div className="metric">
          <strong>
            25<span>+</span>
          </strong>
          <small>REST APIs developed</small>
        </div>
        <div className="metric">
          <strong>
            30<span>%</span>
          </strong>
          <small>Faster API response times</small>
        </div>
        <div className="metric">
          <strong>
            35<span>%</span>
          </strong>
          <small>Less integration-test setup</small>
        </div>
      </Reveal>
    </section>
  );
}
function Skills() {
  const [selected, setSelected] = useState(0);
  const s = skills[selected];
  return (
    <section id="skills" className="section skills-section">
      <div className="shell">
        <Reveal className="section-heading">
          <div>
            <span className="eyebrow accent">TOOLKIT</span>
            <h2>What I build with.</h2>
          </div>
          <p>
            A backend-focused toolkit, covering API development, integration,
            quality, CI/CD, production support and modern frontend engineering.
          </p>
        </Reveal>
        <Reveal className="skill-panel">
          <div
            className="skill-select"
            role="group"
            aria-label="Skill categories"
          >
            {skills.map((item, i) => (
              <button
                key={item.title}
                className={i === selected ? "selected" : ""}
                onClick={() => setSelected(i)}
                aria-pressed={i === selected}
              >
                <span className="skill-number">0{i + 1}</span>
                <span>
                  <b>{item.title}</b>
                  <small>{item.desc}</small>
                </span>
                <Icon name="arrow" />
              </button>
            ))}
          </div>
          <div className="skill-content" key={s.title}>
            <span className="eyebrow">{s.code}</span>
            <div className="skill-grid">
              {s.values.map((value, i) => (
                <div style={{ animationDelay: i * 45 + "ms" }} key={value}>
                  <span className="skill-icon">
                    <Icon name={selected === 3 ? "code" : "check"} size={16} />
                  </span>
                  {value}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Lifecycle />
        <AITrack />
        <PersonalProjects />
      </div>
    </section>
  );
}
function PersonalProjects() {
  return (
    <Reveal className="personal-projects">
      <div className="personal-heading">
        <div>
          <span className="eyebrow accent">PERSONAL PROJECTS · GITHUB</span>
          <h3>Always building.</h3>
          <p>
            Explore my public repositories across full-stack development,
            backend services and AI experimentation.
          </p>
        </div>
        <a
          className="button secondary"
          href="https://github.com/AK-web"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="github" /> View GitHub profile
        </a>
      </div>
      <div className="personal-grid">
        {personalProjects.map((p) => (
          <a
            key={p.title}
            className="personal-card"
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="personal-card-top">
              <span className="personal-icon">
                <Icon name={p.icon} size={22} />
              </span>
              <Icon name="up" />
            </div>
            <h4>{p.title}</h4>
            <p>{p.description}</p>
            <div className="personal-stack">
              {p.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <div className="personal-code">
              <Icon name="github" size={16} /> View source on GitHub
            </div>
          </a>
        ))}
      </div>
    </Reveal>
  );
}
function Lifecycle() {
  const stages = [
    ["Design", "Requirements · API contracts", "Jira · Confluence"],
    ["Develop", "Java · Spring · Camel", "IntelliJ · Maven · Git"],
    ["Validate", "Postman · WireMock", "JUnit · Mockito · JaCoCo"],
    [
      "Deliver",
      "Jenkins · SonarQube",
      "Build pipelines · release coordination",
    ],
    ["Operate", "Splunk · RCA", "Logs · production support"],
  ];
  return (
    <Reveal className="lifecycle">
      <div className="lifecycle-title">
        <span className="eyebrow accent">SOFTWARE DEVELOPMENT LIFECYCLE</span>
        <h3>From development to deployment.</h3>
        <p>
          Real-world experience across the engineering workflow, from feature
          development through test and release collaboration to operations.
        </p>
      </div>
      <div className="lifecycle-grid">
        {stages.map(([title, line1, line2], i) => (
          <div className="life-step" key={title}>
            <span className="life-index">0{i + 1}</span>
            <b>{title}</b>
            <small>{line1}</small>
            <small>{line2}</small>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
function AITrack() {
  return (
    <Reveal className="ai-track">
      <div className="ai-copy">
        <span className="ai-label">
          <span className="status-dot" /> CURRENTLY LEARNING
        </span>
        <h3>Building toward AI-powered engineering.</h3>
        <p>
          I'm exploring how generative AI can solve practical engineering and
          product problems. I'm open to opportunities where I can apply my
          software engineering background while growing into AI-enabled roles.
        </p>
        <div className="ai-chips">
          {[
            "Python fundamentals",
            "LLMs & prompting",
            "Retrieval-Augmented Generation",
            "LangChain",
            "AI agents & workflows",
            "Streamlit",
          ].map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        <p className="ai-note">
          Learning and personal experimentation, not claimed production AI
          experience.
        </p>
      </div>
      <div className="ai-visual" aria-hidden="true">
        <div className="ai-node input">QUESTION</div>
        <div className="ai-connector"></div>
        <div className="ai-node retrieval">
          RETRIEVAL <small>context</small>
        </div>
        <div className="ai-connector"></div>
        <div className="ai-node model">
          LLM <small>reasoning</small>
        </div>
        <div className="ai-connector"></div>
        <div className="ai-node output">RESPONSE</div>
        <div className="ai-caption">ILLUSTRATIVE RAG FLOW</div>
      </div>
    </Reveal>
  );
}
function Journey() {
  return (
    <section id="journey" className="section shell journey">
      <Reveal className="section-heading">
        <div>
          <span className="eyebrow accent">CAREER JOURNEY</span>
          <h2>Experience that compounds.</h2>
        </div>
        <p>
          6+ years of combined software engineering and freelance experience,
          spanning frontend, backend services and enterprise banking
          integrations.
        </p>
      </Reveal>
      <Reveal className="timeline">
        {timeline.map(([date, company, role, focus]) => (
          <div key={company} className="timeline-row">
            <span className="timeline-date">{date}</span>
            <span className="timeline-dot" />
            <div className="timeline-company">
              <h3>{company}</h3>
              <p>{role}</p>
            </div>
            <span className="timeline-focus">{focus}</span>
          </div>
        ))}
        <div className="timeline-row freelance">
          <span className="timeline-date">Additional work</span>
          <span className="timeline-dot" />
          <div className="timeline-company">
            <h3>Independent &amp; freelance development</h3>
            <p>Project-based work alongside my professional journey</p>
          </div>
          <span className="timeline-focus">
            Software engineering &amp; web development
          </span>
        </div>
      </Reveal>
    </section>
  );
}
function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "anandkanti113@gmail.com";
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
      window.location.href = "mailto:" + email;
    }
  }
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <section id="contact" className="contact-section">
      <div className="shell">
        <Reveal className="contact-card">
          <div className="contact-grid" aria-hidden="true" />
          <div className="contact-inner">
            <span className="eyebrow">
              <span className="status-dot" /> AVAILABLE FOR NEW OPPORTUNITIES
            </span>
            <h2>
              Let's build
              <br />
              <span>something good.</span>
            </h2>
            <p>
              I'm open to Java backend, full-stack, React and emerging
              AI-enabled engineering roles, particularly banking and fintech.
              Based in Bengaluru, available to join immediately, and open to
              onsite assignments and international travel.
            </p>
            <div className="contact-actions">
              <a className="button primary" href={"mailto:" + email}>
                Say hello <Icon name="up" />
              </a>
              <button className="button secondary" onClick={copyEmail}>
                <Icon name={copied ? "check" : "copy"} />
                {copied ? "Email copied" : "Copy email"}
              </button>
              <span className="sr-only" role="status">
                {copied ? "Email address copied" : ""}
              </span>
            </div>
            <a className="contact-email" href={"mailto:" + email}>
              {email}
            </a>
            <SocialLinks className="contact-socials" />
          </div>
        </Reveal>
        <footer>
          <a className="brand" href="#top">
            <span className="mark">
              ak<span>.</span>
            </span>{" "}
            <span>Anand Kanti</span>
          </a>
          <span>Built with React · Bengaluru, India</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}
function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Banking />
        <Work />
        <Skills />
        <Journey />
        <Contact />
      </main>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
