'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ASSETS, ScanMatch } from '@/lib/data'

gsap.registerPlugin(ScrollTrigger)

const MARQUEE = 'SOLANA ECOSYSTEM  //  SCOUT: LUACANTU  //  DISCOVER YOUR ROLE  //  '

interface Props {
  bootDone: boolean
  onScanComplete: (results: ScanMatch[], interests: string[]) => void
  onJoinSuccess: () => void
}

export default function HeroScan({ bootDone, onScanComplete, onJoinSuccess }: Props) {
  const [v1, setV1] = useState('')
  const [v2, setV2] = useState('')
  const [v3, setV3] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [scanning, setScanning] = useState(false)
  const [time, setTime] = useState('--:--')
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const tick = () => {
      const n = new Date()
      setTime(`${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}`)
    }
    tick()
    const iv = setInterval(tick, 10000)
    return () => clearInterval(iv)
  }, [])

  useEffect(() => {
    if (!bootDone) return
    const ctx = gsap.context(() => {
      gsap.to('.hero-word', {
        y: 0, duration: 1.5, ease: 'expo.out', stagger: 0.1, delay: 0.05,
      })
      gsap.fromTo('.hero-fade', { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08, delay: 0.5,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [bootDone])

  async function handleScan() {
    setError('')
    if (!v1.trim() || !v2.trim() || !v3.trim()) {
      setError('> ALL THREE FIELDS REQUIRED.')
      return
    }
    setLoading(true)
    setScanning(true)
    try {
      const res = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ v1: v1.trim(), v2: v2.trim(), v3: v3.trim() }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? `Error ${res.status}`)
      onScanComplete(data.roles, [v1.trim(), v2.trim(), v3.trim()])
    } catch (err: unknown) {
      setError(`> ${err instanceof Error ? err.message : 'Unknown error'}`)
    } finally {
      setLoading(false)
      setScanning(false)
    }
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-svh flex flex-col overflow-hidden scanlines"
    >

      {/* ── PINNED BACKGROUND IMAGE ─────────────────────────────────── */}
      <div className="fixed inset-0 -z-10" aria-hidden>
        <img
          src={ASSETS.heroBg}
          alt=""
          className="w-full h-full object-cover"
          fetchPriority="high"
        />
        {/* multi-layer overlay for cinematic depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-st-dark/75 via-st-dark/50 to-st-dark/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_40%,transparent_30%,rgba(10,8,6,0.55)_100%)]" />
      </div>

      {/* Scan beam */}
      {scanning && (
        <div
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-st-red to-transparent animate-scan-sweep pointer-events-none z-10"
          aria-hidden
        />
      )}

      {/* ── HUD TOP BAR (after nav) ──────────────────────────────────── */}
      <div className="relative z-10 mt-[72px] px-8 lg:px-12 pt-5 pb-4 border-b border-white/[0.07]">
        <div className="flex flex-col gap-[3px]">
          <span className="font-mono text-[0.58rem] tracking-[0.2em] text-white/45">
            [TIME: <strong className="text-white/70">{time}</strong>]
          </span>
          <span className="font-mono text-[0.58rem] tracking-[0.2em] text-white/45">
            // SIGNAL SCAN
          </span>
          <span className="font-mono text-[0.58rem] tracking-[0.2em] text-st-red/85">
            STATUS: ACTIVE ●
          </span>
        </div>
      </div>

      {/* ── MAIN CONTENT ─────────────────────────────────────────────── */}
      <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_320px] items-end gap-8 lg:gap-12 px-8 lg:px-12 pt-6 lg:pt-10 pb-4">

        {/* LEFT: headline + body + form */}
        <div className="flex flex-col">

          {/* Eyebrow */}
          <div className="hero-fade opacity-0 font-mono text-[0.58rem] tracking-[0.3em] uppercase text-st-red mb-5 before:content-['//\00a0']">
            SIGNAL SCAN
          </div>

          {/* Giant headline */}
          <h1
            className="text-hero font-display text-white uppercase mb-6"
            aria-label="Discover your role."
          >
            {['DISCOVER', 'YOUR', 'ROLE.'].map((word, i) => (
              <span key={word} className="block overflow-hidden leading-[0.86]">
                <span
                  className={`hero-word block${i === 2 ? ' text-st-red' : ''}`}
                  style={{ transform: 'translateY(110%)' }}
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>

          {/* Body text */}
          <p className="hero-fade opacity-0 font-body text-[clamp(0.9rem,1.5vw,1.05rem)] text-white/50 leading-relaxed max-w-[38ch] mb-7">
            Enter three things you love.<br />
            We&apos;ll find your place in the Solana ecosystem.
          </p>

          {/* Inputs */}
          <div className="hero-fade opacity-0 border border-white/12 mb-4 relative corner-bracket max-w-[500px]">
            {[
              { value: v1, set: setV1, ph: 'thing you love #1', id: 'h1' },
              { value: v2, set: setV2, ph: 'thing you love #2', id: 'h2' },
              { value: v3, set: setV3, ph: 'thing you love #3', id: 'h3' },
            ].map((f, i, a) => (
              <div
                key={f.id}
                className={`flex items-center gap-3 px-5 py-[14px]${i < a.length - 1 ? ' border-b border-white/[0.07]' : ''}`}
              >
                <span className="font-mono text-st-red text-sm flex-shrink-0" aria-hidden>{'>'}</span>
                <input
                  id={f.id}
                  type="text"
                  value={f.value}
                  onChange={e => f.set(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleScan()}
                  placeholder={f.ph}
                  autoComplete="off"
                  aria-label={`Interest ${i + 1}`}
                  className="flex-1 bg-transparent border-none outline-none font-mono text-[clamp(0.78rem,1.4vw,0.88rem)] text-white/90 placeholder:text-white/20 tracking-[0.04em]"
                />
              </div>
            ))}
          </div>

          <button
            onClick={handleScan}
            disabled={loading}
            className="hero-fade opacity-0 max-w-[500px] py-[18px] bg-st-red text-white font-mono text-[0.72rem] tracking-[0.3em] uppercase hover:bg-st-red2 hover:shadow-[0_0_56px_rgba(214,35,24,0.5)] disabled:opacity-40 disabled:cursor-not-allowed transition-all relative overflow-hidden group"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/8 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" aria-hidden />
            {loading ? 'SCANNING...' : 'SCAN →'}
          </button>

          {error && (
            <p className="font-mono text-[0.62rem] text-st-red/80 mt-2 tracking-[0.04em]" role="alert">
              {error}
            </p>
          )}
        </div>

        {/* RIGHT: code terminal — bottom-right (lg+) */}
        <div className="hidden lg:block self-end pb-1" aria-hidden>
          <div className="border border-white/10 bg-st-dark/70 backdrop-blur-sm p-6 corner-bracket">
            <pre className="font-mono text-[0.66rem] leading-[2.1] text-white/38 select-none">
              <span className="text-st-red/55">{'// NETWORK: SOLANA'}</span>{'\n'}
              <span className="text-white/75">{'LET JOURNEY_BEGIN'}</span>
              <span className="text-white/22">{' = '}</span>
              <span className="text-st-red">{'TRUE'}</span>
              <span className="text-white/22">{';'}</span>{'\n'}
              <span className="text-white/75">{'IF READY_TO_EXPLORE'}</span>
              <span className="text-white/22">{' {'}</span>{'\n'}
              {'  '}
              <span className="text-st-red">{'JOIN_NETWORK'}</span>
              <span className="text-white/22">{'();'}</span>{'\n'}
              <span className="text-white/22">{'}'}</span>
            </pre>
          </div>
        </div>

      </div>

      {/* ── MARQUEE ──────────────────────────────────────────────────── */}
      <div className="relative z-10 overflow-hidden border-t border-white/[0.06] py-2" aria-hidden>
        <div
          className="inline-block whitespace-nowrap font-display uppercase will-change-transform animate-marquee"
          style={{
            fontSize: 'clamp(64px, 9vw, 130px)',
            lineHeight: 1.05,
            color: 'rgba(255,255,255,0.065)',
            animationDelay: '-16s',
          }}
        >
          {MARQUEE.repeat(10)}
        </div>
      </div>

    </section>
  )
}
