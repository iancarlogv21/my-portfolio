// components/GithubSection.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { ArrowUpRight, CalendarDays, Flame, GitCommitHorizontal, Trophy } from "lucide-react";
import SectionLabel from "./SectionLabel";

const USERNAME = "iancarlogv21";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
const levelClass = [
  "bg-zinc-100 dark:bg-zinc-800/80",
  "bg-zinc-300 dark:bg-zinc-700",
  "bg-zinc-400 dark:bg-zinc-500",
  "bg-zinc-600 dark:bg-zinc-300",
  "bg-zinc-900 dark:bg-zinc-50",
];

const fmtDay = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

/** Number that counts up when it scrolls into view. */
function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toLocaleString());

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, value, { duration: 1.2, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [inView, value, mv]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

function computeStats(days: Day[]) {
  const total = days.reduce((s, d) => s + d.count, 0);
  let longest = 0;
  let run = 0;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  // Current streak: count back from today (today may still be empty)
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current++;
    else if (i === days.length - 1) continue;
    else break;
  }
  const best = days.reduce((b, d) => (d.count > b.count ? d : b), days[0]);
  return { total, longest, current, best };
}

export default function GithubSection() {
  const [days, setDays] = useState<Day[] | null>(null);
  const [error, setError] = useState(false);
  const [active, setActive] = useState<Day | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const cardInView = useInView(cardRef, { once: true, amount: 0.2 });

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j: { contributions: Day[] }) => setDays(j.contributions))
      .catch((e) => e?.name !== "AbortError" && setError(true));


    return () => ctrl.abort();
  }, []);

  // Weeks as columns (Sunday-first), padded at the start
  const weeks = useMemo(() => {
    if (!days?.length) return [];
    const pad = new Date(days[0].date + "T00:00:00").getDay();
    const cells: (Day | null)[] = [...Array(pad).fill(null), ...days];
    const cols: (Day | null)[][] = [];
    for (let i = 0; i < cells.length; i += 7) cols.push(cells.slice(i, i + 7));
    return cols;
  }, [days]);

  // One label per month, at the first week where the month changes (kept 3+ columns apart)
  const months = useMemo(() => {
    const labels: { col: number; text: string }[] = [];
    let prevMonth = -1;
    weeks.forEach((week, i) => {
      const first = week.find((d): d is Day => d !== null);
      if (!first) return;
      const date = new Date(first.date + "T00:00:00");
      if (date.getMonth() !== prevMonth) {
        prevMonth = date.getMonth();
        const last = labels[labels.length - 1];
        if (!last || i - last.col >= 3) {
          labels.push({ col: i, text: date.toLocaleDateString("en-US", { month: "short" }) });
        }
      }
    });
    return labels;
  }, [weeks]);

  // The ~370 day squares, created once per data load. Hover only changes `active`,
  // which updates the footer; React reuses this same element tree and skips the grid.
  // Highlight is pure CSS (hover/focus), with no per-cell layers, so it stays smooth.
  const cells = useMemo(
    () =>
      weeks.map((week, wi) =>
        week.map((day, di) =>
          day ? (
            <button
              key={day.date}
              type="button"
              aria-label={`${day.count} contributions on ${fmtDay(day.date)}`}
              onMouseEnter={() => setActive(day)}
              onFocus={() => setActive(day)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(day)}
              style={{ gridRow: di + 2, gridColumn: wi + 2 }}
              className={`aspect-square w-full cursor-pointer rounded-[3px] outline-none transition-transform duration-150 ease-out hover:relative hover:z-20 hover:scale-[1.45] focus-visible:relative focus-visible:z-20 focus-visible:scale-[1.45] focus-visible:ring-1 focus-visible:ring-zinc-500 dark:focus-visible:ring-zinc-300 ${levelClass[day.level]}`}
            />
          ) : null
        )
      ),
    [weeks]
  );

  const stats = useMemo(() => (days?.length ? computeStats(days) : null), [days]);

  // Start scrolled to the most recent weeks on small screens
  useEffect(() => {
    const el = scrollRef.current;
    if (el && weeks.length) el.scrollLeft = el.scrollWidth;
  }, [weeks.length]);

  const statTiles = stats
    ? [
        { icon: GitCommitHorizontal, label: "Contributions", value: stats.total, suffix: "this year" },
        { icon: Flame, label: "Current streak", value: stats.current, suffix: stats.current === 1 ? "day" : "days" },
        { icon: Trophy, label: "Longest streak", value: stats.longest, suffix: stats.longest === 1 ? "day" : "days" },
        { icon: CalendarDays, label: "Best day", value: stats.best.count, suffix: fmtDay(stats.best.date) },
      ]
    : [];

  return (
    <section id="github" className="w-full space-y-5">
      <div className="flex w-full items-center justify-between">
        <SectionLabel>github activity</SectionLabel>
        <a
          href={`https://github.com/${USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 font-mono text-xs uppercase text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          @{USERNAME}
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>

      {/* Stat tiles */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(stats ? statTiles : Array.from({ length: 4 })).map((tile, i) => {
          if (!tile) {
            return (
              <div key={i} className="h-[86px] animate-pulse rounded-2xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/40" />
            );
          }
          const t = tile as (typeof statTiles)[number];
          const Icon = t.icon;
          return (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="group rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-700"
            >
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                <Icon aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110" />
                {t.label}
              </div>
              <p className="mt-2 font-mono text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                <CountUp value={t.value} />
              </p>
              <p className="truncate font-mono text-[10px] text-zinc-500 dark:text-zinc-400">{t.suffix}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Heatmap */}
      <div ref={cardRef} className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
        {error ? (
          <p className="py-10 text-center font-mono text-xs text-zinc-400">
            Couldn&apos;t load contributions right now.{" "}
            <a href={`https://github.com/${USERNAME}`} target="_blank" rel="noopener noreferrer" className="underline">
              View on GitHub ↗
            </a>
          </p>
        ) : !days ? (
          <div className="h-[132px] animate-pulse rounded-xl bg-zinc-50 dark:bg-zinc-900" />
        ) : (
          <>
            <div ref={scrollRef} className="overflow-x-auto pb-1 [scrollbar-width:thin]">
              <motion.div
                initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.4 }}
                animate={cardInView ? { clipPath: "inset(0 0% 0 0)", opacity: 1 } : {}}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                onMouseLeave={() => setActive(null)}
                className="grid min-w-[620px] gap-[3px]"
                style={{
                  gridTemplateColumns: `28px repeat(${weeks.length}, minmax(0, 1fr))`,
                  gridTemplateRows: "auto repeat(7, auto)",
                }}
              >
                {/* Month labels (row 1) */}
                {months.map((m) => (
                  <span
                    key={m.col}
                    style={{ gridRow: 1, gridColumn: `${m.col + 2} / span 4` }}
                    className="pb-1 font-mono text-[10px] text-zinc-400"
                  >
                    {m.text}
                  </span>
                ))}

                {/* Weekday labels (column 1, sticky on small screens) */}
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d, i) => (
                  <span
                    key={d}
                    style={{ gridRow: i + 2, gridColumn: 1 }}
                    className="sticky left-0 z-10 flex items-center bg-white pr-1 font-mono text-[9px] text-zinc-400 dark:bg-[#121214]"
                  >
                    {i % 2 === 1 ? d : ""}
                  </span>
                ))}

                {/* Day cells (built once, so hovering only updates the footer text) */}
                {cells}
              </motion.div>
            </div>

            {/* Footer: selected day + legend */}
            <div className="mt-4 flex flex-col gap-3 border-t border-dashed border-zinc-200 pt-3 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
              <p className="min-h-[16px] font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                {active ? (
                  <>
                    <span className="font-bold text-zinc-900 dark:text-zinc-100">
                      {active.count} {active.count === 1 ? "contribution" : "contributions"}
                    </span>{" "}
                    on {fmtDay(active.date)}
                  </>
                ) : (
                  "Hover or tap a day to see its contributions"
                )}
              </p>
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
                Less
                {levelClass.map((c, i) => (
                  <span key={i} className={`h-[11px] w-[11px] rounded-[3px] ${c}`} />
                ))}
                More
              </div>
            </div>
          </>
        )}
      </div>

    </section>
  );
}
