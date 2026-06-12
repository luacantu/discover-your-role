'use client'

import { useEffect, useState } from 'react'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export default function SuccessOverlay({ isOpen, onClose }: Props) {
  const [canDismiss, setCanDismiss] = useState(false)

  useEffect(() => {
    if (!isOpen) { setCanDismiss(false); return }
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => setCanDismiss(true), 3000)
    return () => {
      clearTimeout(t)
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center px-6"
      style={{ background: 'rgba(10,8,6,0.97)', backdropFilter: 'blur(12px)' }}
    >
      <div className="max-w-[520px] w-full text-center animate-success-in">

        {/* Eyebrow */}
        <div className="font-mono text-[0.58rem] tracking-[0.32em] uppercase text-st-red mb-8 before:content-['//\00a0']">
          SIGNAL ACQUIRED
        </div>

        {/* Headline */}
        <h2 className="font-display text-[clamp(3.5rem,8vw,6.5rem)] text-white uppercase leading-[0.88] mb-6">
          You&apos;re in the<br />network.
        </h2>

        {/* Body */}
        <p className="font-body text-[1rem] text-white/55 leading-relaxed mb-3 max-w-[38ch] mx-auto">
          Now come find me on X — I personally follow up with every candidate who joins through my link.
        </p>

        {/* CTA */}
        <a
          href="https://x.com/luacantu"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-5 bg-st-red text-white font-mono text-[0.72rem] tracking-[0.28em] uppercase text-center hover:bg-st-red2 hover:shadow-[0_0_56px_rgba(214,35,24,0.5)] transition-all mb-5 relative overflow-hidden group"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/8 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" aria-hidden />
          SEND ME A MESSAGE ON X →
        </a>

        <p className="font-mono text-[0.58rem] tracking-[0.04em] text-white/28 mb-10">
          DM me: &quot;I joined&quot; — I&apos;ll make sure you get seen by the right people.
        </p>

        {/* Dismiss (unlocks after 3s) */}
        {canDismiss ? (
          <button
            onClick={onClose}
            className="font-mono text-[0.54rem] tracking-[0.18em] uppercase text-white/22 hover:text-white/45 transition-colors"
          >
            [CLOSE ✕]
          </button>
        ) : (
          <p className="font-mono text-[0.5rem] tracking-[0.12em] text-white/18">
            — read this first —
          </p>
        )}
      </div>
    </div>
  )
}
