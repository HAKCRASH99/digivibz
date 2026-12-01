import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Flag, Layers } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { Magnetic, ParallaxY, WordReveal } from '../components/fx/FxKit';
import { StackStory } from '../components/services/StackStory';
import { CapabilityPlate } from '../components/services/CapabilityPlate';
import { WorkMonth } from '../components/services/WorkMonth';
import { StackBuilder } from '../components/services/StackBuilder';
import {
  CategoryGlyph,
  CompassRose,
  RouteMapBackdrop,
  SketchArrow,
} from '../components/services/ServiceGraphics';
import {
  SERVICE_CATEGORIES,
  SERVICE_DETAIL_SLUGS,
  SERVICE_GOALS,
  SERVICES,
  SERVICES_CTA,
  SERVICES_INTRO,
  type ServiceCategoryId,
} from '../data/servicesContent';

/** Filter tab option — "all" plus the four disciplines. */
type FilterId = ServiceCategoryId | 'all';

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All Services' },
  ...SERVICE_CATEGORIES.map((c) => ({ id: c.id as FilterId, label: c.label })),
];

const bySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

/*
 * Cards animate individually (own `initial` + `whileInView`) rather than
 * inheriting variants from the grid container: when a filter re-mounts a
 * card that previously exited, a container-level `whileInView` (once: true)
 * has already fired and never re-emits "show", which used to leave the new
 * card stuck at opacity 0 — a blank section. Per-card observers fire on
 * mount even mid-session, so every filter switch reveals its cards.
 */

/**
 * Services page (`/services`) — the capability-plate hero, the
 * scroll-assembled four-layer system, an outcome matcher, the filterable
 * service cards, the working-month ledger, and the interactive build sheet.
 */
export const ServicesPage: React.FC<{ onOpenAudit: () => void }> = ({ onOpenAudit }) => {
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<FilterId>('all');
  const [goalId, setGoalId] = useState(SERVICE_GOALS[0].id);

  const filtered = filter === 'all' ? SERVICES : SERVICES.filter((s) => s.category === filter);
  const goal = SERVICE_GOALS.find((g) => g.id === goalId) ?? SERVICE_GOALS[0];
  const goalIndex = Math.max(0, SERVICE_GOALS.findIndex((g) => g.id === goal.id));

  const countFor = (id: FilterId) =>
    id === 'all' ? SERVICES.length : SERVICES.filter((s) => s.category === id).length;

  const categoryLabel = (id: ServiceCategoryId) =>
    SERVICE_CATEGORIES.find((c) => c.id === id)?.label ?? '';

  /** In-page scroll WITHOUT touching the hash (hash = route switch). */
  const scrollTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth' });
  };

  /** Hero index → filter the grid and travel to it. */
  const jumpToCategory = (id: ServiceCategoryId) => {
    setFilter(id);
    requestAnimationFrame(() => {
      document.getElementById('all-services')?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    });
  };

  const rise = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <div className="bg-white">
      {/* ==================================================================
          1. HERO — headline + orbiting capability map
      =================================================================== */}
      <section id="services-hero" className="relative pt-6 pb-10 md:pt-8 md:pb-12 overflow-hidden bg-white">
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_78%_60%_at_46%_36%,#000_62%,transparent_100%)] opacity-50 pointer-events-none"
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_58%_52%_at_16%_24%,#FCFBF8,transparent_68%)]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 lg:items-center">
            {/* ---------------------------------------------------- copy */}
            <div className="lg:col-span-6 space-y-5">
              <motion.div {...rise(0.05)} className="flex items-center gap-3.5">
                <span className="dz-kicker">Services</span>
                <span aria-hidden="true" className="h-px w-9 bg-slate-200" />
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">
                  Vol. 01 · Field guide
                </span>
              </motion.div>

              <WordReveal
                as="h1"
                text={`${SERVICES.length} Services. One Growth System.`}
                highlight="One Growth System."
                accent="serif"
                delay={0.12}
                className="text-[35px] font-extrabold text-slate-900 tracking-[-0.035em] leading-[1.05] sm:text-5xl md:text-[52px] lg:text-[48px] xl:text-[54px]"
              />

              <motion.p {...rise(0.3)} className="max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
                {SERVICES_INTRO}
              </motion.p>

              <motion.div {...rise(0.4)} className="flex flex-wrap items-center gap-3 pt-1">
                <Magnetic>
                  <button
                    onClick={onOpenAudit}
                    className="dz-btn-shine inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#C61A1A] hover:bg-[#9E1414] text-white font-semibold text-sm sm:text-base rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all active:scale-[0.99] group cursor-pointer"
                  >
                    <span>Get My Free Growth Audit</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Magnetic>
                <a
                  href="#story"
                  onClick={scrollTo('story')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-slate-200 hover:border-[#C61A1A] hover:text-[#C61A1A] bg-white text-slate-800 font-semibold text-sm sm:text-base rounded-xl transition-all group"
                >
                  Explore The System
                  <ArrowRight className="w-4 h-4 rotate-90 group-hover:translate-y-0.5 transition-transform" />
                </a>
              </motion.div>

              <motion.div {...rise(0.5)} className="max-w-md border-t border-slate-200 pt-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
                    Discipline index
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate-300">
                    Select to filter
                  </span>
                </div>
                <div role="group" aria-label="Jump to a discipline" className="mt-2 grid grid-cols-1 gap-x-7 gap-y-1 sm:grid-cols-2">
                  {SERVICE_CATEGORIES.map((c, i) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => jumpToCategory(c.id)}
                      className="group flex items-baseline gap-2 py-1 text-left"
                    >
                      <span className="font-mono text-[9px] tabular-nums text-slate-300 transition-colors group-hover:text-[#C61A1A]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[12px] font-semibold text-slate-600 transition-colors group-hover:text-[#C61A1A]">
                        {c.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="min-w-3 flex-1 -translate-y-[3px] border-b border-dotted border-slate-300 transition-colors group-hover:border-red-300"
                      />
                      <span className="font-mono text-[10px] tabular-nums text-slate-400 transition-colors group-hover:text-slate-900">
                        {String(countFor(c.id)).padStart(2, '0')}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>

              <motion.p
                {...rise(0.56)}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-[#C61A1A]/70" />
                  One accountable team
                </span>
                <span className="h-3 w-px bg-slate-200" />
                <span>5D Growth Framework</span>
              </motion.p>

              <motion.div
                {...rise(0.6)}
                className="flex items-center gap-2.5 pt-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400"
              >
                <span aria-hidden="true" className="relative block h-7 w-px overflow-hidden bg-slate-200">
                  <span
                    className="absolute left-0 top-0 h-2.5 w-px bg-[#C61A1A]"
                    style={{ animation: reduceMotion ? undefined : 'dz-drop 2.6s ease-in-out infinite' }}
                  />
                </span>
                Scroll to assemble the system
              </motion.div>
            </div>

            {/* -------------------------------------- capability plate */}
            <div className="flex justify-center lg:col-span-6">
              <ParallaxY speed={14} className="w-full max-w-[520px]">
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                >
                  <CapabilityPlate />
                </motion.div>
              </ParallaxY>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================
          2. SERVICE INDEX RIBBON — one quiet row of the full stack
      =================================================================== */}
      <div aria-hidden="true" className="group overflow-hidden border-y border-slate-200/80 bg-[#FCFBF8] py-3">
        <div className="dz-marquee overflow-hidden">
          <div className="dz-marquee-track flex w-max items-center gap-8 [animation-duration:58s] group-hover:[animation-play-state:paused]">
            {[...SERVICES, ...SERVICES].map((service, i) => (
              <span
                key={`${service.slug}-${i}`}
                className="flex items-center gap-3 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500"
              >
                <span className="font-mono text-[9px] font-medium tracking-[0.08em] text-slate-400">
                  {String((i % SERVICES.length) + 1).padStart(2, '0')}
                </span>
                {service.name}
                <span className="ml-5 h-1 w-1 shrink-0 rotate-45 bg-[#C61A1A]/70" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ==================================================================
          3. THE SYSTEM — scroll-assembled four layers
      =================================================================== */}
      <StackStory />

      {/* ==================================================================
          4. OUTCOME MATCHER — pick a goal, watch the stack build itself
      =================================================================== */}
      <section id="goals" className="relative py-14 md:py-20 bg-slate-50 border-y border-slate-100 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.5] pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 20%, rgba(198,26,26,0.05) 0%, transparent 45%), radial-gradient(circle at 82% 78%, rgba(198,26,26,0.06) 0%, transparent 45%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <Reveal>
              <span className="dz-kicker">Interactive · pick a goal</span>
            </Reveal>
            <WordReveal
              text="Start with the outcome. We'll map the stack."
              highlight="map the stack."
              accent="serif"
              delay={0.08}
              className="mt-4 text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight"
            />
            <Reveal delay={0.14}>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                Tell us what growth looks like for you — the recommended services rearrange themselves
                into the order we would build them.
              </p>
            </Reveal>
          </div>

          {/* goal selector — an editorial index with a drawing underline */}
          <Reveal delay={0.1} className="mt-8">
            <div
              role="group"
              aria-label="Choose your growth goal"
              className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3.5"
            >
              {SERVICE_GOALS.map((g) => {
                const Icon = g.icon;
                const active = g.id === goalId;
                return (
                  <button
                    key={g.id}
                    onClick={() => setGoalId(g.id)}
                    aria-pressed={active}
                    className={`group relative cursor-pointer pb-2.5 text-xs font-bold transition-colors duration-300 sm:text-sm ${
                      active ? 'text-[#C61A1A]' : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon className="w-4 h-4" />
                      {g.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left transition-transform duration-300 ${
                        active ? 'scale-x-100 bg-[#C61A1A]' : 'scale-x-0 bg-slate-300 group-hover:scale-x-100'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* ============================================================
              Strategy board — goal → animated route → pinned stations → outcome
              (paper board, topographic map, hand-drawn connectors)
          ============================================================ */}
          <Reveal delay={0.06} className="mt-10">
            <div className="relative overflow-hidden rounded-[26px] border border-slate-200 bg-[#FCFBF8] p-4 shadow-[0_46px_100px_-70px_rgba(15,23,42,0.55)] sm:p-6 lg:p-7">
              <RouteMapBackdrop className="pointer-events-none absolute inset-0 h-full w-full text-slate-400" />
              <CompassRose className="pointer-events-none absolute -bottom-10 -right-8 h-36 w-36 text-slate-900/[0.05] sm:-bottom-14 sm:-right-10 sm:h-56 sm:w-56" />

              {/* board header */}
              <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-slate-300 pb-3">
                <span className="inline-flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500 sm:text-[10px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C61A1A] shadow-[0_0_0_3px_rgba(198,26,26,0.15)]" />
                  Fig. 03 · strategy board
                </span>
                <span className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-[#C61A1A] sm:text-[10px]">
                  Route {String(goalIndex + 1).padStart(2, '0')} · {goal.slugs.length} stops
                </span>
              </div>

              {/* animated route rail — dots align to the card columns */}
              <div className="relative mt-5 hidden h-6 sm:block" aria-hidden="true">
                <motion.span
                  key={`${goal.id}-line`}
                  className="absolute inset-x-1 top-1/2 h-px origin-left -translate-y-1/2 border-t border-dashed border-[#C61A1A]/45"
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute inset-0 grid grid-cols-3 gap-5">
                  {goal.slugs.map((slug, i) => (
                    <div key={`${goal.id}-rail-${slug}`} className="flex items-center justify-center">
                      <motion.span
                        className="relative z-10 h-2.5 w-2.5 rounded-full bg-[#C61A1A] ring-4 ring-[#C61A1A]/10"
                        initial={reduceMotion ? false : { scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.25 + i * 0.16, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  ))}
                </div>
                <span className="absolute left-0 top-1/2 flex -translate-y-1/2 items-center gap-1.5 bg-[#FCFBF8] pr-2 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
                  <span className="h-1 w-1 rounded-full bg-[#C61A1A]/60" />
                  Goal
                </span>
                <motion.span
                  className="absolute right-0 top-1/2 flex -translate-y-1/2 items-center gap-1.5 bg-[#FCFBF8] pl-2 text-[#C61A1A]"
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.85, duration: 0.4 }}
                >
                  <Flag className="h-3.5 w-3.5" />
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em]">Outcome</span>
                </motion.span>
              </div>

              {/* pinned station cards */}
              <div className="relative mt-5 grid grid-cols-1 gap-5 sm:mt-4 sm:grid-cols-3 sm:gap-5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 border-l border-dashed border-[#C61A1A]/35 sm:hidden"
                />
                <AnimatePresence mode="popLayout" initial={false}>
                  {goal.slugs.map((slug, i) => {
                    const s = bySlug(slug);
                    if (!s) return null;
                    const Icon = s.icon;
                    const hasPage = SERVICE_DETAIL_SLUGS.includes(s.slug);
                    const body = (
                      <>
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#C61A1A] transition-transform duration-500 group-hover:scale-x-100"
                        />
                        <div className="relative flex items-center justify-between gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-500 ring-1 ring-slate-100 transition-all duration-300 group-hover:-rotate-3 group-hover:bg-[#C61A1A] group-hover:text-white group-hover:ring-[#C61A1A]">
                            <Icon className="h-4.5 w-4.5" />
                          </span>
                          <CategoryGlyph
                            category={s.category}
                            weight={4}
                            className="h-7 w-7 text-slate-300/80 transition-colors duration-300 group-hover:text-[#C61A1A]/50"
                          />
                        </div>
                        <h4 className="relative mt-3.5 text-[15px] font-extrabold leading-snug tracking-tight text-slate-900">
                          {s.name}
                        </h4>
                        <p className="relative mt-1.5 text-[13px] leading-relaxed text-slate-600">{s.description}</p>
                        <p className="relative mt-3 font-mono text-[9px] font-medium uppercase leading-relaxed tracking-[0.08em] text-slate-400">
                          {s.deliverables.slice(0, 2).join('  ·  ')}
                        </p>
                        <div className="relative mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-3 text-[10px] font-bold uppercase tracking-widest">
                          <span className="truncate text-slate-400">{categoryLabel(s.category)}</span>
                          {hasPage && (
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-300 transition-colors group-hover:text-[#C61A1A]" />
                          )}
                        </div>
                      </>
                    );
                    const cls =
                      'group dz-spot dz-spot-ring relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 pt-6 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-[0_26px_50px_-34px_rgba(15,23,42,0.4)]';
                    return (
                      <motion.div
                        key={slug}
                        layout
                        initial={reduceMotion ? false : { opacity: 0, y: 26, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.16 } }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="relative"
                      >
                        {hasPage ? (
                          <a href={`/service/${s.slug}`} className={`${cls} cursor-pointer`} aria-label={`View ${s.name} service page`}>
                            {body}
                          </a>
                        ) : (
                          <article className={cls}>{body}</article>
                        )}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-3 left-1/2 z-20 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-[#C61A1A] font-mono text-[9px] font-bold text-white shadow-[0_6px_14px_-4px_rgba(198,26,26,0.75)] ring-4 ring-[#FCFBF8]"
                        >
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {i < goal.slugs.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 z-20 hidden -translate-y-1/2 text-[#C61A1A]/70 sm:block"
                            style={{ right: '-26px' }}
                          >
                            <SketchArrow className="dz-nudge h-5 w-8" />
                          </span>
                        )}
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              {/* destination + call to action */}
              <div className="relative mt-6 flex flex-col gap-4 rounded-2xl border border-dashed border-slate-300 bg-white/70 p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C61A1A] text-white shadow-[0_10px_24px_-10px_rgba(198,26,26,0.8)]">
                  <Flag className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
                    Destination
                  </span>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={goal.id}
                      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6, transition: { duration: 0.14 } }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="dz-annot mt-0.5 text-lg leading-tight text-[#C61A1A] sm:text-xl">{goal.label}</p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{goal.note}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <Magnetic className="shrink-0">
                  <button
                    onClick={onOpenAudit}
                    className="dz-btn-shine inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C61A1A] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#9E1414] hover:shadow-lg group cursor-pointer sm:w-auto"
                  >
                    <span>Validate This Stack — Free Audit</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </Magnetic>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ==================================================================
          5. EVERY SERVICE — filterable spotlight grid
      =================================================================== */}
      <section id="all-services" className="relative overflow-hidden py-14 md:py-16 bg-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CompassRose className="pointer-events-none absolute -left-9 top-28 h-28 w-28 text-slate-900/[0.045] lg:-left-6 lg:top-16 lg:h-40 lg:w-40 lg:text-slate-900/[0.04]" />
          <CategoryGlyph
            category="creative"
            className="pointer-events-none absolute -right-9 top-16 h-24 w-24 text-slate-900/[0.04] lg:-right-6 lg:top-10 lg:h-40 lg:w-40"
          />
          <div className="text-center max-w-3xl mx-auto">
            <Reveal>
              <span className="dz-kicker">
                {SERVICES.length} services · {SERVICE_CATEGORIES.length} disciplines
              </span>
            </Reveal>
            <WordReveal
              text="Explore every service in the stack."
              highlight="every service"
              accent="serif"
              delay={0.08}
              className="mt-4 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight"
            />
            <Reveal delay={0.14}>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Filter by discipline, or browse the full stack — every service is delivered by the
                same team, on the same strategy.
              </p>
            </Reveal>
          </div>

          {/* filter tabs — sticky under the navbar so filtering stays in reach */}
          <div className="sticky top-[104px] z-30 -mx-4 mt-8 border-y border-slate-100 bg-white px-4 py-3 sm:top-[118px] sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
            <div className="relative flex flex-col items-center gap-2.5">
              <div className="flex w-full flex-wrap items-center justify-center gap-2 sm:gap-2.5">
                {FILTERS.map((f) => {
                  const active = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      onClick={() => setFilter(f.id)}
                      aria-pressed={active}
                      className={`relative inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 cursor-pointer sm:text-sm ${
                        active
                          ? 'bg-[#C61A1A] text-white shadow-md ring-4 ring-[#C61A1A]/10 scale-[1.04]'
                          : 'bg-white border border-slate-200 text-slate-600 hover:border-red-300 hover:text-[#C61A1A] hover:-translate-y-0.5'
                      }`}
                    >
                      {f.id === 'all' ? (
                        <Layers className={`h-3.5 w-3.5 ${active ? 'text-white/80' : 'text-slate-400'}`} />
                      ) : (
                        <CategoryGlyph
                          category={f.id}
                          weight={7}
                          className={`h-4 w-4 ${active ? 'text-white/80' : 'text-slate-400'}`}
                        />
                      )}
                      {f.label}
                      <span
                        className={`font-mono text-[10px] font-semibold tabular-nums ${
                          active ? 'text-white/80' : 'text-slate-400'
                        }`}
                      >
                        {countFor(f.id)}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p
                aria-live="polite"
                className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400"
              >
                Showing <span className="font-semibold text-slate-900">{String(filtered.length).padStart(2, '0')}</span>
                {' / '}
                {String(SERVICES.length).padStart(2, '0')} services
              </p>
            </div>
          </div>

          {/* grid — each card self-animates so filter re-mounts always reveal */}
          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((service, index) => {
                const Icon = service.icon;
                const number = SERVICES.findIndex((s) => s.slug === service.slug) + 1;
                const hasPage = SERVICE_DETAIL_SLUGS.includes(service.slug);
                const card = (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#C61A1A] transition-transform duration-500 group-hover:scale-x-100"
                    />
                    <CategoryGlyph
                      category={service.category}
                      className="pointer-events-none absolute -bottom-4 -right-3 h-20 w-20 text-slate-900/[0.06] transition-colors duration-500 group-hover:text-[#C61A1A]/[0.12] sm:h-28 sm:w-28"
                    />

                    <div className="relative flex items-start justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-500 ring-1 ring-slate-100 transition-all duration-300 group-hover:-rotate-3 group-hover:bg-[#C61A1A] group-hover:text-white group-hover:ring-[#C61A1A] sm:h-12 sm:w-12">
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                      <span className="font-mono text-[9px] font-semibold tabular-nums tracking-[0.1em] text-slate-300 transition-colors group-hover:text-slate-900 sm:text-[10px]">
                        {String(number).padStart(2, '0')} / {SERVICES.length}
                      </span>
                    </div>

                    <h3 className="relative mt-2.5 text-sm font-extrabold leading-snug tracking-tight text-slate-900 sm:mt-4 sm:text-base">
                      {service.name}
                    </h3>
                    <p className="relative mt-1.5 text-[12px] leading-relaxed text-slate-600 sm:text-[13px]">
                      {service.description}
                    </p>
                    <p className="relative mt-2.5 font-mono text-[9px] font-medium uppercase leading-relaxed tracking-[0.08em] text-slate-400 sm:mt-3">
                      {service.deliverables.slice(0, 2).join('  ·  ')}
                      <span className="hidden sm:inline">{`  ·  ${service.deliverables[2]}`}</span>
                    </p>

                    <div className="relative mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 sm:mt-4">
                      <span className="inline-flex min-w-0 items-center gap-1.5 truncate font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-slate-400">
                        <span className="h-1 w-1 shrink-0 rotate-45 bg-[#C61A1A]/70" />
                        {categoryLabel(service.category)}
                      </span>
                      {hasPage && (
                        <span className="hidden h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all duration-300 group-hover:border-[#C61A1A] group-hover:bg-[#C61A1A] group-hover:text-white sm:flex">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </div>
                  </>
                );

                const cardProps = {
                  layout: true as const,
                  initial: reduceMotion ? false : { opacity: 0, y: 18 },
                  whileInView: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1] as const,
                      delay: reduceMotion ? 0 : (index % 3) * 0.06,
                    },
                  },
                  viewport: { once: true, margin: '-40px' },
                  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2, ease: 'easeIn' as const } },
                  whileHover: reduceMotion ? undefined : { y: -6 },
                  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
                  className:
                    'group dz-spot dz-spot-ring relative bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 overflow-hidden hover:border-slate-300 hover:shadow-[0_26px_50px_-34px_rgba(15,23,42,0.4)] transition-[border-color,box-shadow] duration-300',
                };

                /* Cards with a detail page become real links; the rest stay put. */
                return hasPage ? (
                  <motion.a
                    {...cardProps}
                    key={service.slug}
                    href={`/service/${service.slug}`}
                    aria-label={`View ${service.name} service page`}
                    className={`${cardProps.className} block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C61A1A]`}
                  >
                    {card}
                  </motion.a>
                ) : (
                  <motion.article {...cardProps} key={service.slug}>
                    {card}
                  </motion.article>
                );
              })}
            </AnimatePresence>
            {filtered.length % 2 === 1 && (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-[#FCFBF8] p-4 text-center sm:hidden">
                <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#C61A1A]/80" />
                <p className="dz-annot mt-2.5 text-[15px] leading-snug text-slate-600">
                  Not sure where to start?
                </p>
                <button
                  onClick={onOpenAudit}
                  className="mt-2 inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-bold text-[#C61A1A]"
                >
                  Get a free audit
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ==================================================================
          6. THE WORKING MONTH — week-by-week ledger
      =================================================================== */}
      <WorkMonth />

      {/* ==================================================================
          7. BUILD SHEET — tick services, watch the draft assemble
      =================================================================== */}
      <StackBuilder onOpenAudit={onOpenAudit} />

      {/* ==================================================================
          8. CLOSING CTA — red band
      =================================================================== */}
      <section className="relative py-14 md:py-16 bg-[#C61A1A] overflow-hidden">
        <div className="absolute top-0 left-0 w-40 h-1 bg-white/70" />
        <div className="absolute top-0 right-0 w-40 h-1 bg-white/70" />
        <div
          className="absolute inset-0 opacity-[0.10] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '3rem 3rem',
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, #000 50%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, #000 50%, transparent 100%)',
          }}
        />
        <CompassRose className="pointer-events-none absolute -right-14 -top-16 h-72 w-72 text-white/[0.12] sm:h-96 sm:w-96" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-4 bottom-[-4rem] select-none font-serif text-[220px] italic leading-none text-white/[0.07] sm:text-[280px]"
        >
          15
        </span>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full text-white/15"
          viewBox="0 0 1200 400"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M-20 300C180 236 330 342 560 282s410-96 660-18"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 9"
            className={reduceMotion ? undefined : 'dz-map-flow'}
          />
        </svg>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <span className="dz-kicker dz-kicker--light">Next step</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
              {SERVICES_CTA.title}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-4 text-sm sm:text-base text-white/85 leading-relaxed">{SERVICES_CTA.body}</p>
          </Reveal>
          <Reveal delay={0.14} className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Magnetic>
              <button
                onClick={onOpenAudit}
                className="dz-btn-shine inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white hover:bg-slate-100 text-[#C61A1A] font-bold text-sm sm:text-base rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all group cursor-pointer"
              >
                <span>Get My Free Growth Audit</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Magnetic>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/50 hover:bg-white/10 text-white font-semibold text-sm sm:text-base rounded-xl transition-all group"
            >
              Talk to Our Team
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 text-xs text-white/75">
              Free personalized plan · Uncover opportunities · Fix gaps · Zero obligation
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
