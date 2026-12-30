"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "./ThemeProvider";

const LIGHT = ["#ebe9e1", "#bfd7bc", "#85b58c", "#46845e", "#185037"];
const DARK = ["#353636", "#305541", "#438361", "#71ba87", "#b0e6ac"];
const month = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const fullDate = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

type Day = { date: string; weekday: number; contributionCount: number };
type Calendar = { weeks: { contributionDays: Day[] }[]; total: number };

function level(count: number) {
  return count >= 10 ? 4 : count >= 6 ? 3 : count >= 3 ? 2 : count > 0 ? 1 : 0;
}

export function GitHubHeatmap() {
  const { theme } = useTheme();
  const colors = theme === "dark" ? DARK : LIGHT;
  const [calendar, setCalendar] = useState<Calendar | null>(null);
  const [detail, setDetail] = useState("");
  const viewport = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/github?user=ethanxedouard", { signal: controller.signal })
      .then(res => res.json())
      .then(data => { if (data.weeks?.length) setCalendar(data); })
      .catch(() => setCalendar(null));
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (viewport.current) viewport.current.scrollLeft = viewport.current.scrollWidth;
  }, [calendar]);

  if (!calendar) return null;
  const { weeks, total } = calendar;
  const activeDays = weeks.reduce((sum, week) =>
    sum + week.contributionDays.filter(day => day.contributionCount > 0).length, 0);

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5 text-[var(--ink2)]">
      <div className="mb-4 flex flex-wrap items-baseline gap-x-2 text-xs">
        <strong className="text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {total.toLocaleString()}
        </strong>
        contributions in the last year
      </div>
      <div ref={viewport} className="overflow-x-auto" onPointerLeave={() => setDetail("")}>
        <div className="flex min-w-[550px] gap-0.5 pb-1 font-mono text-[10px]">
          <div className="sticky left-0 z-10 grid w-8 shrink-0 grid-rows-[repeat(7,1fr)] gap-0.5 bg-[var(--card)] pt-5 leading-none">
            {["Mon", "Wed", "Fri"].map((label, i) => (
              <span key={label} className="self-center" style={{ gridRow: 2 + i * 2 }}>{label}</span>
            ))}
          </div>
          {weeks.map(({ contributionDays }, i) => {
            const first = contributionDays[0].date;
            const start = contributionDays.find(day => day.date.endsWith("-01"));
            return (
              <div key={first} className="min-w-0 flex-1">
                <div className="h-5">
                  {start && i < weeks.length - 2 && month.format(new Date(start.date))}
                </div>
                <div className="grid grid-rows-[repeat(7,1fr)] gap-0.5">
                  {contributionDays.map(({ date, weekday, contributionCount: count }) => {
                    const label = `${count} contribution${count === 1 ? "" : "s"} · ${fullDate.format(new Date(date))}`;
                    return (
                      <div
                        key={date}
                        role="img"
                        aria-label={label}
                        onPointerEnter={() => setDetail(label)}
                        onPointerDown={() => setDetail(label)}
                        className="aspect-square rounded-[2px] hover:ring-1 hover:ring-[var(--ink)]"
                        style={{ gridRow: weekday + 1, background: colors[level(count)] }}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
        <span>{detail || `${activeDays} active days`}</span>
        <div className="flex items-center gap-1">
          Less
          {colors.map(color => (
            <span key={color} className="w-2.5 h-2.5 rounded-[2px]" style={{ background: color }} />
          ))}
          More
        </div>
      </div>
    </div>
  );
}
