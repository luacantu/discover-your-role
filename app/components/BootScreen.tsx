'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

interface BootLine {
  text: string
  cls: string
  delay: number
}

const LINES: BootLine[] = [
  { text: '> SUPERTEAM_TALENT_NETWORK v1.0', cls: 'text-white font-bold',        delay: 300 },
  { text: '> SCOUT: LUACANTU',               cls: 'text-st-red',                  delay: 260 },
  { text: '> SIGNAL SCAN MODULE: ONLINE',    cls: 'text-white/70',                delay: 350 },
  { text: '> SOLANA ECOSYSTEM DATABASE: LOADED', cls: 'text-white/70',            delay: 280 },
  { text: '> 36 ACTIVE TRANSMISSIONS',       cls: 'text-st-red',                  delay: 240 },
  { text: '> INITIALIZING DISCOVERY ENGINE...', cls: 'text-white/40',             delay: 360 },
]

export default function BootScreen({ onComplete }: { onComplete: () => void }) {
  const [lines, setLines] = useState<BootLine[]>([])
  const [phase, setPhase] = useState<'booting' | 'progress' | 'ready'>('booting')
  const [progress, setProgress] = useState(0)
  const wrapRef = useRef<HTMLDivElement>(null)

  // Line sequence
  useEffect(() => {
    let i = 0
    let elapsed = 0
    const timers: ReturnType<typeof setTimeout>[] = []

    function addNext() {
      if (i >= LINES.length) {
        timers.push(setTimeout(() => setPhase('progress'), 200))
        return
      }
      const item = LINES[i++]
      elapsed += item.delay + Math.random() * 65
      timers.push(setTimeout(() => {
        setLines(prev => [...prev, item])
        addNext()
      }, elapsed))
      elapsed = 0
    }
    addNext()
    return () => timers.forEach(clearTimeout)
  }, [])

  // Progress bar
  useEffect(() => {
    if (phase !== 'progress') return
    let p = 0
    const iv = setInterval(() => {
      p += Math.random() * 12 + 2
      if (p >= 100) {
        p = 100
        clearInterval(iv)
        setTimeout(() => setPhase('ready'), 280)
      }
      setProgress(Math.min(p, 100))
    }, 72)
    return () => clearInterval(iv)
  }, [phase])

  function exit() {
    gsap.to(wrapRef.current, {
      opacity: 0, duration: 0.65, ease: 'power2.inOut',
      onComplete,
    })
  }

  // Auto-exit timeout
  useEffect(() => {
    const t = setTimeout(exit, 8000)
    return () => clearTimeout(t)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 bg-st-dark z-[2000] flex items-center justify-center overflow-hidden scanlines"
    >
      {/* sweep beam */}
      <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-st-red to-transparent animate-sweep opacity-70 pointer-events-none z-10" />

      <div className="relative z-20 w-full max-w-xl mx-4">
        {/* frame */}
        <div className="border border-st-red/35 p-8 relative bg-st-red/[0.02] corner-bracket">
          <div className="font-mono text-[0.58rem] tracking-[0.26em] uppercase text-st-red mb-6 pb-4 border-b border-st-red/35">
            SUPERTEAM_TALENT_NETWORK // SC-01 // LUACANTU
          </div>

          {/* lines */}
          <div className="font-mono text-sm leading-loose min-h-[11em]">
            {lines.map((l, i) => (
              <span key={i} className={`block ${l.cls}`}>{l.text}</span>
            ))}
            {phase === 'booting' && (
              <span className="inline-block w-2.5 h-[1.1em] bg-st-red align-text-bottom ml-0.5 animate-blink" />
            )}
          </div>

          {/* progress */}
          {(phase === 'progress' || phase === 'ready') && (
            <div className="mt-6">
              <div className="h-0.5 bg-white/7">
                <div
                  className="h-full bg-st-red shadow-[0_0_10px_#D62318] transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="font-mono text-[0.56rem] tracking-[0.15em] text-st-red mt-1 text-right">
                {progress < 100 ? `${Math.floor(progress)}%` : 'BOOT COMPLETE'}
              </div>
            </div>
          )}

          {/* enter button */}
          {phase === 'ready' && (
            <button
              onClick={exit}
              autoFocus
              className="mt-6 w-full font-mono text-[0.76rem] tracking-[0.22em] uppercase text-white bg-st-red py-3 text-center hover:bg-st-red2 hover:shadow-[0_0_34px_rgba(214,35,24,0.6)] transition-all"
            >
              [ ENTER ]
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
