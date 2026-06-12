'use client'

import { REF, ASSETS } from '@/lib/data'

interface Props {
  onJoinSuccess: () => void
}

export default function ContactSection({ onJoinSuccess }: Props) {
  return (
    <section className="relative overflow-hidden section-overlap">
      {/* Background image */}
      <div className="absolute inset-0" aria-hidden>
        <img
          src={ASSETS.cardsBg}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-st-dark/88 via-st-dark/80 to-st-dark/92" />
      </div>

      <div className="relative z-10 py-[clamp(6rem,12vw,10rem)] px-8 lg:px-12 flex flex-col items-center text-center">

        {/* Eyebrow */}
        <div className="font-mono text-[0.58rem] tracking-[0.3em] uppercase text-st-red mb-10 before:content-['//\00a0']">
          FIND ME
        </div>

        {/* Headline */}
        <h2 className="font-display text-section text-white uppercase leading-[0.88] mb-6 max-w-[14ch]">
          Not sure<br />where you fit?
        </h2>

        <p className="font-body text-[clamp(1rem,2vw,1.25rem)] text-white/55 leading-relaxed mb-12 max-w-[36ch]">
          Let&apos;s talk.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
          <a
            href="https://x.com/luacantu"
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-[200px] py-5 px-8 bg-st-red text-white font-mono text-[0.7rem] tracking-[0.24em] uppercase text-center hover:bg-st-red2 hover:shadow-[0_0_56px_rgba(214,35,24,0.45)] transition-all relative overflow-hidden group"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/8 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" aria-hidden />
            DM ON X →
          </a>

          <a
            href={REF}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onJoinSuccess}
            className="min-w-[200px] py-5 px-8 border border-white/25 text-white font-mono text-[0.7rem] tracking-[0.24em] uppercase text-center hover:border-st-red hover:text-st-red transition-all"
          >
            JOIN NETWORK →
          </a>
        </div>

        {/* Sub-note */}
        <p className="font-mono text-[0.58rem] tracking-[0.1em] text-white/28">
          I personally review every message.
        </p>

      </div>
    </section>
  )
}
