import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICE_DETAIL_SLUGS,
  SERVICES,
  type Service,
} from '../../data/servicesContent';

const HALF = Math.ceil(SERVICES.length / 2);

const pointOnRing = (angleDeg: number, radius: number) => {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: 50 + radius * Math.cos(rad), y: 50 + radius * Math.sin(rad) };
};

const OUTER = SERVICES.slice(0, HALF).map((service, i) => ({
  service,
  ...pointOnRing(-90 + (360 / HALF) * i, 42.5),
}));

const INNER = SERVICES.slice(HALF).map((service, i) => {
  const count = SERVICES.length - HALF;
  return { service, ...pointOnRing(-90 + 24 + (360 / count) * i, 27.5) };
});

const ALL_NODES = [...OUTER, ...INNER];

const categoryLabel = (id: Service['category']) =>
  SERVICE_CATEGORIES.find((c) => c.id === id)?.label ?? '';

const TICKS = Array.from({ length: 72 }, (_, i) => {
  const rad = ((i * 5 - 90) * Math.PI) / 180;
  const major = i % 6 === 0;
  const inner = major ? 44.9 : 45.8;
  const outer = 47.6;
  return {
    key: i,
    major,
    x1: 50 + inner * Math.cos(rad),
    y1: 50 + inner * Math.sin(rad),
    x2: 50 + outer * Math.cos(rad),
    y2: 50 + outer * Math.sin(rad),
  };
});

/**
 * The hero's capability plate — an inspection drawing rather than an orbit.
 * Marks stay still, the outer ticks drift, and hovering/focusing a mark
 * updates the specimen line below (touch users can tap).
 */
export function CapabilityPlate() {
  const reduceMotion = useReducedMotion();
  const [inspected, setInspected] = useState<Service | null>(null);
  const activeNode = inspected ? ALL_NODES.find((n) => n.service.slug === inspected.slug) : null;

  return (
    <figure className="relative w-full overflow-hidden rounded-[20px] border border-slate-200 bg-[#FCFBF8] shadow-[0_36px_90px_-70px_rgba(15,23,42,0.55)]">
      <div className="flex items-center justify-between gap-3 border-b border-dashed border-slate-300 px-4 py-3 sm:px-5">
        <span className="inline-flex items-center gap-2 font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-slate-500 sm:text-[9px]">
          <span className="h-1 w-1 rounded-full bg-[#C61A1A]" />
          Plate 01 · capability index
        </span>
        <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-slate-300 sm:text-[9px]">
          4 layers · 15 marks
        </span>
      </div>

      <div className="relative aspect-square">
        {/* registration marks */}
        <span aria-hidden="true" className="absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-slate-300" />
        <span aria-hidden="true" className="absolute right-3 top-3 h-2.5 w-2.5 border-r border-t border-slate-300" />
        <span aria-hidden="true" className="absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-slate-300" />
        <span aria-hidden="true" className="absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-slate-300" />

        {/* rings + axis guides */}
        <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <g fill="none" stroke="#CBD5E1" strokeWidth="0.2">
            <circle cx="50" cy="50" r="42.5" strokeDasharray="0.8 1.6" />
            <circle cx="50" cy="50" r="32" stroke="#E2E8F0" />
            <circle cx="50" cy="50" r="27.5" strokeWidth="0.7" strokeDasharray="0.35 1.4" stroke="#E2E8F0" />
            <circle cx="50" cy="50" r="18" strokeDasharray="0.6 1.4" stroke="#E2E8F0" />
          </g>
          <g stroke="#E2E8F0" strokeWidth="0.18" strokeDasharray="0.6 1.6">
            <line x1="4" y1="50" x2="96" y2="50" />
            <line x1="50" y1="4" x2="50" y2="96" />
            <line x1="17" y1="17" x2="83" y2="83" />
            <line x1="83" y1="17" x2="17" y2="83" />
          </g>
        </svg>

        {/* slowly drifting tick ring */}
        <div className={`pointer-events-none absolute inset-0 ${reduceMotion ? '' : 'dz-spin-slow'}`}>
          <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
            {TICKS.map((t) => (
              <line
                key={t.key}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke={t.major ? '#94A3B8' : '#CBD5E1'}
                strokeWidth={t.major ? 0.4 : 0.2}
              />
            ))}
          </svg>
        </div>

        {/* spokes to each mark */}
        <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          {ALL_NODES.map(({ service, x, y }) => {
            const active = inspected?.slug === service.slug;
            return (
              <line
                key={service.slug}
                x1="50"
                y1="50"
                x2={x}
                y2={y}
                stroke={active ? '#C61A1A' : '#94A3B8'}
                strokeWidth={active ? 0.45 : 0.16}
                opacity={active ? 0.65 : 0.16}
                style={{ transition: 'opacity .3s ease, stroke .3s ease, stroke-width .3s ease' }}
              />
            );
          })}
          {activeNode && (
            <circle
              cx={activeNode.x}
              cy={activeNode.y}
              r="3.4"
              fill="none"
              stroke="#C61A1A"
              strokeWidth="0.35"
              opacity="0.55"
            />
          )}
        </svg>

        {/* central seal */}
        <div className="absolute left-1/2 top-1/2 flex h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 -rotate-[7deg] flex-col items-center justify-center rounded-full bg-[#C61A1A] text-center text-white shadow-[0_22px_44px_-28px_rgba(198,26,26,0.75)]">
          <span aria-hidden="true" className="absolute inset-[7px] rounded-full border border-dashed border-white/35" />
          <span className="font-mono text-[6px] uppercase tracking-[0.26em] text-white/80 sm:text-[7px]">
            Digivibz
          </span>
          <span className="mt-0.5 text-3xl font-extrabold leading-none tabular-nums sm:text-4xl">15</span>
          <span className="font-mono text-[6px] font-semibold uppercase tracking-[0.22em] text-white/90 sm:text-[7px]">
            Services
          </span>
          <span className="mt-1.5 hidden border-t border-white/30 pt-1 font-mono text-[6px] uppercase tracking-[0.14em] text-white/80 sm:block">
            One growth system
          </span>
        </div>

        {/* service marks */}
        {ALL_NODES.map(({ service, x, y }, i) => {
          const Icon = service.icon;
          const active = inspected?.slug === service.slug;
          const hasPage = SERVICE_DETAIL_SLUGS.includes(service.slug);
          const chip = `relative flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 sm:h-9 sm:w-9 lg:h-10 lg:w-10 ${
            active
              ? 'scale-105 border-[#C61A1A] bg-[#C61A1A] text-white shadow-[0_10px_22px_-14px_rgba(198,26,26,0.9)]'
              : 'border-slate-300 bg-[#FCFBF8] text-slate-500 hover:scale-105 hover:border-[#C61A1A] hover:text-[#C61A1A]'
          }`;
          return (
            <div
              key={service.slug}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.45 + i * 0.035, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {hasPage ? (
                  <a
                    href={`/service/${service.slug}`}
                    className={chip}
                    aria-label={`${service.name} — open service page`}
                    onMouseEnter={() => setInspected(service)}
                    onFocus={() => setInspected(service)}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    className={chip}
                    aria-label={`Inspect ${service.name}`}
                    onMouseEnter={() => setInspected(service)}
                    onFocus={() => setInspected(service)}
                    onClick={() => setInspected(service)}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                )}
              </motion.div>
            </div>
          );
        })}

        <span className="pointer-events-none absolute bottom-2 right-4 font-mono text-[8px] uppercase tracking-[0.18em] text-slate-300">
          Fig. A
        </span>
      </div>

      <figcaption className="border-t border-dashed border-slate-300 px-4 py-3 sm:px-5">
        <div className="flex min-h-[42px] items-center gap-3" aria-live="polite">
          <span className="w-16 shrink-0 font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-slate-400">
            Specimen
          </span>
          <div className="min-w-0 flex-1">
            <AnimatePresence mode="wait" initial={false}>
              {inspected ? (
                <motion.div
                  key={inspected.slug}
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-2.5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-50 text-[#C61A1A]">
                    <inspected.icon className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-bold leading-tight text-slate-900">
                      {inspected.name}
                    </p>
                    <p className="truncate font-mono text-[8px] uppercase tracking-[0.14em] text-slate-400">
                      {categoryLabel(inspected.category)} · {inspected.deliverables[0]}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.p
                  key="idle"
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  className="dz-annot text-[15px] leading-snug text-slate-500"
                >
                  <span className="hidden sm:inline">Hover a mark to read its label.</span>
                  <span className="sm:hidden">Tap a mark to open the service.</span>
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          {inspected && SERVICE_DETAIL_SLUGS.includes(inspected.slug) && (
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden="true" />
          )}
        </div>
      </figcaption>
    </figure>
  );
}
