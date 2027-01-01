import { readFileSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import {
  ArrowUpRight, Check, Github, Linkedin, Mail, Phone, Rocket, ShieldCheck, Sparkles, Workflow, X,
} from "lucide-react";
import { CopyEmail } from "@/components/CopyEmail";
import { MobileNav } from "@/components/MobileNav";
import { concept, expertise, jobs, nav, products, profile, siteUrl, skills, students, teaching, training } from "./content";
import lastRunData from "./last-run.json";

const lastRun: { date: string; tests: { title: string; passed: boolean }[] } = lastRunData;

// The page is static, so this reads the real test file once, at build time.
const spec = readFileSync(join(process.cwd(), "tests/portfolio.spec.ts"), "utf8").trim();

const contactHref = profile.email ? `mailto:${profile.email}` : profile.linkedin;
const ContactIcon = profile.email ? Mail : Linkedin;

const expertiseIcons = [ShieldCheck, Workflow, Rocket];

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
            <p className="eyebrow hero-eyebrow">
              <span className="status-dot" aria-hidden="true" /> Software quality assurance · Technology
            </p>
            <h1>
              Building quality software. <em>Creating technology</em> that matters.
            </h1>
            <p className="lede">
              I&apos;m <strong>Segun Ayanloye</strong> — a QA Engineer and Technology Entrepreneur focused
              on software quality, test automation and building practical digital products.
            </p>
            <div className="actions">
              <a className="button button-primary" href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={18} aria-hidden="true" /> Message me on LinkedIn
              </a>
              <a className="cv-link" href={profile.cv} target="_blank" rel="noreferrer">
                View my CV <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <p className="credential">
              {teaching.trained} QA engineers trained. Founder of {teaching.roles[0].place}.
            </p>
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

        <section className="wrap section" id="about">
          <p className="eyebrow">01 / About</p>
          <h2>Curious by nature. <em>Quality-minded by practice.</em></h2>
          <div className="about">
            <p className="about-lead">
              I work at the intersection of <em>software quality</em> and <em>technology innovation</em>.
            </p>
            <div className="about-body">
              <p>
                My work is driven by a simple belief: great software should do more than function — it
                should be dependable, intuitive and valuable to the people who use it.
              </p>
              <p>
                With experience spanning manual testing, test automation and product development, I enjoy
                understanding complex workflows, uncovering risks early and helping teams ship with confidence.
              </p>
              <p>
                Beyond QA, I build and grow technology products that solve real operational problems
                across industries.
              </p>
              <a className="text-link" href="#contact">
                Start a conversation <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="wrap section section-joined" id="expertise">
          <div className="section-head">
            <div>
              <p className="eyebrow">02 / Expertise</p>
              <h2>How I bring <em>value to the table.</em></h2>
            </div>
            <p>A blend of structured testing, technical curiosity and a product-builder mindset.</p>
          </div>
          <div className="expertise">
            {expertise.map((item, index) => {
              const Icon = expertiseIcons[index];
              return (
                <a className="expertise-card" key={item.title} href={item.href}>
                  <span className="card-top">
                    <span aria-hidden="true">0{index + 1}</span>
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <ArrowUpRight className="card-arrow" size={19} aria-hidden="true" />
                </a>
              );
            })}
          </div>
          <div className="tools">
            <h3 className="eyebrow"><Sparkles size={18} aria-hidden="true" /> Tools &amp; capabilities</h3>
            <dl>
              {skills.map((skill) => (
                <div key={skill.name}>
                  <dt>{skill.name}</dt>
                  <dd>{skill.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="wrap section section-joined" id="experience">
          <div className="section-head">
            <div>
              <p className="eyebrow">03 / Career journey</p>
              <h2>Experience built <em>across financial technology.</em></h2>
            </div>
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

        <section className="wrap section section-joined" id="teaching">
          <p className="eyebrow">04 / Teaching</p>
          <h2>Training the next <em>QA engineers.</em></h2>
          <div className="teaching">
            <div>
              <p className="trained"><strong>{teaching.trained}</strong> QA engineers trained</p>
              <ul className="countries" aria-label="Countries">
                {teaching.countries.map((country) => <li key={country}>{country}</li>)}
              </ul>
            </div>
            <ul className="teaching-roles">
              {teaching.roles.map((role) => (
                <li key={role.place}>
                  <h3>{role.place}</h3>
                  <p>{role.title}</p>
                </li>
              ))}
            </ul>
          </div>
          <h3 className="students-title">From my students</h3>
          <ul className="students">
            {students.map((student) => (
              <li key={student.name}>
                <figure>
                  <blockquote>“{student.quote}”</blockquote>
                  <figcaption>
                    <Image src={student.photo} alt={`Portrait of ${student.name}`} width={88} height={88} />
                    <span>
                      <strong>{student.name}</strong>
                      {student.role}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        <section className="band" id="work">
          <div className="wrap section">
            <div className="section-head">
              <div>
                <p className="eyebrow">05 / Selected work</p>
                <h2>Ideas turned into <em>digital experiences.</em></h2>
              </div>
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

        <section className="wrap section proof" id="tests">
          <div>
            <p className="eyebrow">06 / Quality in practice</p>
            <h2>This site has <em>its own test suite.</em></h2>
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

        <section className="band" id="background">
          <div className="wrap section background">
            <div>
              <p className="eyebrow">07 / Beyond software</p>
              <h2>Different disciplines. <em>One curiosity for impact.</em></h2>
              <p>
                I hold an HND in Medical Laboratory Science from Kwara State College of Health Technology.
                It gives me an additional perspective on healthcare, diagnostics and the opportunities for
                technology to improve service delivery.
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
          <p className="eyebrow">08 / Contact</p>
          <h2>Have a challenge worth <em>solving?</em></h2>
          <p className="contact-intro">
            I&apos;m open to meaningful conversations, collaborations, QA opportunities and technology projects.
          </p>
          <ul className="contact-details">
            {profile.email && (
              <li>
                <Mail size={20} aria-hidden="true" />
                <span>Email</span>
                <a href={contactHref}>{profile.email}</a>
              </li>
            )}
            <li>
              <Phone size={20} aria-hidden="true" />
              <span>Phone</span>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
            </li>
          </ul>
          <div className="actions">
            <a className="button button-primary" href={contactHref}>
              <ContactIcon size={17} aria-hidden="true" /> {profile.email ? "Send me an email" : "Message me on LinkedIn"}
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
