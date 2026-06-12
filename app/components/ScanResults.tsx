'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScanMatch, REF } from '@/lib/data'

const CARD_BAR = (
  <svg className="w-full h-2 my-3 flex-shrink-0" viewBox="0 0 400 8" preserveAspectRatio="none" fill="none" aria-hidden>
    <line x1="0" y1="4" x2="400" y2="4" stroke="rgba(214,35,24,0.18)" strokeWidth="0.5"/>
    <rect y="0" width="8" height="8" fill="rgba(214,35,24,0.38)"/>
    <rect x="392" y="0" width="8" height="8" fill="rgba(214,35,24,0.38)"/>
    <rect x="196" y="1" width="8" height="6" fill="rgba(214,35,24,0.15)"/>
  </svg>
)

interface Props {
  results: ScanMatch[]
  interests: string[]
  visible: boolean
  onJoinSuccess: () => void
}

export default function ScanResults({ results, interests, visible, onJoinSuccess }: Props) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!visible || !results.length) return
    const ctx = gsap.context(() => {
      gsap.fromTo(sectionRef.current,
        { opacity: 0, y: 48 },
        { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out' }
      )
      gsap.fromTo('.scan-match-card',
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out', stagger: 0.1, delay: 0.35 }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [visible, results])

  if (!visible || !results.length) return null

  return (
    <section
      ref={sectionRef}
      id="scan-results"
      className="relative z-20 bg-st-bg py-[clamp(5rem,10vw,8rem)] border-b border-black/8"
    >
      <div className="max-w-[1280px] mx-auto px-8 lg:px-12">

        <div className="mb-12">
          <div className="font-mono text-[0.56rem] tracking-[0.28em] uppercase text-st-red mb-4 before:content-['//\00a0']">
            SIGNAL MATCH DETECTED
          </div>
          <h2 className="font-display text-section font-black uppercase leading-[0.9] text-st-ink mb-3">
            Your<br />Matches
          </h2>
          <p className="font-mono text-[0.62rem] text-st-muted tracking-[0.06em]">
            Based on:{' '}
            {interests.map((s, i) => (
              <span key={i}>
                <em className="text-st-red not-italic">{s}</em>
                {i < interests.length - 1 && <span className="text-st-muted"> · </span>}
              </span>
            ))}
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5 mb-12">
          {results.map((r, i) => (
            <article
              key={i}
              className="scan-match-card bg-white border border-black/8 border-l-[3px] border-l-st-red p-7 flex flex-col corner-bracket transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[0.5rem] tracking-[0.18em] text-st-muted">[MATCH_0{i + 1}]</span>
                <span className="font-mono text-[0.56rem] tracking-[0.2em] uppercase text-st-red font-bold">AI MATCH</span>
              </div>
              {CARD_BAR}
              <div className="text-st-ink font-bold text-[clamp(1rem,2vw,1.22rem)] leading-tight tracking-tight mb-3 flex-1">
                {r.title}
              </div>
              <div className="font-mono text-[0.5rem] tracking-[0.1em] uppercase text-st-muted mb-3">
                {r.company_type}<span className="text-st-red mx-1">·</span>{r.salary_range}
              </div>
              <p className="font-mono text-[0.58rem] text-st-muted leading-relaxed mb-5">{r.description}</p>
              <div className="flex flex-wrap gap-1 mb-5">
                <span className="font-mono text-[0.48rem] tracking-[0.1em] uppercase text-st-muted border border-black/10 px-2 py-0.5 bg-st-bg">
                  {r.skills_needed}
                </span>
              </div>
              <a
                href={REF}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onJoinSuccess}
                className="mt-auto block w-full py-3.5 bg-st-red text-white font-mono text-[0.64rem] tracking-[0.2em] uppercase text-center hover:bg-st-red2 transition-all"
              >
                JOIN NETWORK →
              </a>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
