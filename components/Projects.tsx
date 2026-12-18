import Link from "next/link";
import Image from "next/image";
import { SectionLabel } from "./SectionLabel";
import { PROJECTS } from "@/lib/data";

function ClockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

export function Projects() {
  return (
    <section id="projects" className="px-8 py-14">
      <div className="mb-8 pb-3.5" style={{ borderBottom: "1px solid var(--border2)" }}>
        <SectionLabel>projects</SectionLabel>
      </div>

      <div className="flex flex-col gap-5">
        {PROJECTS.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group block rounded-[10px] overflow-hidden border transition-all duration-200"
            style={{
              background: "var(--card)",
              borderColor: "var(--border)",
              boxShadow: "var(--shadow)",
              textDecoration: "none",
            }}
          >
            {/* Mockup image area */}
            <div
              className="relative w-full overflow-hidden border-b"
              style={{ height: "215px", borderColor: "var(--border2)" }}
            >
              <Image
                src={`/projects/${project.slug}.png`}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Card body */}
            <div className="px-5 pt-4 pb-4">
              <div className="flex justify-between items-start mb-1.5">
                <span
                  className="text-[16px] font-semibold tracking-tight"
                  style={{ color: "var(--ink)", letterSpacing: "-0.01em" }}
                >
                  {project.title}
                </span>
                <span
                  className="text-[15px] flex-shrink-0 pl-2 transition-transform duration-200 group-hover:translate-x-0.5"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    color: "var(--ink3)",
                  }}
                >
                  →
                </span>
              </div>

              <p
                className="text-[13.5px] leading-[1.65] mb-3.5"
                style={{ color: "var(--ink2)" }}
              >
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-3.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11.5px] px-2.5 py-[3px] rounded"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      letterSpacing: "0.02em",
                      background: "var(--tag-bg)",
                      color: "var(--tag-text)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div
                className="flex items-center gap-4 pt-3"
                style={{ borderTop: "1px solid var(--border2)" }}
              >
                <span
                  className="flex items-center gap-1.5 text-[11px] tracking-[0.03em]"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: "var(--ink3)" }}
                >
                  <ClockIcon />
                  {project.date}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
