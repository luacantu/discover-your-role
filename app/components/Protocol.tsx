'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { REF, ASSETS } from '@/lib/data'

const STEPS = [
  { id: 'STEP_01', text: 'Scan your interests above', done: true },
  { id: 'STEP_02', text: 'Find a role that resonates', done: false },
  { id: 'STEP_03', text: 'Join the network via scout referral link', done: false },
  { id: 'STEP_04', text: 'Create your Superteam Talent profile', done: false },
  { id: 'STEP_05', text: 'Submit application directly to company', done: false },
  { id: 'STEP_06', text: 'Luana reviews and forwards strong candidates', done: false },
  { id: 'STEP_07', text: 'Offer received ●', done: false, final: true },
]

export default function Protocol() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.to('.proto-step', {
        opacity: 1, y: 0, duration: 0.5, ease: 'expo.out', stagger: 0.09,
        scrollTrigger: { trigger: '.proto-steps', start: 'top 78%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="protocol" className="relative overflow-hidden py-[clamp(5.5rem,11vw,9rem)]">

      {/* ── Higgsfield cards-bg.jpg (Soul) ─────────────────────────── */}
      <Image
        src={ASSETS.cardsBg}
        alt=""
        fill
        className="object-cover opacity-25"
        aria-hidden
        priority={false}
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-st-dark/80" aria-hidden />

      {/* subtle red grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(214,35,24,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(214,35,24,.03) 1px,transparent 1px)',
          backgroundSize: '64px 64px',
        }}
        aria-hidden
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-8">
        <div className="font-mono text-[0.58rem] tracking-[0.28em] uppercase text-st-red/75 mb-11 before:content-['//\00a0']">
          PROTOCOL
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div>
            <h2 className="font-display font-black text-[clamp(2.8rem,6vw,6rem)] leading-[0.88] tracking-tight uppercase text-white mb-10">
              How<br />To Apply
            </h2>
            <a
              href={REF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-mono text-[0.64rem] tracking-[0.15em] uppercase text-white bg-st-red px-8 py-3.5 hover:bg-st-red2 hover:shadow-[4px_4px_0_rgba(214,35,24,0.3)] transition-all"
            >
              Join the Network →
            </a>
          </div>

          <div className="proto-steps font-mono text-[0.78rem]">
            {STEPS.map(step => (
              <div
                key={step.id}
                className={`proto-step flex gap-5 items-baseline py-3.5 border-b border-white/4 first:border-t first:border-t-white/4 opacity-0 translate-y-2.5`}
              >
                <span className={`min-w-[9ch] flex-shrink-0 text-[0.62rem] tracking-[0.06em] ${step.final ? 'text-st-red' : 'text-st-red'}`}>
                  {step.id}
                </span>
                <span className={
                  step.final
                    ? 'text-st-red'
                    : step.done
                    ? 'text-white/14'
                    : 'text-white/45'
                }>
                  {step.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
