import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../Reveal';
import { WordReveal } from '../fx/FxKit';
import {
  DISCIPLINE_STORY,
  SERVICE_CATEGORIES,
  SERVICE_DETAIL_SLUGS,
  SERVICES,
  type ServiceCategoryId,
} from '../../data/servicesContent';

/**
 * StackStory — "the system, assembled".
 *
 * A drafting-board panel shows four isometric service layers; scrolling the
 * narrative right raises the layer you're reading. Vertical assembly, not a
 * horizontal shelf — the services page needed its own spatial metaphor.
 */

const categoryLabel = (id: ServiceCategoryId) =>
  SERVICE_CATEGORIES.find((c) => c.id === id)?.label ?? '';

const servicesOf = (id: ServiceCategoryId) => SERVICES.filter((s) => s.category === id);

const PLATE = { w: 252, h: 128 };
const PLATE_MINI = { w: 188, h: 96 };

const LayerStack: React.FC<{
  active: ServiceCategoryId;
  progress: ReturnType<typeof useSpring>;
  onJump: (id: ServiceCategoryId) => void;
  reduceMotion: boolean | null;
  compact?: boolean;
}> = ({ active, progress, onJump, reduceMotion, compact = false }) => {
  const plate = compact ? PLATE_MINI : PLATE;
  const yStep = compact ? 42 : 60;
  const zStep = compact ? 19 : 26;
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-[0_30px_80px_-48px_rgba(15,23,42,0.4)]">
      {/* panel header */}
      <div className={`flex items-center justify-between border-b border-slate-200 bg-[#FCFBF8] font-mono font-bold uppercase text-slate-400 ${compact ? 'px-3.5 py-2 text-[8px] tracking-[0.16em]' : 'px-4 py-3 text-[9px] tracking-[0.18em]'}`}>
        <span>Fig. 02 — Layer assembly</span>
        <span className="text-slate-400">Axonometric</span>
      </div>

      {/* isometric viewport */}
      <div className={`relative overflow-hidden ${compact ? 'h-[210px]' : 'h-[352px]'}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, #EDE9E3 1px, transparent 1px), linear-gradient(to bottom, #EDE9E3 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, #000 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, #000 35%, transparent 100%)',
        }}
      />
      {!reduceMotion && (
        <span
          aria-hidden="true"
          className="dz-scan pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(198,26,26,0.45),transparent)]"
        />
      )}

      {/* active layer tag */}
      <div className={`absolute z-20 ${compact ? 'left-3 top-3' : 'left-4 top-4'}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className={`inline-flex items-center gap-2 border-l-2 border-[#C61A1A] bg-white font-bold uppercase text-slate-600 shadow-xs ${compact ? 'px-2 py-0.5 text-[9px] tracking-[0.12em]' : 'px-2.5 py-1 text-[10px] tracking-[0.14em]'}`}
          >
            Layer {DISCIPLINE_STORY.find((d) => d.id === active)?.numeral} ·{' '}
            {categoryLabel(active)}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute inset-0 [perspective:1200px]">
        <div className="absolute inset-0 [transform-style:preserve-3d]">
          {DISCIPLINE_STORY.map((d, i) => {
            const isActive = d.id === active;
            return (
              <motion.div
                key={d.id}
                className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]"
                style={{ width: plate.w, height: plate.h, marginLeft: -plate.w / 2, marginTop: -plate.h / 2 }}
                animate={{
                  y: (i - 1.5) * yStep,
                  z: (3 - i) * zStep + (isActive ? (compact ? 22 : 30) : 0),
                  rotateX: 56,
                  rotateZ: -34,
                  scale: isActive ? 1.025 : 1,
                }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 160, damping: 24 }
                }
              >
                {/* thickness */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 rounded-xl border ${
                    isActive ? 'border-red-300 bg-red-100' : 'border-slate-300 bg-[#E9E5DE]'
                  }`}
                  style={{ transform: `translateZ(${compact ? -10 : -12}px)` }}
                />
                {/* top face */}
                <div
                  className={`absolute inset-0 rounded-xl border bg-white transition-colors duration-300 ${
                    isActive
                      ? 'border-[#C61A1A] shadow-[0_18px_50px_-18px_rgba(198,26,26,0.6)]'
                      : 'border-slate-300/90 shadow-[0_12px_24px_-18px_rgba(15,23,42,0.5)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-2.5 top-2.5 h-2 w-2 rounded-full ${
                      isActive ? 'bg-[#C61A1A]' : 'bg-slate-300'
                    }`}
                  />
                  <span aria-hidden="true" className="absolute right-2.5 top-2.5 font-mono text-[8px] font-bold tracking-[0.18em] text-slate-400">
                    {d.numeral}
                  </span>

                  {/* etched layer numeral + engraved rule */}
                  {!compact && (
                    <>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span
                          className={`font-mono text-[62px] font-extrabold leading-none tracking-tighter transition-colors duration-300 ${
                            isActive ? 'text-[#C61A1A]/20' : 'text-slate-900/[0.06]'
                          }`}
                        >
                          {d.numeral}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-6 bottom-5 border-t border-dashed border-slate-300/70"
                      />
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-end justify-between">
        <span aria-hidden="true" className="h-px flex-1 self-center bg-slate-300/60" />
      </div>
    </div>

    {/* layer legend / jump rail */}
    {!compact && (
    <div className="border-t border-slate-200">
      {DISCIPLINE_STORY.map((d) => {
        const isActive = d.id === active;
        return (
          <button
            key={d.id}
            type="button"
            onClick={() => onJump(d.id)}
            className={`group flex w-full cursor-pointer items-center gap-3 border-b border-slate-100 px-4 py-2.5 text-left transition-colors last:border-0 ${
              isActive ? 'bg-[#FEF3F3]' : 'hover:bg-[#FAF8F5]'
            }`}
          >
            <span
              className={`font-mono text-[10px] font-bold tabular-nums ${
                isActive ? 'text-[#C61A1A]' : 'text-slate-300'
              }`}
            >
              {d.numeral}
            </span>
            <span
              className={`flex-1 truncate text-[11.5px] font-bold ${
                isActive ? 'text-slate-900' : 'text-slate-500 group-hover:text-slate-700'
              }`}
            >
              {categoryLabel(d.id)}
            </span>
            <span className="font-mono text-[9px] tabular-nums text-slate-400">
              {String(servicesOf(d.id).length).padStart(2, '0')}
            </span>
            <span
              className={`h-px w-8 transition-all duration-300 ${
                isActive ? 'bg-[#C61A1A]' : 'bg-slate-200 group-hover:bg-slate-300'
              }`}
            />
          </button>
        );
      })}
    </div>
    )}

    <div className={`border-t border-slate-200 bg-[#FCFBF8] ${compact ? 'px-3.5 py-2.5' : 'px-4 py-3'}`}>
      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
        <span>Assembly progress</span>
        <span className="tabular-nums text-slate-500">
          {String(DISCIPLINE_STORY.findIndex((d) => d.id === active) + 1).padStart(2, '0')} / 04
        </span>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-slate-200">
        <motion.div
          style={{ scaleX: progress }}
          className="h-full origin-left bg-[#C61A1A]"
        />
      </div>
    </div>
    </div>
  );
};

export const StackStory: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<ServiceCategoryId>('growth');
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end start'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  const jump = (id: ServiceCategoryId) => {
    const el = document.getElementById(`layer-${id}`);
    if (!el) return;
    if (window.matchMedia('(min-width: 1024px)').matches) {
      el.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'center' });
    } else {
      // clear the pinned mobile stack (header + compact panel + fade) before the chapter
      const top = el.getBoundingClientRect().top + window.scrollY - 490;
      window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section id="story" className="relative border-y border-slate-200 bg-[#F7F5F0] py-16 md:py-24">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2 -top-8 select-none font-mono text-[19vw] font-extrabold leading-none text-slate-900/[0.04]"
      >
        4×
      </span>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Reveal>
              <span className="dz-kicker">Fig. 02 · the system</span>
            </Reveal>
            <WordReveal
              text="One system, assembled in four layers."
              highlight="four layers."
              accent="serif"
              delay={0.06}
              className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl md:text-4xl"
            />
          </div>
          <Reveal delay={0.12} className="md:col-span-5">
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base md:pb-1">
              Each discipline is a load-bearing layer, not a separate invoice. Scroll the chapters —
              the stack raises the layer you are reading.
            </p>
          </Reveal>
        </div>

        {/* mobile layer chips */}
        <div className="mt-8 grid grid-cols-2 gap-2 lg:hidden">
          {DISCIPLINE_STORY.map((d) => {
            const isActive = d.id === active;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => jump(d.id)}
                className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                  isActive
                    ? 'border-red-300 bg-white shadow-xs'
                    : 'border-slate-300 bg-white/60'
                }`}
              >
                <span
                  className={`font-mono text-[10px] font-bold tabular-nums ${
                    isActive ? 'text-[#C61A1A]' : 'text-slate-400'
                  }`}
                >
                  {d.numeral}
                </span>
                <span className={`flex-1 text-[11px] font-bold ${isActive ? 'text-slate-900' : 'text-slate-500'}`}>
                  {categoryLabel(d.id)}
                </span>
                <span className="text-[10px] font-bold tabular-nums text-slate-400">
                  {String(servicesOf(d.id).length).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 md:mt-12 lg:grid-cols-12 lg:gap-14">
          {/* sticky assembly panel */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <LayerStack active={active} progress={progress} onJump={jump} reduceMotion={reduceMotion} />
              <p className="dz-annot mt-3 text-center text-[13px] text-slate-500">
                Fig. 02a — exploded axonometric, not to scale
              </p>
            </div>
          </div>

          {/* narrative chapters */}
          <div ref={trackRef} className="lg:col-span-7 lg:space-y-28 lg:pb-44">
            {/* compact stack, pinned while the chapters scroll on touch screens.
                Solid band + bottom fade so chapter rows dissolve under the panel
                instead of being sliced by its edge. */}
            <div className="sticky top-[104px] z-30 -mx-1 mb-10 bg-[#F7F5F0] px-1 sm:top-[118px] lg:hidden">
              <div className="relative">
                <LayerStack
                  compact
                  active={active}
                  progress={progress}
                  onJump={jump}
                  reduceMotion={reduceMotion}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-full h-14 bg-gradient-to-b from-[#F7F5F0] via-[#F7F5F0]/85 to-transparent"
                />
              </div>
            </div>

            <div className="space-y-16">
            {DISCIPLINE_STORY.map((d) => {
              const list = servicesOf(d.id);
              return (
                <motion.article
                  key={d.id}
                  id={`layer-${d.id}`}
                  onViewportEnter={() => setActive(d.id)}
                  viewport={{ margin: '-48% 0px -36% 0px' }}
                  className="scroll-mt-28"
                >
                  <Reveal>
                    <div className="flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                      <span className="text-[#C61A1A]">Layer {d.numeral}</span>
                      <span className="h-px flex-1 bg-slate-300" />
                      <span className="font-sans tracking-[0.14em] text-slate-400">
                        {String(list.length).padStart(2, '0')} services
                      </span>
                    </div>

                    <div className="mt-5 flex items-start gap-4">
                      <span className="hidden font-mono text-4xl font-extrabold leading-none tracking-tighter text-slate-900/15 sm:block">
                        {d.numeral}
                      </span>
                      <div>
                        <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                          {categoryLabel(d.id)}
                        </h3>
                        <p className="dz-annot mt-1.5 text-[17px] leading-snug text-[#C61A1A]">
                          {d.tagline}
                        </p>
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
                          {d.blurb}
                        </p>
                      </div>
                    </div>
                  </Reveal>

                  <div className="mt-6 border-t border-slate-300">
                    {list.map((s, i) => {
                      const Icon = s.icon;
                      const hasPage = SERVICE_DETAIL_SLUGS.includes(s.slug);
                      const body = (
                        <>
                          <span className="w-5 shrink-0 font-mono text-[10px] font-bold tabular-nums text-slate-300 transition-colors group-hover:text-slate-600">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition-all duration-300 group-hover:border-[#C61A1A] group-hover:bg-[#C61A1A] group-hover:text-white">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[13.5px] font-extrabold leading-snug tracking-tight text-slate-900 sm:text-[15px]">
                              {s.name}
                            </span>
                            <span className="mt-0.5 block text-[12px] leading-relaxed text-slate-500">
                              {s.description}
                            </span>
                          </span>
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-300 transition-all duration-300 group-hover:border-slate-400 group-hover:text-slate-700">
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </span>
                        </>
                      );
                      return hasPage ? (
                        <a
                          key={s.slug}
                          href={`/service/${s.slug}`}
                          aria-label={`View ${s.name} service page`}
                          className="group flex items-center gap-3 border-b border-dashed border-slate-300 px-1 py-3.5 transition-colors hover:bg-white/70 sm:gap-4"
                        >
                          {body}
                        </a>
                      ) : (
                        <div
                          key={s.slug}
                          className="group flex items-center gap-3 border-b border-dashed border-slate-300 px-1 py-3.5 sm:gap-4"
                        >
                          {body}
                        </div>
                      );
                    })}
                  </div>
                </motion.article>
              );
            })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
