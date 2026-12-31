import { readFileSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { ArrowUpRight, Check, Download, Github, Linkedin, Mail, X } from "lucide-react";
import { CopyEmail } from "@/components/CopyEmail";
import { MobileNav } from "@/components/MobileNav";
import { concept, jobs, nav, products, profile, siteUrl, skills, training } from "./content";
import lastRunData from "./last-run.json";

const lastRun: { date: string; tests: { title: string; passed: boolean }[] } = lastRunData;

// The page is static, so this reads the real test file once, at build time.
const spec = readFileSync(join(process.cwd(), "tests/portfolio.spec.ts"), "utf8").trim();

const contactHref = profile.email ? `mailto:${profile.email}` : profile.linkedin;
const ContactIcon = profile.email ? Mail : Linkedin;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: jobs[0].title,
  worksFor: { "@type": "Organization", name: jobs[0].company },
  url: siteUrl,
  sameAs: [profile.linkedin, profile.github].filter(Boolean),
  knowsAbout: skills.flatMap((skill) => skill.items),
};

export default function Home() {
  const passed = lastRun.tests.filter((test) => test.passed).length;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#home">Segun Ayanloye</a>
          <nav className="desktop-nav" aria-label="Main">
            {nav.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          </nav>
          <MobileNav links={nav} />
        </div>
      </header>

      <main id="main">
        <section className="wrap hero" id="home">
          <div>
            <h1>Quality engineering for software that <em>moves money</em>.</h1>
            <p className="lede">
              I&apos;m Segun Ayanloye, a QA engineer with 5+ years testing banking, payments and
              fintech products. I also build my own: Clinexas for laboratories and Skulwise for schools.
            </p>
            <div className="actions">
              <a className="button button-primary" href={contactHref}>
                <ContactIcon size={17} aria-hidden="true" /> {profile.email ? "Email me" : "Message me on LinkedIn"}
              </a>
              <a className="button button-quiet" href={profile.cv} target="_blank" rel="noreferrer">
                <Download size={17} aria-hidden="true" /> View my CV
              </a>
            </div>
            <p className="location">Based in Nigeria, working globally</p>
          </div>

          <div className="badge-stage">
            <div className="badge-swing">
              <div className="lanyard" aria-hidden="true" />
              <div className="badge">
                <div className="badge-slot" aria-hidden="true" />
                <Image
                  className="portrait"
                  src="/segun-profile.webp"
                  alt="Portrait of Segun Ayanloye"
                  width={600}
                  height={800}
                  sizes="(max-width: 600px) 240px, 280px"
                  priority
                />
                <p className="badge-name">Segun Ayanloye</p>
                <p className="badge-role">{profile.role}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap section" id="experience">
          <div className="section-head">
            <h2>Experience</h2>
            <p>Four QA roles across a commercial bank, a microfinance bank, a payments company and a software firm.</p>
          </div>
          <ol className="jobs">
            {jobs.map((job) => (
              <li key={job.company}>
                <p className="job-dates">{job.dates}</p>
                <div>
                  <h3>{job.company}</h3>
                  <p className="job-title">{job.title}</p>
                  <p className="job-summary">{job.summary}</p>
                </div>
                {job.highlight && <p className="job-highlight">{job.highlight}</p>}
              </li>
            ))}
          </ol>
        </section>

        <section className="band" id="work">
          <div className="wrap section">
            <div className="section-head">
              <h2>Products I&apos;ve built</h2>
              <p>Building software as well as testing it keeps me close to the people who use it.</p>
            </div>
            <div className="products">
              {products.map((product) => (
                <article key={product.name}>
                  <p className="product-field">{product.field}</p>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <a className="text-link" href={product.link} target="_blank" rel="noreferrer">
                    {product.linkLabel} <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
            <div className="concept">
              <h3>Next idea: {concept.name}</h3>
              <p>{concept.description}</p>
              <a className="text-link" href={contactHref}>
                Talk to me about it <ContactIcon size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="wrap section" id="expertise">
          <div className="section-head">
            <h2>Skills and tools</h2>
          </div>
          <dl className="skills">
            {skills.map((skill) => (
              <div key={skill.name}>
                <dt>{skill.name}</dt>
                <dd>{skill.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="wrap section proof" id="tests">
          <div>
            <h2>This site has its own test suite</h2>
            <p className="proof-intro">
              A QA engineer&apos;s portfolio should be tested. These Playwright checks run on desktop
              and phone screen sizes, and the code shown here is the actual test file.
            </p>
            <p className="run-summary">
              {passed} of {lastRun.tests.length} passed on <time dateTime={lastRun.date}>{lastRun.date}</time>
            </p>
            <ul className="run-list">
              {lastRun.tests.map((test) => (
                <li key={test.title} className={test.passed ? "passed" : "failed"}>
                  {test.passed ? <Check size={17} aria-label="Passed" /> : <X size={17} aria-label="Failed" />}
                  {test.title}
                </li>
              ))}
            </ul>
          </div>
          <figure className="code">
            <figcaption>tests/portfolio.spec.ts</figcaption>
            <pre tabIndex={0} role="region" aria-label="Playwright test file"><code>{spec}</code></pre>
          </figure>
        </section>

        <section className="band" id="about">
          <div className="wrap section about">
            <div>
              <h2>From the laboratory to software</h2>
              <p>
                I hold an HND in Medical Laboratory Science from Kwara State College of Health
                Technology. It gave me a second view of healthcare and diagnostics, and of where technology can improve the service.
              </p>
              <p>
                Across manual testing, automation and product development, I like understanding complex
                workflows, uncovering risks early and helping teams ship with confidence. Good software
                should be dependable, intuitive and valuable to the people who use it.
              </p>
            </div>
            <div>
              <h3>Training</h3>
              <ul className="training">
                {training.map((course) => (
                  <li key={course.name}>{course.name}<span>{course.from}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="wrap section contact" id="contact">
          <h2>Need someone to test it properly?</h2>
          <p>I&apos;m open to QA roles, collaborations and technology projects.</p>
          <div className="actions">
            <a className="button button-primary" href={contactHref}>
              <ContactIcon size={17} aria-hidden="true" /> {profile.email || "Message me on LinkedIn"}
            </a>
            {profile.email && <CopyEmail email={profile.email} />}
          </div>
          <div className="socials">
            {profile.email && (
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={17} aria-hidden="true" /> LinkedIn
              </a>
            )}
            {profile.github && (
              <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
                <Github size={17} aria-hidden="true" /> GitHub
              </a>
            )}
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} Segun Ayanloye</span>
        <a href="#home">Back to top</a>
      </footer>
    </>
  );
}
