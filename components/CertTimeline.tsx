// components/CertTimeline.tsx
"use client";

import { motion, type Variants } from "framer-motion";
import { certTimeline, featuredCert, certCategories } from "@/data/certifications";

const stops = certTimeline();
const all = [featuredCert, ...certCategories.flatMap((c) => c.certs)];
const issuers = new Set(all.map((c) => c.logo)).size;
const latest = stops.filter((s) => !s.yearOnly).at(-1)?.issued;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthsBetween = (a: string, b: string) => {
  const n = (s: string) => Number(s.split(" ")[1]) * 12 + MONTHS.indexOf(s.split(" ")[0]);
  return n(b) - n(a);
};

// One-shot entry: the line draws from left to right and each stop pops in after it
const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.11 } } };
const stop: Variants = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};
const line: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 } },
};

/** Scrolls the page to a certificate's card and gives it a short highlight. */
function goTo(id: string) {
  const card = document.getElementById(`cert-${id}`);
  if (!card) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  card.classList.remove("cert-flash");
  void card.offsetWidth; // restart the highlight if it is clicked again
  card.classList.add("cert-flash");
  card.addEventListener("animationend", () => card.classList.remove("cert-flash"), { once: true });
}

/** "Journey" strip: every certificate on one line, oldest to newest. Each name jumps to its card. */
export default function CertTimeline() {
  const first = stops.find((s) => !s.yearOnly)?.issued;

  return (
    <section aria-label="Certification timeline" className="@container space-y-4">
      <div className="flex items-center gap-3">
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">Journey</h3>
        <span aria-hidden="true" className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
        <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          <span className="hidden sm:inline">{all.length} credentials · {issuers} issuers · </span>since {first}
        </span>
      </div>

      {/* Swipes sideways when there isn't room for every stop; the right edge fades to show there is more */}
      <div className="-mx-6 overflow-x-auto px-6 [scrollbar-width:none] @max-3xl:[mask-image:linear-gradient(to_right,black_82%,transparent)] md:-mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
        <motion.ol
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="flex min-w-max pb-1 @3xl:min-w-0"
        >
          {stops.map((s, i) => {
            const next = stops[i + 1];
            // A long wait between two certificates is drawn dashed, so the spacing stays honest
            const gap = next && !next.yearOnly && !s.yearOnly && monthsBetween(s.issued, next.issued) > 3;
            const isLatest = s.issued === latest;
            return (
              <motion.li key={s.issued} variants={stop} className="group/stop relative w-36 shrink-0 pr-4 @3xl:w-auto @3xl:flex-1">
                <p className={`mb-2 font-mono text-[10px] uppercase tracking-wider ${s.yearOnly ? "text-zinc-400 dark:text-zinc-500" : "text-zinc-500 dark:text-zinc-400"}`}>
                  {s.issued}
                  {s.yearOnly && <span className="normal-case tracking-normal"> · month n/a</span>}
                  {isLatest && (
                    <span className="ml-2 rounded-full border border-zinc-300 bg-zinc-50 px-1.5 py-px align-[1px] text-[8px] tracking-widest text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      Latest
                    </span>
                  )}
                </p>

                <div className="relative flex h-3 items-center">
                  {next && (
                    <motion.span
                      aria-hidden="true"
                      variants={line}
                      className={`absolute left-1.5 -right-1.5 top-1/2 origin-left border-t ${gap || next.yearOnly ? "border-dashed border-zinc-300 dark:border-zinc-700" : "border-zinc-300 dark:border-zinc-600"}`}
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={`relative h-3 w-3 rounded-full border transition-[background-color,border-color,scale] duration-300 group-hover/stop:scale-125 ${
                      isLatest
                        ? "border-zinc-900 bg-zinc-900 ring-4 ring-zinc-900/10 dark:border-zinc-100 dark:bg-zinc-100 dark:ring-zinc-100/10"
                        : s.yearOnly
                          ? "border-dashed border-zinc-400 bg-white dark:border-zinc-500 dark:bg-zinc-950"
                          : "border-zinc-400 bg-white group-hover/stop:border-zinc-900 group-hover/stop:bg-zinc-900 dark:border-zinc-500 dark:bg-zinc-950 dark:group-hover/stop:border-zinc-100 dark:group-hover/stop:bg-zinc-100"
                    }`}
                  />
                </div>

                <ul className="mt-3 space-y-2">
                  {s.certs.map((c) => (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => goTo(c.id)}
                        aria-label={`${c.title}, ${c.issued}. Go to the certificate`}
                        className="group/name -mx-1.5 block rounded-md px-1.5 py-0.5 text-left transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400 dark:hover:bg-zinc-800/70"
                      >
                        <span className="block font-serif text-[15px] italic leading-tight text-zinc-700 transition-colors group-hover/name:text-zinc-950 dark:text-zinc-300 dark:group-hover/name:text-white">
                          {c.nick}
                        </span>
                        <span className="block font-mono text-[9px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                          {c.logo === "ibm" ? "IBM" : c.logo === "harvard" ? "Harvard" : c.logo === "cisco" ? "Cisco" : "Google"}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </section>
  );
}
