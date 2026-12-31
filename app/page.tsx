import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BriefcaseBusiness, CheckCircle2,
  Code2, ExternalLink, FlaskConical, Github, Linkedin, Mail, Menu, Rocket,
  ShieldCheck, Sparkles, Terminal, Workflow, X
} from "lucide-react";

const skills = [
  { name: "Test Automation", items: "Playwright · Cypress · Selenium · Appium" },
  { name: "API & Performance Testing", items: "Postman · Newman · JMeter · REST APIs" },
  { name: "Quality Engineering", items: "Manual testing · Regression · Exploratory · UAT" },
  { name: "CI/CD & Engineering", items: "GitHub Actions · Git · DevOps workflows" }
];

const projects = [
  {
    number: "01",
    name: "Clinexas",
    type: "HEALTH-TECH · SAAS",
    description: "A complete laboratory management system designed to streamline diagnostic workflows, reporting, patient records and multi-branch laboratory operations.",
    tags: ["Healthcare technology", "SaaS", "Product development"],
    link: "https://www.clinexas.com",
    linkLabel: "Visit Clinexas"
  },
  {
    number: "02",
    name: "Skulwise",
    type: "ED-TECH · SAAS",
    description: "A school management platform built to support school administration, student records, finance, results and digital learning workflows.",
    tags: ["Education technology", "SaaS", "Product development"],
    link: "https://skulwise.com",
    linkLabel: "Visit Skulwise"
  },
  {
    number: "03",
    name: "QualiFlow",
    type: "QUALITY ENGINEERING · PRODUCT CONCEPT",
    description: "An AI-powered QA platform concept focused on bringing test design, execution, defect reporting and release quality workflows into one place.",
    tags: ["Quality engineering", "AI-assisted QA", "Product concept"],
    link: "mailto:ayanloyesegun@gmail.com?subject=QualiFlow%20enquiry",
    linkLabel: "Discuss the concept"
  }
];

const experience = [
  { title: "Software Quality Assurance", detail: "Manual and automation testing across web applications, APIs and digital financial services.", icon: ShieldCheck },
  { title: "Test Automation", detail: "Building maintainable automated checks with modern testing tools and structured test frameworks.", icon: Workflow },
  { title: "Technology Entrepreneurship", detail: "Taking software products from ideas through development, launch and continuous improvement.", icon: Rocket }
];

export default function Home() {
  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Segun Ayanloye home"><span className="brand-mark">SA</span><span>SEGUN<span className="brand-dot">.</span></span></a>
        <nav className="desktop-nav">
          <a href="#about">About</a><a href="#expertise">Expertise</a><a href="#experience">Experience</a><a href="#work">Selected work</a><a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="#contact">Let&apos;s connect <ArrowUpRight size={15}/></a>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> SOFTWARE QUALITY ASSURANCE · TECHNOLOGY</div>
          <h1>Building quality software.<br/><span>Creating technology</span><br/>that matters.</h1>
          <p className="hero-description">I&apos;m <strong>Segun Ayanloye</strong> — a QA Engineer and Technology Entrepreneur focused on software quality, test automation and building practical digital products.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17}/></a>
            <a className="text-link" href="/Segun-Ayanloye-CV.pdf" target="_blank" rel="noreferrer">View my CV <ArrowUpRight size={16}/></a>
          </div>
          <div className="hero-meta"><span><span className="meta-line"/> QUALITY-DRIVEN ENGINEERING</span><span>BASED IN NIGERIA · WORKING GLOBALLY</span></div>
        </div>
        <div className="hero-art id-stage" aria-label="Animated professional identification card">
          <div className="id-card">
            <div className="id-card-top"><span>PROFESSIONAL PROFILE</span><span className="id-chip">SA</span></div>
            <div className="id-card-main">
              <img className="id-portrait" src="/segun-profile.webp" alt="Portrait of Segun Ayanloye"/>
              <div className="id-details"><span className="id-kicker">IDENTITY CARD</span><h2>Segun<br/>Ayanloye</h2><p>SOFTWARE QA ENGINEER</p><div className="id-rule"/><span className="id-exp">5+ YEARS EXPERIENCE</span></div>
            </div>
            <div className="id-card-bottom"><span>QUALITY ENGINEERING</span><span>·</span><span>TEST AUTOMATION</span></div>
          </div>
          <div className="float-chip chip-top"><ShieldCheck size={15}/> Quality first</div>
          <div className="float-chip chip-bottom"><Terminal size={15}/> Automation mindset</div>
          <div className="art-cross cross-one">✳</div><div className="art-cross cross-two">✳</div>
        </div>
        <div className="scroll-cue"><span/> SCROLL TO EXPLORE</div>
      </section>

      <section className="trust-strip"><div className="section-wrap trust-inner"><span>WHERE I CREATE IMPACT</span><div>FINTECH & PAYMENTS</div><div>HEALTH-TECH</div><div>ED-TECH</div><div>SOFTWARE PRODUCTS</div></div></section>\n\n      <section className="company-strip"><div className="section-wrap company-inner"><span>PROFESSIONAL EXPERIENCE</span><div className="company-wordmark access">ACCESS BANK</div><div className="company-wordmark">PRUNEDGE</div><div className="company-wordmark itex">ITEX</div><div className="company-wordmark">WESLEY MICROFINANCE BANK</div></div></section>

      <section className="section-wrap section-pad" id="about">
        <div className="section-heading"><div className="eyebrow">01 / ABOUT</div><h2>Curious by nature.<br/><span>Quality-minded by practice.</span></h2></div>
        <div className="about-grid">
          <div className="about-lead"><p className="large-copy">I work at the intersection of <span>software quality</span> and <span>technology innovation</span>.</p></div>
          <div className="about-body"><p>My work is driven by a simple belief: great software should do more than function — it should be dependable, intuitive and valuable to the people who use it.</p><p>With experience spanning manual testing, test automation and product development, I enjoy understanding complex workflows, uncovering risks early and helping teams ship with confidence.</p><p>Beyond QA, I build and grow technology products that solve real operational problems across industries.</p><a className="inline-link" href="#contact">Start a conversation <ArrowUpRight size={15}/></a></div>
        </div>
      </section>

      <section className="section-wrap section-pad" id="expertise">
        <div className="section-heading split-heading"><div><div className="eyebrow">02 / EXPERTISE</div><h2>How I bring<br/><span>value to the table.</span></h2></div><p className="heading-note">A blend of structured testing, technical curiosity and a product-builder mindset.</p></div>
        <div className="expertise-grid">
          {experience.map((item, i) => { const Icon = item.icon; return <article className="expertise-card" key={item.title}><div className="card-top"><span>0{i+1}</span><Icon size={22}/></div><h3>{item.title}</h3><p>{item.detail}</p><div className="card-arrow"><ArrowUpRight size={18}/></div></article>; })}
        </div>
        <div className="skills-panel"><div className="skills-title"><Sparkles size={17}/><span>TOOLS & CAPABILITIES</span></div><div className="skills-list">{skills.map((skill) => <div className="skill-row" key={skill.name}><strong>{skill.name}</strong><span>{skill.items}</span></div>)}</div></div>
      </section>

      <section className="section-wrap section-pad career-section" id="experience">
        <div className="section-heading split-heading"><div><div className="eyebrow">03 / CAREER JOURNEY</div><h2>Experience built<br/><span>across financial technology.</span></h2></div><a className="inline-link cv-link" href="/Segun-Ayanloye-CV.pdf" target="_blank" rel="noreferrer">Download full CV <ArrowUpRight size={16}/></a></div>
        <div className="career-list">
          <article className="career-item"><div className="career-date">MAR 2024 — PRESENT</div><div><h3>Senior Software Quality Assurance Engineer</h3><strong>Access Bank Plc</strong><p>Testing digital banking applications including Flexcube 14 and QuickBucks 3.0. Planning and executing functional, regression, performance and system integration testing, plus UAT with business teams.</p></div></article>
          <article className="career-item"><div className="career-date">NOV 2022 — MAR 2024</div><div><h3>Lead Software Quality Assurance Analyst</h3><strong>Prunedge Development Technologies</strong><p>Designed test plans, cases and scripts; managed defects in Jira; led six QA engineers; and supported Cypress automation and process improvements.</p></div></article>
          <article className="career-item"><div className="career-date">JUN 2021 — SEP 2022</div><div><h3>QA Automation Tester</h3><strong>ITEX Integrated Services</strong><p>Created Selenium with Python and JMeter scripts, tested Android and Linux POS systems, and contributed GitHub Actions CI/CD workflows. CV records a 20% reduction in execution time.</p></div></article>
          <article className="career-item"><div className="career-date">DEC 2020 — JUN 2021</div><div><h3>Software Quality Assurance Engineer</h3><strong>Wesley Microfinance Bank</strong><p>Executed functional and regression testing, documented defects, reviewed requirements and developed test plans and scenarios with delivery stakeholders.</p></div></article>
        </div>
        <div className="cert-panel"><div className="eyebrow">TRAINING & CERTIFICATIONS</div><div className="cert-grid"><span>Mobile Test Automation — Appium with Python <small>Udemy · 2024</small></span><span>Web Test Automation — Cypress with JavaScript <small>Testify Academy · 2022</small></span><span>Playwright with JavaScript; Selenium with Python <small>RCV Academy · 2022</small></span><span>Manual, API & Performance Testing <small>Eddie Training and IT · 2019–2020</small></span></div></div>
      </section>

      <section className="work-section" id="work"><div className="section-wrap section-pad"><div className="section-heading split-heading"><div><div className="eyebrow">04 / SELECTED WORK</div><h2>Ideas turned into<br/><span>digital experiences.</span></h2></div><p className="heading-note">A selection of products and initiatives that reflect my interest in solving real-world problems with technology.</p></div>
        <div className="project-list">{projects.map((project) => <article className="project-card" key={project.number}><div className="project-number">{project.number}</div><div className="project-content"><div className="eyebrow">{project.type}</div><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><a className="project-link" href={project.link} target={project.link.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={project.linkLabel}><ArrowUpRight size={21}/></a></article>)}</div>
      </div></section>

      <section className="section-wrap section-pad education-section">
        <div className="section-heading"><div className="eyebrow">05 / BEYOND SOFTWARE</div><h2>Different disciplines.<br/><span>One curiosity for impact.</span></h2></div>
        <div className="education-card"><div className="education-icon"><FlaskConical size={25}/></div><div><div className="eyebrow">MEDICAL LABORATORY SCIENCE</div><h3>Science meets technology.</h3><p>My academic background in Medical Laboratory Science gives me an additional perspective on healthcare, diagnostics and the opportunities for technology to improve service delivery.</p></div></div>
      </section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div className="eyebrow">06 / CONTACT</div><h2>Have a challenge<br/>worth <span>solving?</span></h2><p>I&apos;m open to meaningful conversations, collaborations, QA opportunities and technology projects.</p><a className="button button-primary contact-button" href="mailto:ayanloyesegun@gmail.com">Get in touch <ArrowUpRight size={17}/></a><div className="contact-bottom"><a href="mailto:ayanloyesegun@gmail.com"><Mail size={16}/> ayanloyesegun@gmail.com</a><div className="social-links"><a href="https://linkedin.com/in/segun-ayanloye-9a1baa275" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a></div></div></div></section>

      <footer className="site-footer"><div className="section-wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">SA</span><span>SEGUN<span className="brand-dot">.</span></span></a><span>© {new Date().getFullYear()} Segun Ayanloye. Built with purpose.</span><a href="#home">Back to top ↑</a></div></footer>
    </main>
  );
}