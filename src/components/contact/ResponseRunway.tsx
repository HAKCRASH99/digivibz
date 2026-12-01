import React from 'react';
import { Reveal } from '../Reveal';
import { WordReveal } from '../fx/FxKit';
import { CONTACT_STEPS } from '../../data/contactContent';

const TIMES = ['T+0h', 'T+2h', 'T+24h', 'T+48h'];

/** Slight rotations so the notes read as taped to a wall, not as cards. */
const TILT = ['', 'sm:rotate-1', 'sm:-rotate-1', 'sm:rotate-[1.6deg]'];

/**
 * ResponseRunway — the post-submission timeline as four taped desk memos.
 * Handwritten time stamps, circled step numbers and a red handwritten note
 * close out the route; nothing about it reads like a dashboard.
 */
export const ResponseRunway: React.FC = () => (
  <section
    id="what-next"
    className="relative overflow-hidden border-y border-slate-100 bg-[#FCFBF7] py-14 md:py-20"
  >
    <div
      className="pointer-events-none absolute inset-x-0 top-0 h-44 opacity-60"
      style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(100,116,139,0.18) 1px, transparent 0)',
        backgroundSize: '24px 24px',
        maskImage: 'linear-gradient(to bottom, #000, transparent)',
        WebkitMaskImage: 'linear-gradient(to bottom, #000, transparent)',
      }}
    />

    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <Reveal>
            <span className="dz-kicker">Notes from the desk</span>
          </Reveal>
          <WordReveal
            text="What Happens After You Submit the Form"
            highlight="After You Submit the Form"
            accent="serif"
            delay={0.08}
            className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl md:text-4xl"
          />
          <Reveal delay={0.14}>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              One route, four stops, no black box. You always know who is reading your brief and
              what they are preparing.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="hidden shrink-0 pb-1 text-right md:block">
          <div className="dz-annot text-[15px] text-slate-500">pinned to the studio wall</div>
        </Reveal>
      </div>

      {/* memo wall */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {CONTACT_STEPS.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.07} className={`${TILT[i]} transition-transform duration-300 hover:rotate-0`}>
            <div className="relative flex h-full flex-col rounded-md border border-[#E7DCC6] bg-white px-5 pb-5 pt-7 shadow-[0_16px_30px_-26px_rgba(15,23,42,0.5)]">
              {/* tape */}
              <span
                aria-hidden="true"
                className={`absolute -top-2 left-1/2 h-4 w-16 -translate-x-1/2 border border-[#D8C9AC]/70 bg-[#EFE4CD]/90 ${
                  i % 2 === 0 ? 'rotate-[-3deg]' : 'rotate-[2deg]'
                }`}
              />

              <div className="flex items-start justify-between">
                <span className="inline-flex items-center border border-[#C61A1A]/45 px-2 py-1 font-mono text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#C61A1A]">
                  {TIMES[i]}
                </span>
                <span className="dz-annot text-[19px] leading-none text-slate-400">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-5 text-[14px] font-extrabold leading-snug tracking-tight text-slate-900">
                {step.heading}
              </h3>
              <p className="mt-1.5 flex-1 text-[12px] leading-relaxed text-slate-500">
                {step.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* handwritten close — an editorial pull quote, not a second red block */}
      <Reveal delay={0.12} className="mt-10">
        <figure className="relative mx-auto max-w-3xl rounded-md border border-[#E7DCC6] bg-white px-6 py-6 text-center shadow-[0_20px_44px_-38px_rgba(15,23,42,0.5)] sm:px-10">
          <span
            aria-hidden="true"
            className="absolute inset-y-5 left-0 w-[3px] rounded-full bg-[#C61A1A] sm:inset-y-6"
          />
          <figcaption className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
            5D Growth Framework · the promise
          </figcaption>
          <p className="dz-annot mt-3 text-lg leading-[1.45] text-slate-800 sm:text-[21px]">
            Your business growth becomes structured, measurable, and unstoppable.
          </p>
        </figure>
      </Reveal>
    </div>
  </section>
);
