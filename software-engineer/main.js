const portfolio = {
  meta: {
    title: "Anurag Patil | Associate Solution Architect",
    description:
      "Portfolio of Anurag Patil, Associate Solution Architect building full-stack, AI-driven, and cloud applications.",
    introMark: "AP"
  },
  hero: {
    greeting: "Hello! I'm",
    name: "Anurag",
    accent: "Patil",
    tagline: "Associate Solution Architect | Full-Stack Developer | AI and Cloud Engineer",
    resumeUrl: "./resume/Anurag_Patil_Resume.pdf",
    contactHref: "#contact",
    socials: [
      { label: "GitHub", href: "https://github.com/anuragpatil66/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/anurag-patil-2a9b0022a/" }
    ]
  },
  experience: [
    {
      role: "Associate Solution Architect",
      company: "West Pharmaceuticals",
      period: "June 2026 - Present",
      location: "Bangalore, India",
      summary: [
        "Engineered full-stack Industrial IoT applications using ReactJS, Node.js, and PostgreSQL to transform real-time manufacturing machine data into interactive dashboards and actionable insights.",
        "Integrated AI-driven features to automate data analysis, generate contextual insights, and improve operational decision-making.",
        "Designed scalable REST APIs and optimized backend architecture for low-latency processing of machine telemetry.",
        "Delivered production-ready cloud applications on Microsoft Azure while collaborating across Agile teams using Git."
      ]
    },
    {
      role: "Graduate Intern",
      company: "West Pharmaceuticals",
      period: "Aug 2025 - May 2026",
      location: "Bangalore, India",
      summary: [
        "Supported enterprise application delivery across full-stack workflows and cloud-aligned solution design.",
        "Contributed to production systems in a transition role that led into solution architecture responsibilities."
      ]
    },
    {
      role: "Graduate Intern",
      company: "GlaxoSmithKline (GSK)",
      period: "Jan 2024 - Dec 2024",
      location: "Bangalore, India",
      summary: [
        "Worked on multiple process mining use cases using the Celonis platform.",
        "Maintained and enhanced the ESG Matrix application, fixing major bugs and making its data source dynamic for seamless migration across environments.",
        "Developed an Alteryx license management application with CRUD workflows, historical tracking, and automated monthly KPI reporting.",
        "Built real-time dashboards for license monitoring and integrated the system with existing enterprise platforms."
      ]
    },
    {
      role: "Cyber Security Analyst Intern",
      company: "Happiest Minds Technologies Ltd",
      period: "Aug 2023 - Dec 2023",
      location: "Bangalore, India",
      summary: [
        "Contributed to endpoint security solution development using Microsoft Defender 365 and Microsoft Azure cloud services.",
        "Analyzed cyber threats and vulnerabilities, then shared concrete recommendations to strengthen security posture."
      ]
    },
    {
      role: "Software Development Intern",
      company: "Worktez",
      period: "Apr 2022 - Jan 2023",
      location: "Bangalore, India",
      summary: [
        "Resolved bug reports and implemented substantial user interface improvements across the product.",
        "Integrated GitHub and GitLab into the website infrastructure, including API-based synchronization with version control platforms."
      ]
    }
  ],
  education: [
    {
      institution: "M S Ramaiah University",
      credential: "Bachelors in Computer Science Engineering",
      period: "Dec 2020 - Dec 2024",
      location: "Bangalore, India",
      detail: "9.24 CGPA"
    },
    {
      institution: "Mahesh PU College",
      credential: "XII Grade (PCMC)",
      period: "July 2019 - July 2020",
      location: "Bangalore, India",
      detail: "93.3%"
    }
  ],
  projects: {
    intro:
      "Selected projects across AI, cybersecurity, and developer tooling that reflect both product engineering and systems depth.",
    featured: [
      {
        title: "EquityLens",
        description:
          "AI-powered equity research platform that uses LLMs and retrieval-augmented generation to produce explainable insights from corporate annual reports for Indian markets, combining live market data, real-time news tracking, and deterministic financial analytics in an interactive dashboard.",
        stack: ["Python", "LangChain", "LangGraph", "ChromaDB", "HuggingFace", "Streamlit"],
        href: "https://github.com/anuragpatil66/EquityLens---AI-Powered-Equity-Research-Platform",
        repoHref: "https://github.com/anuragpatil66/EquityLens---AI-Powered-Equity-Research-Platform"
      },
      {
        title: "AccessWiz",
        description:
          "Remote access trojan research project featuring unauthorized remote control, data extraction workflows, dependency management, file transfer capability, and a menu-driven server interface for interaction testing.",
        stack: ["Python", "Sockets", "Security Research", "Systems Programming"],
        href: "https://github.com/anuragpatil66/AccessWiz",
        repoHref: "https://github.com/anuragpatil66/AccessWiz"
      },
      {
        title: "Async-Port-Scanner",
        description:
          "High-performance asynchronous port scanner for network reconnaissance with OS detection, service identification, and customizable output formats optimized for efficient security analysis.",
        stack: ["Python", "AsyncIO", "Network Security", "CLI"],
        href: "https://github.com/anuragpatil66/Async-Port-Scanner",
        repoHref: "https://github.com/anuragpatil66/Async-Port-Scanner"
      }
    ],
    other: [
      {
        title: "HashSmasher",
        description: "Password security tool for secure hashing, hash validation, and efficient cracking workflows with TXT, CSV, and JSON outputs.",
        stack: ["Python", "BCrypt", "SHA-512", "Security Testing"],
        href: "https://github.com/anuragpatil66/HashSmasher",
        repoHref: "https://github.com/anuragpatil66/HashSmasher"
      },
      {
        title: "ARPAlchemy",
        description: "ARP cache poisoning tool built for security testing scenarios, with a menu-driven interface for controlled attack execution.",
        stack: ["Python", "Networking", "Penetration Testing"],
        href: "https://github.com/anuragpatil66/ARPAlchemy",
        repoHref: "https://github.com/anuragpatil66/ARPAlchemy"
      },
      {
        title: "License Management Dashboard",
        description: "Enterprise internal application for CRUD-based Alteryx license tracking, usage history, and automated KPI reporting backed by real-time monitoring dashboards.",
        stack: ["Enterprise Apps", "Dashboards", "CRUD", "Reporting"],
        href: "https://github.com/anuragpatil66/",
        repoHref: "https://github.com/anuragpatil66/"
      }
    ]
  },
  about: {
    paragraphs: [
      "I am an Associate Solution Architect with hands-on experience building full-stack, cloud-connected, and data-driven applications. My work spans React, Node.js, PostgreSQL, Azure, and AI-assisted workflows, with a consistent focus on turning complex operational and enterprise data into dependable products with clear business value.",
      "My background combines application engineering, applied AI, process mining, and cybersecurity, which helps me approach problems with both systems thinking and execution in mind. I focus on scalable APIs, backend reliability, and practical product delivery that supports real users, measurable outcomes, and long-term maintainability."
    ]
  },
  skills: [
    {
      title: "Language",
      items: ["Python", "SQL", "Java", "C++", "JavaScript/TypeScript", "Bash"]
    },
    {
      title: "Framework & Libraries",
      items: ["ReactJS", "AngularJS", "NodeJS", "ExpressJS", "FastAPI"]
    },
    {
      title: "AI",
      items: ["LangChain", "LangGraph", "LangSmith", "Prompt Engineering", "RAG"]
    },
    {
      title: "Databases",
      items: ["PostgreSQL", "MongoDB"]
    },
    {
      title: "Cloud & Devops",
      items: ["Microsoft Azure", "Docker", "Kubernetes", "Git",]
    },
    {
      title: "Security & Systems",
      items: ["Vulnerability Assessment", "Penetration Testing", "Linux Bash Scripting"]
    }
  ],
  contact: {
    lead: "Let's Connect",
    body:
      "If you are hiring for an engineering, full-stack, AI, or solution architecture role, send a message and your default mail app will open with the details prefilled.",
    phone: "+91 9483737312",
    email: "anuragpatilm66@gmail.com",
    socials: [
      { label: "GitHub", href: "https://github.com/anuragpatil66/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/anurag-patil-2a9b0022a/" },
      { label: "Email", href: "mailto:anuragpatilm66@gmail.com" }
    ]
  }
};

document.title = portfolio.meta.title;
document.querySelector('meta[name="description"]').setAttribute("content", portfolio.meta.description);

const app = document.querySelector("#app");
const introOverlay = document.querySelector("#intro-overlay");
const introMark = document.querySelector("#intro-mark");
const particlesRoot = document.querySelector("#tsparticles");
const scrollTopButton = document.querySelector("#scroll-top");

introMark.textContent = portfolio.meta.introMark;

const iconMap = {
  resume:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M7 3.75h7l4.25 4.25V19.5A1.5 1.5 0 0 1 16.75 21h-9.5a1.5 1.5 0 0 1-1.5-1.5v-14A1.75 1.75 0 0 1 7.5 3.75Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 3.75V8h4.25" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.75 12.25h6.5M8.75 15.75h6.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  mail:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M3.75 7.5 12 13.25 20.25 7.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><rect x="3.75" y="5.25" width="16.5" height="13.5" rx="2.25" stroke="currentColor" stroke-width="1.8"/></svg>',
  github:
    '<svg viewBox="-1.25 -1.25 26.5 26.5" fill="currentColor"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.76-.24.76-.54v-1.9c-3.1.68-3.75-1.5-3.75-1.5-.51-1.27-1.24-1.61-1.24-1.61-1.01-.7.08-.69.08-.69 1.12.08 1.7 1.15 1.7 1.15 1 .17 1.95.72 2.43 1.89a2.76 2.76 0 0 0 1.92.76c.24-.69.64-1.29 1.16-1.7-2.47-.28-5.07-1.23-5.07-5.48 0-1.21.43-2.2 1.14-2.97-.11-.28-.49-1.41.11-2.93 0 0 .93-.3 3.05 1.13a10.5 10.5 0 0 1 5.56 0c2.12-1.43 3.05-1.13 3.05-1.13.6 1.52.22 2.65.11 2.93.71.77 1.14 1.76 1.14 2.97 0 4.26-2.61 5.2-5.1 5.47.4.35.76 1.04.76 2.09v3.1c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/></svg>',
  arrow:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  phone:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M8.2 4.5h2.1c.4 0 .75.28.84.67l.63 2.84a.86.86 0 0 1-.25.82l-1.5 1.38a13.34 13.34 0 0 0 3.76 3.76l1.38-1.5a.86.86 0 0 1 .82-.25l2.84.63c.39.09.67.44.67.84v2.1a1.2 1.2 0 0 1-1.2 1.2h-.9C10.8 19.99 4 13.2 4 4.8v-.9a1.2 1.2 0 0 1 1.2-1.2Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5.25 8.25h3v10.5h-3V8.25Zm1.5-4.5a1.74 1.74 0 1 1 0 3.48 1.74 1.74 0 0 1 0-3.48ZM10.5 8.25h2.88v1.44h.04c.4-.76 1.38-1.56 2.85-1.56 3.05 0 3.6 2.01 3.6 4.62v6h-3v-5.32c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.8v5.42h-3V8.25Z"/></svg>',
  frontend:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M4 6.5h16M4 12h10M4 17.5h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  backend:
    '<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="6" rx="2" stroke="currentColor" stroke-width="1.8"/><rect x="4" y="14" width="16" height="6" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8 7h.01M8 17h.01" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  code:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M8 8 4.5 12 8 16M16 8l3.5 4-3.5 4M13.5 5l-3 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  ai:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3.75v2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="6" y="6.75" width="12" height="10.5" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M9 17.25v2M15 17.25v2M8.25 21h7.5M4.75 10.5h1.25M18 10.5h1.25" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.75" cy="11.25" r="1" fill="currentColor" stroke="none"/><circle cx="14.25" cy="11.25" r="1" fill="currentColor" stroke="none"/><path d="M9.5 14.25h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  cloud:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M8.5 18.5h8a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 7 9.75a4 4 0 0 0 1.5 8.75Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  shield:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3.75 18 6v5.1c0 4.05-2.54 7.65-6 9.15-3.46-1.5-6-5.1-6-9.15V6l6-2.25Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  globe:
    '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.25" stroke="currentColor" stroke-width="1.8"/><path d="M3.75 12h16.5M12 3.75c2 2.18 3.05 5.2 3 8.25-.05 3.05-1.1 6.07-3 8.25-1.9-2.18-2.95-5.2-3-8.25.05-3.05 1.1-6.07 3-8.25Z" stroke="currentColor" stroke-width="1.8"/></svg>',
  arrowUp:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

const renderIcon = (name) => iconMap[name] || "";

const skillIconName = (title) => {
  if (title === "Language") return "code";
  if (title === "Framework & Libraries") return "frontend";
  if (title === "AI") return "ai";
  if (title === "Databases") return "backend";
  if (title === "Cloud & Devops") return "cloud";
  if (title === "Security & Systems") return "shield";
  return "globe";
};

if (scrollTopButton) {
  scrollTopButton.innerHTML = renderIcon("arrowUp");
}

const githubProfileHref = portfolio.contact.socials.find((item) => item.label === "GitHub")?.href || "#";
const heroName = `${portfolio.hero.name} ${portfolio.hero.accent}`;
const renderHeroName = (value) =>
  value
    .split("")
    .map((character, index) => `<span class="hero-letter" style="animation-delay:${0.18 + index * 0.03}s">${character === " " ? "&nbsp;" : character}</span>`)
    .join("");

let backgroundCleanup = null;
const navigationEntry = performance.getEntriesByType("navigation")[0];
const isReloadNavigation = navigationEntry?.type === "reload";

const resetScrollToTop = (clearHash = false) => {
  if (clearHash && window.location.hash) {
    history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
  }

  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
};

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

if (isReloadNavigation) {
  resetScrollToTop(true);
}

app.innerHTML = `
  <section class="hero reveal" id="home">
    <div class="hero-scene" aria-hidden="true">
      <span class="hero-orb hero-orb-left"></span>
      <span class="hero-orb hero-orb-right"></span>
    </div>
    <div class="hero-copy">
      <span class="eyebrow">${portfolio.hero.greeting}</span>
      <h1 class="hero-name"><span class="hero-name-text">${renderHeroName(heroName)}</span></h1>
      <p class="hero-tagline">${portfolio.hero.tagline}</p>
      <div class="hero-divider"></div>
      <div class="hero-actions">
        <a class="button primary" id="resume-download" href="${portfolio.hero.resumeUrl}" download="Anurag_Patil_Resume.pdf">
          <span class="button-flare" aria-hidden="true"></span>
          <span class="button-label"><span class="button-icon" aria-hidden="true">${renderIcon("resume")}</span>Download Resume</span>
        </a>
        <a class="button secondary" href="${portfolio.hero.contactHref}">
          <span class="button-label"><span class="button-icon" aria-hidden="true">${renderIcon("mail")}</span>Get In Touch</span>
        </a>
      </div>
      <div class="social-row hero-socials">
        ${portfolio.hero.socials
          .map(
            (item) => `
              <a class="social-pill" href="${item.href}" target="_blank" rel="noreferrer" aria-label="Open ${item.label} profile">
                <span class="button-label"><span class="button-icon" aria-hidden="true">${renderIcon(item.label === "GitHub" ? "github" : "linkedin")}</span>${item.label}</span>
              </a>
            `
          )
          .join("")}
      </div>
    </div>
  </section>

  <section class="reveal" id="experience">
    <div class="section-header reveal-item" style="--reveal-delay: 0.04s;">
      <h2>Experience</h2>
      <div class="section-underline"></div>
    </div>
    <div class="timeline">
      <div class="timeline-line" aria-hidden="true"></div>
      ${portfolio.experience
        .map(
          (item, index) => `
            <article class="timeline-item reveal-item" style="--reveal-delay: ${0.12 + index * 0.1}s;">
              <div class="timeline-dot" aria-hidden="true"></div>
              <div class="timeline-content">
                <div class="timeline-header-row">
                  <div>
                    <h3 class="role">${item.role}</h3>
                    <div class="company">${item.company}</div>
                  </div>
                  <div class="timeline-meta">
                    <div class="meta-copy">${item.period}</div>
                    <div class="meta-copy">${item.location}</div>
                  </div>
                </div>
                <ul class="timeline-list">
                  ${item.summary.map((point) => `<li>${point}</li>`).join("")}
                </ul>
              </div>
            </article>
          `
        )
        .join("")}
    </div>
  </section>

  <section class="reveal" id="education">
    <div class="section-header reveal-item" style="--reveal-delay: 0.04s;">
      <h2>Education</h2>
      <div class="section-underline"></div>
    </div>
    <div class="timeline">
      <div class="timeline-line" aria-hidden="true"></div>
      ${portfolio.education
        .map(
          (item, index) => `
            <article class="timeline-item reveal-item" style="--reveal-delay: ${0.12 + index * 0.1}s;">
              <div class="timeline-dot" aria-hidden="true"></div>
              <div class="timeline-content">
                <div class="timeline-header-row">
                  <div>
                    <h3 class="role">${item.institution}</h3>
                    <div class="company">${item.credential}</div>
                  </div>
                  <div class="timeline-meta">
                    <div class="meta-copy">${item.period}</div>
                    <div class="meta-copy">${item.location}</div>
                  </div>
                </div>
                <div class="timeline-detail">${item.detail}</div>
              </div>
            </article>
          `
        )
        .join("")}
    </div>
  </section>

  <section class="reveal" id="skills">
    <div class="section-header reveal-item" style="--reveal-delay: 0.04s;">
      <h2>Skills</h2>
      <div class="section-underline"></div>
    </div>
    <div class="skills-grid">
      ${portfolio.skills
        .map(
          (group, index) => `
            <article class="skills-card reveal-item" style="--reveal-delay: ${0.12 + index * 0.08}s;">
              <div class="card-hover-glow" aria-hidden="true"></div>
              <div class="skill-head">
                <span class="skill-icon" aria-hidden="true">${renderIcon(skillIconName(group.title))}</span>
                <div class="skill-title-wrap">
                  <h3 class="skill-title">${group.title}</h3>
                </div>
              </div>
              <div class="skill-divider"></div>
              <div class="skills-list">
                ${group.items.map((item) => `<span class="skill-pill"><span class="skill-pill-glow" aria-hidden="true"></span><span class="skill-pill-text">${item}</span><span class="skill-pill-dot" aria-hidden="true"></span></span>`).join("")}
              </div>
            </article>
          `
        )
        .join("")}
    </div>
  </section>

  <section class="reveal" id="projects">
    <div class="section-header reveal-item" style="--reveal-delay: 0.04s;">
      <h2>Projects</h2>
      <p>${portfolio.projects.intro}</p>
    </div>
    <div class="projects-grid">
      <div class="section-stack reveal-item" style="--reveal-delay: 0.1s;">
        <div class="project-kicker">Featured Projects</div>
        <div class="featured-grid">
          ${portfolio.projects.featured
            .map(
              (project, index) => `
                <article class="project-card reveal-item" style="--reveal-delay: ${0.16 + index * 0.1}s;">
                  <div class="card-hover-glow" aria-hidden="true"></div>
                  <div class="project-corner" aria-hidden="true"></div>
                  <div class="project-kicker">Featured</div>
                  <h3 class="project-title">${project.title}</h3>
                  <p class="project-description">${project.description}</p>
                  <div class="chips">${project.stack.map((tag) => `<span class="chip">${tag}</span>`).join("")}</div>
                  <div class="project-links">
                    <a class="text-link" href="${project.href}" target="_blank" rel="noreferrer"><span>View Project</span><span class="link-icon" aria-hidden="true">${renderIcon("arrow")}</span></a>
                    <a class="icon-link" href="${project.repoHref || githubProfileHref}" target="_blank" rel="noreferrer" aria-label="Open GitHub repository">${renderIcon("github")}</a>
                  </div>
                </article>
              `
            )
            .join("")}
        </div>
      </div>

      <div class="section-stack reveal-item" style="--reveal-delay: 0.18s;">
        <div class="project-kicker">Other Projects</div>
        <div class="other-grid">
          ${portfolio.projects.other
            .map(
              (project, index) => `
                <article class="project-mini reveal-item" style="--reveal-delay: ${0.24 + index * 0.08}s;">
                  <div class="card-hover-glow" aria-hidden="true"></div>
                  <h3 class="project-title">${project.title}</h3>
                  <p class="project-description">${project.description}</p>
                  <div class="chips">${project.stack.map((tag) => `<span class="chip">${tag}</span>`).join("")}</div>
                  <div class="project-links project-links-compact">
                    <a class="text-link" href="${project.href}" target="_blank" rel="noreferrer"><span>View Project</span><span class="link-icon" aria-hidden="true">${renderIcon("arrow")}</span></a>
                    <a class="icon-link" href="${project.repoHref || githubProfileHref}" target="_blank" rel="noreferrer" aria-label="Open GitHub repository">${renderIcon("github")}</a>
                  </div>
                </article>
              `
            )
            .join("")}
        </div>
        <div class="projects-more reveal-item" style="--reveal-delay: 0.52s;">
          <a class="button tertiary" href="${githubProfileHref}" target="_blank" rel="noreferrer"><span class="button-label">View More Projects</span></a>
        </div>
      </div>
    </div>
  </section>

  <section class="reveal" id="about">
    <div class="section-header reveal-item" style="--reveal-delay: 0.04s;">
      <h2>About Me</h2>
    </div>
    <div class="about-grid">
      <article class="about-card reveal-item" style="--reveal-delay: 0.12s;">
        ${portfolio.about.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
      </article>
    </div>
  </section>

  <section class="reveal" id="contact">
    <div class="section-header section-header-contact reveal-item" style="--reveal-delay: 0.04s;">
      <span class="section-kicker">Open To Full-Time Roles And Career Opportunities</span>
      <h2>Get In Touch</h2>
      <p>Reach out if you are hiring for backend, full-stack, AI, or solution architecture work. This section is meant for recruiters, hiring managers, and professional networking.</p>
      <span class="section-underline" aria-hidden="true"></span>
    </div>
    <div class="contact-grid contact-grid-feature">
      <article class="contact-card contact-card-feature reveal-item" style="--reveal-delay: 0.12s;">
        <div class="contact-card-glow" aria-hidden="true"></div>
        <div class="contact-intro">
          <span class="contact-eyebrow">${portfolio.contact.lead}</span>
          <h3>Let’s discuss the opportunity.</h3>
          <p>${portfolio.contact.body}</p>
        </div>

        <div class="contact-message">
          <span class="contact-message-line" aria-hidden="true"></span>
          <p>Email is the best way to reach me for roles, interviews, or professional discussions, and the phone and profile links are here for quick follow-up.</p>
        </div>

        <div class="contact-list">
          <a class="contact-item contact-row" href="tel:${portfolio.contact.phone.replace(/\s+/g, "")}">
            <span class="contact-icon" aria-hidden="true">${renderIcon("phone")}</span>
            <span class="contact-copy"><small>Phone</small><strong>${portfolio.contact.phone}</strong></span>
          </a>
          <a class="contact-item contact-row" href="mailto:${portfolio.contact.email}">
            <span class="contact-icon" aria-hidden="true">${renderIcon("mail")}</span>
            <span class="contact-copy"><small>Email</small><strong>${portfolio.contact.email}</strong></span>
          </a>
        </div>

        <a class="button secondary contact-cta" href="mailto:${portfolio.contact.email}">
          <span class="button-label"><span class="button-icon" aria-hidden="true">${renderIcon("mail")}</span>Email Me</span>
        </a>

        <div class="contact-social-block">
          <div class="contact-social-label">Connect with me</div>
          <div class="contact-links">
            ${portfolio.contact.socials
              .map((item) => `<a class="contact-pill contact-pill-icon" href="${item.href}" target="_blank" rel="noreferrer" aria-label="${item.label}">${renderIcon(item.label === "GitHub" ? "github" : item.label === "LinkedIn" ? "linkedin" : "mail")}</a>`)
              .join("")}
          </div>
        </div>
      </article>

      <article class="contact-form contact-form-panel reveal-item" style="--reveal-delay: 0.22s;">
        <div class="contact-form-header">
          <span class="contact-form-kicker">Quick Message</span>
          <h3>Send a Message</h3>
          <p class="form-note">This form is static-hosting friendly. It generates a prefilled email using your default mail client.</p>
        </div>
        <form id="contact-form">
          <div class="field">
            <label for="name">Name</label>
            <input id="name" name="name" type="text" placeholder="Your name" required />
          </div>
          <div class="field">
            <label for="email">Email</label>
            <input id="email" name="email" type="email" placeholder="you@example.com" required />
          </div>
          <div class="field">
            <label for="message">Message</label>
            <textarea id="message" name="message" rows="6" placeholder="Tell me about your project" required></textarea>
          </div>
          <button class="button primary" type="submit">Send Message</button>
          <div class="contact-note" id="form-status"></div>
        </form>
      </article>
    </div>
  </section>
`;

const heroSection = document.querySelector("#home");
const HERO_ENTRANCE_DURATION_MS = 2200;

const startHeroEntrance = () => {
  if (!heroSection || heroSection.classList.contains("is-animated")) {
    return;
  }

  heroSection.classList.add("is-visible", "is-animated");

  window.setTimeout(() => {
    heroSection.classList.add("is-entrance-complete");
  }, HERO_ENTRANCE_DURATION_MS);
};

const setupNetworkBackground = () => {
  if (!particlesRoot) {
    return;
  }

  if (backgroundCleanup) {
    backgroundCleanup();
    backgroundCleanup = null;
  }

  particlesRoot.innerHTML = "";

  const canvas = document.createElement("canvas");
  canvas.className = "network-canvas-surface";
  particlesRoot.appendChild(canvas);

  const context = canvas.getContext("2d");

  if (!context) {
    return;
  }

  const isDark = true;
  const nodes = [];
  const pointer = { x: 0, y: 0, active: false };
  let quietZones = [];
  const config = {
    count: 57,
    linkDistance: 180,
    linkOpacity: 0.2,
    grabDistance: 150,
    grabOpacity: 1,
    minOpacity: 0.3,
    maxOpacity: 0.6,
    minRadius: 2.5,
    maxRadius: 3,
    opacitySpeed: 0.5,
    sizeSpeed: 2,
    moveSpeed: 1,
    linkColor: isDark ? [0, 191, 255] : [26, 115, 232],
    nodeColor: isDark ? [255, 255, 255] : [0, 0, 0]
  };
  let width = 0;
  let height = 0;
  let animationFrame = 0;
  let lastTime = performance.now();

  const rgba = (rgb, opacity) => `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${opacity})`;

  const updateQuietZones = () => {
    const selectors = [
      ".hero-copy",
      ".section-header",
      ".timeline",
      ".projects-grid",
      ".about-grid",
      ".skills-grid",
      ".contact-grid"
    ];

    quietZones = selectors
      .flatMap((selector) => Array.from(document.querySelectorAll(selector)))
      .map((element) => element.getBoundingClientRect())
      .filter((rect) => rect.width > 0 && rect.height > 0)
      .map((rect) => ({
        left: rect.left - 24,
        right: rect.right + 24,
        top: rect.top - 18,
        bottom: rect.bottom + 18
      }));
  };

  const quietFactorAt = (x, y) => {
    const zone = quietZones.find((rect) => x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom);
    return zone ? 0.18 : 1;
  };

  const placeNodes = () => {
    nodes.length = 0;
    const minDistance = Math.min(width, height) * 0.08;

    for (let index = 0; index < config.count; index += 1) {
      let attempt = 0;
      let x = 0;
      let y = 0;

      do {
        x = Math.random() * width;
        y = Math.random() * height;
        attempt += 1;
      } while (
        attempt < 120 &&
        nodes.some((node) => Math.hypot(node.x - x, node.y - y) < minDistance)
      );

      const angle = Math.random() * Math.PI * 2;
      const velocity = (0.3 + Math.random() * 0.7) * config.moveSpeed * 0.18;

      nodes.push({
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        baseOpacity: config.minOpacity + Math.random() * (config.maxOpacity - config.minOpacity),
        opacityPhase: Math.random() * Math.PI * 2,
        radiusBase: config.minRadius + Math.random() * (config.maxRadius - config.minRadius),
        sizePhase: Math.random() * Math.PI * 2
      });
    }
  };

  const resize = () => {
    const ratio = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    placeNodes();
    updateQuietZones();
  };

  const draw = (now) => {
    const delta = Math.min(32, now - lastTime) / 1000;
    lastTime = now;

    context.clearRect(0, 0, width, height);

    nodes.forEach((node, index) => {
      node.x += node.vx * delta * 60;
      node.y += node.vy * delta * 60;

      if (node.x < 0 || node.x > width) {
        node.vx *= -1;
        node.x = Math.max(0, Math.min(width, node.x));
      }

      if (node.y < 0 || node.y > height) {
        node.vy *= -1;
        node.y = Math.max(0, Math.min(height, node.y));
      }

      for (let nextIndex = index + 1; nextIndex < nodes.length; nextIndex += 1) {
        const nextNode = nodes[nextIndex];
        const dx = nextNode.x - node.x;
        const dy = nextNode.y - node.y;
        const distance = Math.hypot(dx, dy);

        if (distance <= config.linkDistance) {
          const midpointX = (node.x + nextNode.x) / 2;
          const midpointY = (node.y + nextNode.y) / 2;
          const opacity = config.linkOpacity * (1 - distance / config.linkDistance) * quietFactorAt(midpointX, midpointY);

          if (opacity <= 0.01) {
            continue;
          }

          context.strokeStyle = rgba(config.linkColor, opacity);
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(node.x, node.y);
          context.lineTo(nextNode.x, nextNode.y);
          context.stroke();
        }
      }

      if (pointer.active) {
        const dx = pointer.x - node.x;
        const dy = pointer.y - node.y;
        const distance = Math.hypot(dx, dy);

        if (distance <= config.grabDistance) {
          const midpointX = (node.x + pointer.x) / 2;
          const midpointY = (node.y + pointer.y) / 2;
          const opacity = config.grabOpacity * (1 - distance / config.grabDistance) * Math.max(0.3, quietFactorAt(midpointX, midpointY));
          context.strokeStyle = rgba(config.linkColor, opacity);
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(node.x, node.y);
          context.lineTo(pointer.x, pointer.y);
          context.stroke();
        }
      }

      const opacityWave = (Math.sin(now * 0.001 * config.opacitySpeed + node.opacityPhase) + 1) / 2;
      const opacity = (config.minOpacity + opacityWave * (node.baseOpacity - config.minOpacity)) * quietFactorAt(node.x, node.y);
      const sizeWave = (Math.sin(now * 0.001 * config.sizeSpeed + node.sizePhase) + 1) / 2;
      const radius = Math.max(1, node.radiusBase - 0.35 + sizeWave * 0.35);

      context.fillStyle = rgba(config.nodeColor, opacity);
      context.beginPath();
      context.arc(node.x, node.y, radius, 0, Math.PI * 2);
      context.fill();
    });

    animationFrame = window.requestAnimationFrame(draw);
  };

  const onPointerMove = (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  };

  const onPointerLeave = () => {
    pointer.active = false;
  };

  resize();
  animationFrame = window.requestAnimationFrame(draw);

  window.addEventListener("resize", resize);
  window.addEventListener("scroll", updateQuietZones, { passive: true });
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerleave", onPointerLeave);

  backgroundCleanup = () => {
    window.cancelAnimationFrame(animationFrame);
    window.removeEventListener("resize", resize);
    window.removeEventListener("scroll", updateQuietZones);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerleave", onPointerLeave);
    particlesRoot.innerHTML = "";
  };
};

setupNetworkBackground();

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".reveal").forEach((section) => revealObserver.observe(section));

const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  {
    rootMargin: "-35% 0px -45% 0px",
    threshold: 0.05
  }
);

sections.forEach((section) => sectionObserver.observe(section));

const getHeaderOffset = () => document.querySelector(".topbar")?.offsetHeight || 0;

const getSectionScrollTarget = (section) => {
  if (section.id === "about") {
    return section.querySelector(".about-card") || section;
  }

  return section;
};

const scrollSectionIntoView = (section, options = {}) => {
  if (!section) {
    return;
  }

  const { updateHash = true, behavior = "smooth" } = options;
  const headerOffset = getHeaderOffset();
  const viewportHeight = window.innerHeight;
  const targetElement = getSectionScrollTarget(section);
  const sectionRect = targetElement.getBoundingClientRect();
  const sectionTop = window.scrollY + sectionRect.top;
  const availableHeight = Math.max(0, viewportHeight - headerOffset);
  const topInset =
    sectionRect.height < availableHeight
      ? headerOffset + (availableHeight - sectionRect.height) / 2
      : headerOffset + 24;
  const targetTop = Math.max(0, sectionTop - topInset);

  if (updateHash) {
    const nextHash = `#${section.id}`;

    if (window.location.hash === nextHash) {
      history.replaceState(null, "", nextHash);
    } else {
      history.pushState(null, "", nextHash);
    }
  }

  window.scrollTo({ top: targetTop, left: 0, behavior });
};

const navToggle = document.querySelector("#nav-toggle");
const navMenu = document.querySelector("#nav-links-mobile");
const resumeDownloadLink = document.querySelector("#resume-download");

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetSelector = link.getAttribute("href");
    const targetSection = targetSelector ? document.querySelector(targetSelector) : null;

    if (targetSection) {
      event.preventDefault();
      scrollSectionIntoView(targetSection);
    }

    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

resumeDownloadLink?.addEventListener("click", (event) => {
  event.preventDefault();

  const anchor = document.createElement("a");
  anchor.href = portfolio.hero.resumeUrl;
  anchor.download = "Anurag_Patil_Resume.pdf";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
});

const updateScrollTopButton = () => {
  if (!scrollTopButton) {
    return;
  }

  scrollTopButton.classList.toggle("is-visible", window.scrollY > 420);
};

window.addEventListener("scroll", updateScrollTopButton, { passive: true });
updateScrollTopButton();

scrollTopButton?.addEventListener("click", () => {
  window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
});

window.addEventListener(
  "load",
  () => {
    if (isReloadNavigation) {
      resetScrollToTop(true);
    }
  },
  { once: true }
);

window.setTimeout(() => {
  introOverlay.classList.add("is-hidden");
  window.setTimeout(startHeroEntrance, 120);
}, 2400);

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const contactSubmitButton = contactForm?.querySelector('button[type="submit"]');

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();

  const subject = encodeURIComponent(`Opportunity Inquiry | ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  const mailto = `mailto:${portfolio.contact.email}?subject=${subject}&body=${body}`;

  if (contactSubmitButton) {
    contactSubmitButton.textContent = "Opening Email...";
    contactSubmitButton.disabled = true;
  }

  formStatus.textContent = `Opening your email draft. If it does not appear, you can email me directly at ${portfolio.contact.email}.`;
  window.location.href = mailto;
  contactForm.reset();

  window.setTimeout(() => {
    if (contactSubmitButton) {
      contactSubmitButton.textContent = "Send Message";
      contactSubmitButton.disabled = false;
    }
  }, 1200);
});