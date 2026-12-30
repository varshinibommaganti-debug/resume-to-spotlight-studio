import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  Award,
  Braces,
  Cpu,
  Database,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { ContactForm } from "@/components/ContactForm";
import { certificates, education, profile, projects, skillGroups } from "@/lib/resume";

const description =
  "Portfolio of Bommaganti Varshini, a final-year B.Tech (ECE) student with skills in Java, HTML, CSS and SQL.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bommaganti Varshini — Portfolio" },
      { name: "description", content: description },
      { property: "og:title", content: "Bommaganti Varshini — Portfolio" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
];

const skillIcons: Record<(typeof skillGroups)[number]["key"], LucideIcon> = {
  languages: Braces,
  web: Globe,
  database: Database,
  core: Cpu,
  tools: Wrench,
  soft: Users,
};

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3" />
    </svg>
  );
}

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-border/60 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{index}</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-primary/60 font-display text-sm font-semibold text-primary">
              {profile.initials}
            </span>
            <span className="truncate font-display text-base font-semibold">{profile.name}</span>
          </a>
          <nav aria-label="Sections" className="hidden items-center gap-6 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="shrink-0 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Contact
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative isolate">
          <div aria-hidden="true" className="board-grid absolute inset-0 -z-10" />
          <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-28 md:grid-cols-[minmax(0,1fr)_auto]">
            <div className="rise order-2 md:order-1">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
                {profile.title}
              </p>
              <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
                Bommaganti
                <br />
                <span className="text-primary">Varshini</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                {profile.tagline}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  View projects
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                >
                  Get in touch
                </a>
              </div>
              <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="size-4 text-primary" aria-hidden="true" />
                <span className="capitalize">{profile.location}</span>
              </p>
            </div>
            <div className="rise order-1 md:order-2">
              <div
                role="img"
                aria-label={`${profile.name} photo placeholder`}
                className="relative grid size-40 place-items-center rounded-full bg-card shadow-glow sm:size-64"
              >
                <span className="font-display text-6xl font-semibold text-primary sm:text-8xl">
                  {profile.initials}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-3 rounded-full border border-dashed border-primary/40"
                />
              </div>
            </div>
          </div>
        </section>

        <Section id="about" index="01 / About" title="About me">
          <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {profile.summary}
          </p>
        </Section>

        <Section id="education" index="02 / Education" title="Education">
          <ol className="relative space-y-10 border-l border-border pl-8">
            {education.map((item) => (
              <li key={item.degree} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-0.5 -left-[2.85rem] grid size-7 place-items-center rounded-full border border-primary bg-background text-primary"
                >
                  <GraduationCap className="size-3.5" />
                </span>
                <p className="font-mono text-xs uppercase tracking-widest text-primary">
                  {item.years}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold">{item.degree}</h3>
                <p className="mt-1 text-muted-foreground">
                  {item.institution} · {item.place}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" index="03 / Skills" title="Skills">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => {
              const Icon = skillIcons[group.key];
              return (
                <div
                  key={group.key}
                  className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/60"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-semibold">{group.label}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Section>

        <Section id="projects" index="04 / Projects" title="Projects">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/60 sm:p-8"
              >
                {project.year ? (
                  <p className="font-mono text-xs uppercase tracking-widest text-primary">
                    {project.year}
                  </p>
                ) : null}
                <h3 className="mt-2 font-display text-2xl font-semibold leading-snug">
                  {project.title}
                </h3>
                <ul className="mt-5 space-y-3 text-muted-foreground">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-3 leading-relaxed">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Tech stack">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md bg-accent px-2.5 py-1 font-mono text-xs text-accent-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="certifications" index="05 / Certifications" title="Certifications">
          <ul className="grid gap-4 sm:grid-cols-2">
            {certificates.map((cert) => (
              <li
                key={cert.title}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl border border-border bg-card p-6"
              >
                <span className="grid size-11 place-items-center rounded-full border border-primary/60 text-primary">
                  <Award className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold leading-snug">{cert.title}</h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-wider text-primary">
                    {cert.meta}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{cert.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" index="06 / Contact" title="Get in touch">
          <div className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <ul className="space-y-4">
              <ContactLink href={`mailto:${profile.email}`} label="Email" value={profile.email}>
                <Mail className="size-5" aria-hidden="true" />
              </ContactLink>
              <ContactLink href={`tel:${profile.phone}`} label="Phone" value={profile.phone}>
                <Phone className="size-5" aria-hidden="true" />
              </ContactLink>
              <ContactLink
                href={profile.linkedin}
                label="LinkedIn"
                value={profile.linkedinLabel}
                external
              >
                <LinkedinIcon className="size-5" />
              </ContactLink>
              <ContactLink href={profile.github} label="GitHub" value={profile.githubLabel} external>
                <GithubIcon className="size-5" />
              </ContactLink>
            </ul>
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border/60 py-8">
        <p className="mx-auto max-w-5xl px-5 text-sm text-muted-foreground sm:px-8">
          © {profile.name}
        </p>
      </footer>
    </div>
  );
}

function ContactLink({
  href,
  label,
  value,
  external,
  children,
}: {
  href: string;
  label: string;
  value: string;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-xl border border-border p-4 transition-colors hover:border-primary"
      >
        <span className="grid size-11 place-items-center rounded-lg bg-accent text-primary">
          {children}
        </span>
        <span className="min-w-0">
          <span className="block font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {label}
          </span>
          <span className="block truncate text-sm font-medium group-hover:text-primary sm:text-base">
            {value}
          </span>
        </span>
      </a>
    </li>
  );
}
