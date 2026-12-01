import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { Reveal } from '../Reveal';
import { Magnetic, WordReveal } from '../fx/FxKit';
import {
  SERVICE_CATEGORIES,
  SERVICE_GOALS,
  SERVICES,
} from '../../data/servicesContent';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * StackBuilder — the interactive "build sheet".
 *
 * Visitors tick the services they think they need and the sheet wires them
 * into a live draft: chips, discipline coverage, and a running readout.
 * The draft travels straight into the free-audit CTA.
 */
export const StackBuilder: React.FC<{ onOpenAudit: () => void }> = ({ onOpenAudit }) => {
  const reduceMotion = useReducedMotion();
  const [picked, setPicked] = useState<Set<string>>(() => new Set(SERVICE_GOALS[0].slugs));
  const [presetId, setPresetId] = useState<string | null>(SERVICE_GOALS[0].id);

  const toggle = (slug: string) => {
    setPresetId(null);
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };

  const applyPreset = (id: string) => {
    const goal = SERVICE_GOALS.find((g) => g.id === id);
    if (!goal) return;
    setPicked(new Set(goal.slugs));
    setPresetId(id);
  };

  const clear = () => {
    setPicked(new Set());
    setPresetId(null);
  };

  const count = picked.size;
  const pickedServices = useMemo(() => SERVICES.filter((s) => picked.has(s.slug)), [picked]);
  const perCategory = SERVICE_CATEGORIES.map((cat) => ({
    ...cat,
    total: SERVICES.filter((s) => s.category === cat.id).length,
    marked: SERVICES.filter((s) => s.category === cat.id && picked.has(s.slug)).length,
  }));
  const covered = perCategory.filter((c) => c.marked > 0).length;

  const note =
    count === 0
      ? 'A blank sheet. Tick a few services — or start from an outcome above — and the draft draws itself.'
      : covered === 1
        ? 'Everything sits in one discipline. A second one is usually where the compounding starts.'
        : 'Disciplines wired into one draft. This is the stack we would pressure-test first.';

  return (
    <section id="build-sheet" className="relative overflow-hidden bg-white py-14 md:py-16">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="dz-kicker">Interactive &middot; build sheet</span>
          </Reveal>
          <WordReveal
            text="Mark what you need. Watch the system form."
            highlight="system form."
            accent="serif"
            delay={0.08}
            className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl md:text-4xl"
          />
          <Reveal delay={0.14}>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Tick the services you think you need. The sheet wires them into one draft — bring it
              to a free audit and we&rsquo;ll pressure-test it, line by line.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.06} className="mt-10">
          <div className="relative rounded-[26px] border border-slate-200 bg-[#FCFBF8] p-4 shadow-[0_46px_100px_-70px_rgba(15,23,42,0.55)] sm:p-6 lg:p-7">
            {/* sheet header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-slate-300 pb-3">
              <span className="inline-flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500 sm:text-[10px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C61A1A]" />
                Fig. 05 &middot; build sheet
              </span>
              <span
                aria-live="polite"
                className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-[#C61A1A] sm:text-[10px]"
              >
                {pad(count)} / {pad(SERVICES.length)} marked
              </span>
            </div>

            {/* outcome presets */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-1 w-full font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400 sm:w-auto">
                Start from an outcome
              </span>
              {SERVICE_GOALS.map((g) => {
                const active = presetId === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => applyPreset(g.id)}
                    aria-pressed={active}
                    className={`inline-flex min-h-9 cursor-pointer items-center rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors duration-200 ${
                      active
                        ? 'border-[#C61A1A] bg-[#C61A1A] text-white'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-red-300 hover:text-[#C61A1A]'
                    }`}
                  >
                    {g.short}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-12">
              {/* --------------------------------------------- checklist */}
              <div className="lg:col-span-7">
                <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                  {perCategory.map((cat, ci) => {
                    const list = SERVICES.filter((s) => s.category === cat.id);
                    const labelId = `build-cat-${cat.id}`;
                    return (
                      <div key={cat.id} role="group" aria-labelledby={labelId}>
                        <div className="flex items-baseline gap-2 border-b border-slate-300/80 pb-1.5">
                          <span className="font-mono text-[9px] font-bold tabular-nums text-[#C61A1A]">
                            {pad(ci + 1)}
                          </span>
                          <span
                            id={labelId}
                            className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-600"
                          >
                            {cat.label}
                          </span>
                          <span aria-hidden="true" className="min-w-3 flex-1 -translate-y-[3px] border-b border-dotted border-slate-300" />
                          <span className="font-mono text-[9px] tabular-nums text-slate-400">
                            {pad(cat.marked)}
                            <span className="text-slate-300"> / {pad(cat.total)}</span>
                          </span>
                        </div>

                        <div className="mt-1">
                          {list.map((s) => {
                            const on = picked.has(s.slug);
                            return (
                              <label
                                key={s.slug}
                                className="group flex cursor-pointer items-center gap-2.5 rounded-sm border-b border-slate-200/70 py-[7px] transition-colors last:border-0 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#C61A1A] has-[:focus-visible]:ring-offset-1"
                              >
                                <input
                                  type="checkbox"
                                  className="sr-only"
                                  checked={on}
                                  onChange={() => toggle(s.slug)}
                                />
                                <span
                                  aria-hidden="true"
                                  className={`flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-[4px] border transition-colors duration-200 ${
                                    on
                                      ? 'border-[#C61A1A] bg-[#C61A1A]'
                                      : 'border-slate-300 bg-white group-hover:border-slate-400'
                                  }`}
                                >
                                  <Check
                                    strokeWidth={3.5}
                                    className={`h-2.5 w-2.5 text-white transition-transform duration-200 ${
                                      on ? 'scale-100' : 'scale-0'
                                    }`}
                                  />
                                </span>
                                <span
                                  className={`min-w-0 flex-1 text-[12.5px] font-semibold leading-snug transition-colors ${
                                    on ? 'text-slate-900' : 'text-slate-600 group-hover:text-slate-900'
                                  }`}
                                >
                                  {s.name}
                                </span>
                                <span
                                  className={`hidden shrink-0 font-mono text-[8.5px] uppercase tracking-[0.04em] transition-colors xl:inline ${
                                    on ? 'text-[#C61A1A]/70' : 'text-slate-300 group-hover:text-slate-400'
                                  }`}
                                >
                                  {s.deliverables[0]}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.14em] text-slate-400">
                  Tap a row to add or remove it from your draft.
                </p>
              </div>

              {/* ------------------------------------------------ readout */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_-40px_rgba(15,23,42,0.4)]">
                  <div className="flex items-center justify-between border-b border-slate-100 bg-[#FCFBF8] px-4 py-2.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    <span>Your draft</span>
                    <span className="inline-flex items-center gap-1.5 text-[#C61A1A]">
                      <span className="h-1 w-1 rounded-full bg-[#C61A1A]" />
                      Live
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="flex items-end justify-between gap-4">
                      <div className="flex items-baseline gap-1.5" aria-hidden="true">
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={count}
                            initial={reduceMotion ? false : { y: 10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={reduceMotion ? undefined : { y: -10, opacity: 0 }}
                            transition={{ duration: 0.18 }}
                            className="font-mono text-[40px] font-extrabold leading-none tabular-nums tracking-tight text-slate-900"
                          >
                            {pad(count)}
                          </motion.span>
                        </AnimatePresence>
                        <span className="font-mono text-[11px] text-slate-400">/ {SERVICES.length}</span>
                      </div>
                      <span className="pb-0.5 text-right font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-slate-400">
                        Services
                        <br />
                        marked
                      </span>
                    </div>

                    <div className="mt-3 flex min-h-[64px] flex-wrap content-start gap-1.5">
                      <AnimatePresence mode="popLayout" initial={false}>
                        {pickedServices.map((s) => (
                          <motion.span
                            layout
                            key={s.slug}
                            initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.85 }}
                            transition={{ duration: 0.2 }}
                            className="inline-flex items-center gap-1.5 rounded-md border border-red-200 bg-[#FEF3F3] px-2 py-1 text-[10px] font-bold text-slate-700"
                          >
                            <span className="font-mono text-[8px] font-bold tabular-nums text-[#C61A1A]">
                              {pad(SERVICES.findIndex((x) => x.slug === s.slug) + 1)}
                            </span>
                            {s.name}
                          </motion.span>
                        ))}
                      </AnimatePresence>
                      {count === 0 && (
                        <span className="w-full rounded-md border border-dashed border-slate-300 px-3 py-4 text-center font-mono text-[9px] uppercase tracking-[0.12em] text-slate-400">
                          No marks yet — tick a service to begin
                        </span>
                      )}
                    </div>

                    <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3">
                      {perCategory.map((cat) => (
                        <div
                          key={cat.id}
                          className="flex items-baseline gap-2 text-[10px] font-bold uppercase tracking-[0.1em]"
                        >
                          <span
                            aria-hidden="true"
                            className={`h-1 w-1 rotate-45 ${
                              cat.marked > 0 ? 'bg-[#C61A1A]' : 'bg-slate-300'
                            }`}
                          />
                          <span className={cat.marked > 0 ? 'text-slate-700' : 'text-slate-400'}>
                            {cat.label}
                          </span>
                          <span aria-hidden="true" className="min-w-3 flex-1 -translate-y-[3px] border-b border-dotted border-slate-200" />
                          <span
                            className={`font-mono tabular-nums ${
                              cat.marked > 0 ? 'text-slate-900' : 'text-slate-300'
                            }`}
                          >
                            {pad(cat.marked)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <p className="mt-4 border-t border-slate-100 pt-3 text-[12px] leading-relaxed text-slate-500">
                      {note}
                    </p>

                    <div className="mt-4 flex flex-col gap-2">
                      <Magnetic>
                        <button
                          onClick={onOpenAudit}
                          className="dz-btn-shine inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C61A1A] px-5 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#9E1414] hover:shadow-lg group"
                        >
                          <span>Validate This Draft — Free Audit</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </button>
                      </Magnetic>
                      {count > 0 && (
                        <button
                          type="button"
                          onClick={clear}
                          className="cursor-pointer text-center font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400 transition-colors hover:text-[#C61A1A]"
                        >
                          Clear sheet
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                <p className="dz-annot mt-3 text-center text-[13px] text-slate-500">
                  Fig. 05a — a draft, nothing binding
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
