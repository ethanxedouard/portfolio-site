import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Footer } from "@/components/Footer";

import { PROJECTS, getProject } from "@/lib/data";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = getProject(slug);

  if (!project) return {};

  return {
    title: `${project.title} — Ethan Edouard`,
    description: project.tagline,
  };
}

function BackIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  );
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = getProject(slug);
  if (!project) notFound();

  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];

  return (
    <div className="mx-auto max-w-[936px]">
      <article className="px-5 pb-12 pt-8 sm:px-10">
        <header>
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[var(--ink2)]">
            <Link href="/#projects" className="inline-flex items-center gap-2 hover:underline underline-offset-4">
              <BackIcon /> All projects
            </Link>
            <span className="inline-flex items-center gap-2"><CalendarIcon /> {project.date}</span>
          </div>
          <h1 className="mt-10 max-w-[780px] text-balance text-[clamp(2.1rem,6vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.055em]">
            {project.title}
          </h1>
          <p className="mt-4 max-w-[620px] text-base leading-relaxed text-[var(--ink2)] sm:text-lg">
            {project.tagline}
          </p>
          <div className="my-7 flex flex-wrap items-center gap-3 text-sm font-medium">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-[var(--bg)] transition-opacity hover:opacity-80">
                Visit site <ExternalIcon />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-5 py-3 hover:bg-[var(--bg2)]">
                <GithubIcon /> View source
              </a>
            )}
            {project.result && (
              <span className="inline-flex items-center gap-2 text-xs text-[var(--secondary)]">
                <StarIcon /> {project.result}
              </span>
            )}
          </div>
        </header>

        {project.coverImage && (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg2)] p-2 sm:p-5">
            <Image
              src={project.coverImage}
              alt={`Screenshot of ${project.title}`}
              width={1440}
              height={810}
              sizes="(max-width: 936px) 90vw, 816px"
              className="h-auto w-full rounded-lg shadow-md"
              priority
            />
          </div>
        )}

        {project.metrics.length > 0 && (
          <dl className="mt-9 grid grid-cols-2 gap-x-5 gap-y-6 md:grid-cols-4">
            {project.metrics.map(([value, label]) => (
              <div key={label} className="flex flex-col gap-1">
                <dt className="text-[13px] text-[var(--ink2)]">{label}</dt>
                <dd className="order-first text-2xl font-semibold tracking-tight lg:text-3xl">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-10 grid gap-9 border-t border-[var(--border)] py-10 md:grid-cols-[180px_1fr] md:gap-14">
          <aside>
            <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-[var(--ink2)]">Tech stack</h2>
            <ul className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <li key={tag} className="rounded-md bg-[var(--tag-bg)] px-2.5 py-1 font-mono text-xs text-[var(--tag-text)]">{tag}</li>
              ))}
            </ul>
          </aside>
          <div className="space-y-10 leading-[1.8] text-[var(--ink2)] [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-[var(--ink)]">
            <section>
              <h2>Overview</h2>
              <p>{project.overview}</p>
            </section>
            <section>
              <h2>Technical highlights</h2>
              <ul className="divide-y divide-[var(--border)]">
                {project.highlights.map(([name, detail]) => (
                  <li key={name} className="py-3 first:pt-0 last:pb-0">
                    <strong className="font-medium text-[var(--ink)]">{name}</strong> — {detail}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2>Architecture</h2>
              {project.architecture.split("\n\n").map(text => (
                <p key={text} className="mt-4">{text}</p>
              ))}
            </section>
            <section className="border-l-2 border-[var(--secondary)] pl-5">
              <h2>What I learned</h2>
              <p>{project.learned}</p>
            </section>
          </div>
        </div>
        <Link href={`/projects/${next.slug}`} className="group flex items-center justify-between gap-5 border-t border-[var(--border)] pt-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--ink2)]">Next project</span>
            <div className="mt-1 text-2xl font-semibold tracking-tight">{next.title}</div>
          </div>
          <span aria-hidden="true" className="text-3xl motion-safe:transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </article>
      <Footer />
    </div>
  );
}
