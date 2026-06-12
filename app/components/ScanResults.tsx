'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScanMatch, REF } from '@/lib/data'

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
      gsap.fromTo('.scan-card',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out', stagger: 0.12, delay: 0.3 }
      )
      gsap.fromTo('.scan-cta',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out', delay: 0.75 }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [visible, results])

  if (!visible || !results.length) return null

  return (
    <section
      ref={sectionRef}
      id="scan-results"
      className="relative z-20 bg-st-bg py-[clamp(5rem,10vw,8rem)]"
    >
      <div className="max-w-[1280px] mx-auto px-8 lg:px-12">

        {/* Header */}
        <div className="mb-12">
          <div className="font-mono text-[0.56rem] tracking-[0.28em] uppercase text-st-red mb-4 before:content-['//\00a0']">
            SIGNAL MATCH DETECTED
          </div>
          <h2 className="font-display text-section uppercase leading-[0.9] text-st-ink mb-3">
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

        {/* Cards */}
        <div className="flex flex-col divide-y divide-black/8 border-y border-black/8 mb-10">
          {results.map((r, i) => (
            <div key={i} className="scan-card opacity-0 flex items-center gap-6 py-7">
              <span className="font-mono text-[0.58rem] tracking-[0.2em] text-st-red flex-shrink-0 w-8">
                [{String(i + 1).padStart(2, '0')}]
              </span>
              <span className="font-display text-[clamp(1.6rem,4vw,3rem)] uppercase leading-none text-st-ink tracking-[0.01em]">
                {r.title}
              </span>
            </div>
          ))}
        </div>

        {/* Single CTA */}
        <div className="scan-cta opacity-0">
          <a
            href={REF}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onJoinSuccess}
            className="block w-full py-5 bg-st-red text-white font-mono text-[0.7rem] tracking-[0.22em] uppercase text-center hover:bg-st-red2 hover:shadow-[0_0_56px_rgba(214,35,24,0.4)] transition-all relative overflow-hidden group mb-5"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/8 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" aria-hidden />
            CONNECT TO FIND YOUR ROLE IN THE SOLANA ECOSYSTEM →
          </a>

          <p className="font-mono text-[0.54rem] tracking-[0.06em] text-st-muted text-center leading-relaxed">
            These are suggested roles based on your interests.{' '}
            Real positions available on{' '}
            <a
              href={REF}
              target="_blank"
              rel="noopener noreferrer"
              className="text-st-red/70 hover:text-st-red transition-colors"
            >
              Superteam Talent
            </a>
            .
          </p>
        </div>

      </div>
    </section>
  )
}
