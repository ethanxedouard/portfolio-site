"use client";

import type { PointerEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { SectionLabel } from "./SectionLabel";
import { PROJECTS } from "@/lib/data";

function positionPreview(row: HTMLAnchorElement, x: number, y: number, animate = false) {
  const rect = row.getBoundingClientRect();
  const margin = 16;
  const gap = 24;
  const viewport = document.documentElement.clientWidth;
  const width = Math.min(410, viewport - 2 * margin, window.innerHeight * 0.75);
  const height = width * 9 / 16;
  const fitsRight = x + gap + width <= viewport - margin;
  const fitsLeft = x - gap - width >= margin;
  let left = x + gap;
  let top = y - height / 2;

  if (!fitsRight && fitsLeft) {
    left = x - gap - width;
  } else if (!fitsRight) {
    left = Math.max(margin, Math.min(x - width / 2, viewport - width - margin));
    top = y > window.innerHeight / 2 ? y - gap - height : y + gap;
  }
  top = Math.max(margin, Math.min(top, window.innerHeight - height - margin));

  row.style.setProperty("--preview-width", `${width}px`);
  row.style.setProperty("--preview-x", `${left - rect.left}px`);
  row.style.setProperty("--preview-y", `${top - rect.top}px`);
  row.style.setProperty("--follow", animate ? "130ms" : "0ms");
}

function followPointer(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType === "touch") return;
  positionPreview(event.currentTarget, event.clientX, event.clientY, event.type === "pointermove");
}

export function Projects() {
  return (
    <section id="projects" className="px-8 py-14">
      <div className="border-b border-[var(--border2)] pb-3.5">
        <SectionLabel>projects</SectionLabel>
      </div>

      {PROJECTS.map((project) => (
        <Link
          key={project.slug}
          href={`/projects/${project.slug}`}
          onFocus={(event) => {
            const row = event.currentTarget;
            const rect = row.getBoundingClientRect();
            if (row.matches(":focus-visible")) {
              positionPreview(row, rect.right, rect.top + rect.height / 2);
            }
          }}
          onPointerEnter={followPointer}
          onPointerMove={followPointer}
          className="group relative block border-b border-[var(--border2)] py-5 no-underline"
        >
          <h3 className="text-[16px] font-semibold tracking-tight text-[var(--ink)] group-hover:underline underline-offset-4">
            {project.title}
          </h3>
          <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--ink2)]">
            {project.tagline}
          </p>
          <div className="pointer-events-none absolute left-0 top-0 translate-x-[var(--preview-x)] translate-y-[var(--preview-y)] z-10 aspect-video w-[var(--preview-width,100%)] max-w-[410px] overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--card)] opacity-0 shadow-lg motion-safe:[transition:opacity_150ms,transform_var(--follow,0ms)_ease-out] group-focus-visible:opacity-100 [@media(hover:hover)]:group-hover:opacity-100">
            <Image
              src={project.coverImage || `/projects/${project.slug}.png`}
              alt=""
              fill
              sizes="410px"
              className="object-contain"
            />
          </div>
        </Link>
      ))}
    </section>
  );
}
