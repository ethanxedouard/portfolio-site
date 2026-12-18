import { SectionLabel } from "./SectionLabel";
import { PERSON } from "@/lib/data";

const CONTACTS = [
  { label: "Email", href: `mailto:${PERSON.links.email}` },
  { label: "LinkedIn", href: PERSON.links.linkedin },
  { label: "GitHub", href: PERSON.links.github },
];

export function Contact() {
  return (
    <section id="contact" className="px-8 py-14">
      <div className="mb-8 pb-3.5" style={{ borderBottom: "1px solid var(--border2)" }}>
        <SectionLabel>contact</SectionLabel>
      </div>

      <p
        className="text-[14px] mb-6 leading-[1.6]"
        style={{ color: "var(--ink2)" }}
      >
        Want to get in touch? Here are the best ways to reach me.
      </p>

      <div className="grid items-center gap-6 sm:grid-cols-[1fr_34%]">
        <div className="flex flex-col items-start gap-1">
          {CONTACTS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="group grid max-w-full grid-cols-[4rem_minmax(0,1fr)] items-baseline gap-x-3 py-2 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-x-5"
            >
              <span className="font-mono text-xs lowercase tracking-wide text-[var(--ink2)]">{label}</span>
              <span className="text-[13px] sm:text-sm underline decoration-[var(--border)] underline-offset-4 [overflow-wrap:anywhere] transition-colors group-hover:text-[var(--accent)] group-hover:decoration-current">
                {href.replace(/^(mailto:|https?:\/\/)/, "")}
              </span>
            </a>
          ))}
        </div>
        <PixelDesk />
      </div>
    </section>
  );
}

function PixelDesk() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 42"
      shapeRendering="crispEdges"
      className="w-full max-w-[178px] justify-self-center"
    >
      <path fill="currentColor" d="M13 7h32v22H13zM26 29h6v3h6v1H21v-1h5zM2 33h56v2H2zM5 35h2v5H5zM53 35h2v5h-2z"/>
      <path fill="var(--bg)" d="M15 9h28v17H15z"/>
      <path fill="var(--accent)" d="M17 11h7v1h-7zM21 17h8v1h-8zM49 27h6v6h-6zM55 28h2v1h-2zM56 29h1v2h-1zM55 31h1v1h-1z"/>
      <path fill="var(--ink2)" d="M19 14h13v1H19zM30 17h8v1h-8zM21 20h12v1H21zM17 23h4v1h-4zM4 27h7v2H4zM5 29h5v4H5z"/>
      <path fill="#669669" d="M7 27v-9h1v9zM7 25H5v-1H3v-4h2v1h1v2h1zM8 23v-3h1v-2h3v3h-2v2z"/>
      <path className="desk-steam" fill="var(--ink2)" d="M50 25v-3h1v3zM51 22v-2h1v2zM53 24v-3h1v3z" />
      <path className="desk-cursor" fill="var(--accent)" d="M22 23h2v1h-2z"/>
    </svg>
  );
}
