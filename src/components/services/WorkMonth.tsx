import React, { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { Reveal } from '../Reveal';
import { WordReveal } from '../fx/FxKit';
import { WORK_MONTH_INCLUDES, WORK_WEEK_CYCLE } from '../../data/servicesContent';
import { SketchArrow } from './ServiceGraphics';

/**
 * WorkMonth — "a month on the system", told as a week-by-week ledger.
 *
 * Replaces the shared versus block: this page's job after the grid is to
 * answer "what do I actually get each month", not to compare vendors.
 */
export const WorkMonth: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const uid = useId();
  const [openWeek, setOpenWeek] = useState<string | null>(WORK_WEEK_CYCLE[0].week);

  return (
    <section id="rhythm" className="relative overflow-hidden border-y border-slate-200 bg-[#F7F5F0] py-14 md:py-20">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 bottom-0 select-none font-serif text-[26vw] italic leading-none text-slate-900/[0.035] lg:text-[220px]"
      >
        4w
      </span>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* copy column */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="dz-kicker">Working together</span>
            </Reveal>
            <WordReveal
              text="A month of the system, week by week."
              highlight="week by week."
              accent="serif"
              delay={0.06}
              className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl md:text-4xl"
            />
            <Reveal delay={0.12}>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                No black boxes, no monthly guesswork. Every discipline reports into the same
                four-step loop, so each cycle starts where the last one proved something.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <ul className="mt-7 border-t border-slate-300/70">
                {WORK_MONTH_INCLUDES.map((item) => (
                  <li key={item.title} className="flex items-start gap-3 border-b border-slate-300/70 py-3.5">
                    <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rotate-45 bg-[#C61A1A]/80" />
                    <div>
                      <span className="text-[13px] font-extrabold tracking-tight text-slate-900">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-[12.5px] leading-relaxed text-slate-500">
                        {item.body}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="dz-annot mt-5 text-[15px] leading-snug text-slate-500">
                The loop doesn&rsquo;t reset each month. It compounds.
              </p>
            </Reveal>
          </div>

          {/* week ledger */}
          <Reveal direction="left" delay={0.08} className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-[0_30px_80px_-52px_rgba(15,23,42,0.45)]">
              <div className="flex items-center justify-between border-b border-dashed border-slate-300 bg-[#FCFBF8] px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400 sm:px-5">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C61A1A]" />
                  Fig. 04 &middot; the working month
                </span>
                <span className="hidden sm:inline">4 weeks &middot; 1 loop</span>
              </div>

              {WORK_WEEK_CYCLE.map((w, i) => {
                const open = openWeek === w.week;
                const panelId = `${uid}-week-${w.week}`;
                return (
                  <div key={w.week} className="border-b border-slate-200/80 last:border-0">
                    <button
                      type="button"
                      onClick={() => setOpenWeek(open ? null : w.week)}
                      aria-expanded={open}
                      aria-controls={panelId}
                      className={`group flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left transition-colors sm:gap-4 sm:px-5 ${
                        open ? 'bg-[#FCFBF8]' : 'hover:bg-[#FAF8F5]'
                      }`}
                    >
                      <span
                        className={`w-6 shrink-0 font-mono text-[10px] font-bold tabular-nums transition-colors ${
                          open ? 'text-[#C61A1A]' : 'text-slate-300 group-hover:text-slate-500'
                        }`}
                      >
                        {w.week}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-baseline gap-x-3">
                          <span className="text-[15px] font-extrabold tracking-tight text-slate-900 sm:text-base">
                            {w.title}
                          </span>
                          <span className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-slate-400">
                            Week {w.week}
                          </span>
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          open
                            ? 'rotate-45 border-[#C61A1A] text-[#C61A1A]'
                            : 'border-slate-200 text-slate-400 group-hover:border-slate-300 group-hover:text-slate-600'
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          key={panelId}
                          id={panelId}
                          role="region"
                          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-5 pl-[52px] sm:px-5 sm:pl-[60px]">
                            <p className="max-w-xl text-[13px] leading-relaxed text-slate-600">{w.body}</p>
                            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-slate-400">
                              <span className="font-bold text-[#C61A1A]">Ships</span>
                              {w.ships.map((ship, si) => (
                                <span key={ship} className="inline-flex items-center gap-3">
                                  {si > 0 && (
                                    <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-slate-300" />
                                  )}
                                  {ship}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="flex items-center justify-between gap-4 border-t border-slate-200 bg-[#FCFBF8] px-4 py-3.5 sm:px-5">
                <p className="dz-annot text-[14px] leading-snug text-slate-500">
                  Four weeks, one owner — then the loop runs again.
                </p>
                <SketchArrow className={`h-4 w-8 shrink-0 text-[#C61A1A]/60 ${reduceMotion ? '' : 'dz-nudge'}`} />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
