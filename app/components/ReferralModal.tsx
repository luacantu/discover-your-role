'use client'

import { useEffect } from 'react'
import { REF } from '@/lib/data'

interface Props {
  isOpen: boolean
  notionUrl: string
  onClose: () => void
  onJoinSuccess: () => void
}

export default function ReferralModal({ isOpen, notionUrl, onClose, onJoinSuccess }: Props) {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-st-dark/80 z-[1500] flex items-center justify-center backdrop-blur-md"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
      role="dialog"
      aria-modal
      aria-labelledby="modal-title"
    >
      <div className="w-full max-w-lg mx-4 bg-st-bg border border-black/12 border-l-4 border-l-st-red p-12 relative corner-bracket animate-modal-in">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 font-mono text-st-muted hover:text-st-red transition-colors"
          aria-label="Close"
        >
          ✕
        </button>

        <div className="font-mono text-[0.54rem] tracking-[0.28em] uppercase text-st-red mb-6 before:content-['//\00a0']">
          ACCESS REQUIRED
        </div>

        <h2 id="modal-title" className="font-display text-[clamp(2rem,5vw,3rem)] uppercase leading-[0.92] text-st-ink mb-5">
          JOIN THE<br />NETWORK FIRST
        </h2>

        <p className="font-body text-[0.88rem] text-st-ink2 leading-relaxed mb-8">
          To apply for this role, you need a Superteam Talent profile. Sign up through
          Luana&apos;s referral link — it takes 2 minutes and connects you directly to
          her network.
        </p>

        <a
          href={REF}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onJoinSuccess}
          className="block w-full py-4 bg-st-red text-white font-mono text-[0.7rem] tracking-[0.18em] uppercase text-center mb-4 hover:bg-st-red2 transition-all"
        >
          JOIN VIA REFERRAL LINK →
        </a>

        <a
          href={notionUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center font-mono text-[0.56rem] tracking-[0.1em] text-st-muted hover:text-st-red transition-colors"
        >
          Already have a profile? View full job description →
        </a>
      </div>
    </div>
  )
}
