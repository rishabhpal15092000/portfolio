import Link from "next/link";
import ContactForm from "./components/ContactForm";
import {
  profile,
  summary,
  projects,
  skills,
  experience,
  education,
} from "@/lib/data";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-4xl flex-1 px-6">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function Nav() {
  const links = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ];
  return (
    <header className="sticky top-0 z-20 border-b border-border/60 bg-background/80 backdrop-blur">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <Link href="#" className="font-mono text-sm font-bold tracking-tight">
          RP<span className="text-accent">.</span>
        </Link>
        <ul className="hidden gap-6 text-sm text-muted sm:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="transition hover:text-foreground">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-glow -mx-6 px-6 py-20 sm:py-28">
      <p className="font-mono text-sm text-accent">Hi, I&apos;m</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-6xl">
        {profile.name}
      </h1>
      <p className="mt-3 text-lg font-medium text-muted sm:text-xl">
        {profile.title}
      </p>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
        {profile.tagline}
      </p>
      <div className="mt-8 flex flex-wrap gap-3 text-sm">
        <a
          href="#contact"
          className="rounded-lg bg-accent px-5 py-2.5 font-semibold text-background transition hover:bg-accent-dim"
        >
          Get in touch
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-border px-5 py-2.5 font-medium transition hover:border-accent/60"
        >
          GitHub
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-border px-5 py-2.5 font-medium transition hover:border-accent/60"
        >
          LinkedIn
        </a>
        <a
          href={profile.gitlab}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-border px-5 py-2.5 font-medium transition hover:border-accent/60"
        >
          GitLab
        </a>
      </div>
      <p className="mt-6 font-mono text-xs text-muted">📍 {profile.location}</p>
    </section>
  );
}

function SectionHeading({ n, title }: { n: string; title: string }) {
  return (
    <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold tracking-tight">
      <span className="font-mono text-sm text-accent">{n}</span>
      {title}
    </h2>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-20 py-16">
      <SectionHeading n="01" title="About" />
      <p className="text-base leading-relaxed text-muted">{summary}</p>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-16">
      <SectionHeading n="02" title="Technical Skills" />
      <div className="grid gap-5 sm:grid-cols-2">
        {skills.map((s) => (
          <div
            key={s.group}
            className="rounded-xl border border-border bg-card p-5"
          >
            <h3 className="mb-3 font-mono text-sm font-semibold text-accent">
              {s.group}
            </h3>
            <div className="flex flex-wrap gap-2">
              {s.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-border bg-background px-2.5 py-1 text-xs text-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 py-16">
      <SectionHeading n="03" title="AI Projects" />
      <div className="space-y-6">
        {projects.map((p) => (
          <article
            key={p.name}
            className="rounded-xl border border-border bg-card p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-accent transition hover:underline"
              >
                View on GitHub ↗
              </a>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.stack.map((t) => (
                <span
                  key={t}
                  className="rounded-md bg-accent/10 px-2 py-0.5 font-mono text-xs text-accent"
                >
                  {t}
                </span>
              ))}
            </div>
            <ul className="mt-4 space-y-2">
              {p.points.map((pt, i) => (
                <li
                  key={i}
                  className="flex gap-2 text-sm leading-relaxed text-muted"
                >
                  <span className="mt-1 text-accent">▹</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-16">
      <SectionHeading n="04" title="Experience" />
      <div className="space-y-8">
        {experience.map((job) => (
          <div
            key={job.company}
            className="border-l-2 border-border pl-5 sm:pl-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold">
                {job.role}{" "}
                <span className="text-accent">· {job.company}</span>
              </h3>
              <span className="font-mono text-xs text-muted">
                {job.period}
              </span>
            </div>
            <p className="mt-0.5 font-mono text-xs text-muted">
              {job.location}
            </p>
            <ul className="mt-3 space-y-2">
              {job.points.map((pt, i) => (
                <li
                  key={i}
                  className="flex gap-2 text-sm leading-relaxed text-muted"
                >
                  <span className="mt-1 text-accent">▹</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="scroll-mt-20 py-16">
      <SectionHeading n="05" title="Education" />
      {education.map((ed) => (
        <div
          key={ed.school}
          className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-border bg-card p-5"
        >
          <div>
            <h3 className="font-semibold">{ed.degree}</h3>
            <p className="text-sm text-muted">{ed.school}</p>
          </div>
          <span className="font-mono text-xs text-muted">{ed.year}</span>
        </div>
      ))}
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-16">
      <SectionHeading n="06" title="Get in touch" />
      <p className="mb-8 max-w-xl text-base leading-relaxed text-muted">
        Have a role, a project, or just want to talk shop about GenAI and
        backend systems? Send a message below — it lands straight in my inbox —
        or reach me directly at{" "}
        <a
          href={`mailto:${profile.email}`}
          className="text-accent hover:underline"
        >
          {profile.email}
        </a>
        .
      </p>
      <ContactForm />
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 py-8">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-6 text-xs text-muted">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <div className="flex gap-4 font-mono">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href={profile.gitlab}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            GitLab
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-foreground"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
