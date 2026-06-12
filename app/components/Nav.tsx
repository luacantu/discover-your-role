'use client'

import { useEffect, useRef, useState } from 'react'
import { REF } from '@/lib/data'

export default function Nav() {
  const [onLight, setOnLight] = useState(false)
  const heroRef = useRef<Element | null>(null)

  useEffect(() => {
    heroRef.current = document.getElementById('hero')
    if (!heroRef.current) return
    const io = new IntersectionObserver(
      ([entry]) => setOnLight(entry.intersectionRatio < 0.1),
      { threshold: [0, 0.1] }
    )
    io.observe(heroRef.current)
    return () => io.disconnect()
  }, [])

  return (
    <nav className={`fixed inset-x-0 top-0 z-[500] py-5 transition-all duration-300 ${
      onLight
        ? 'bg-st-bg/92 backdrop-blur-sm border-b border-black/10'
        : ''
    }`}>
      <div className="max-w-[1280px] mx-auto px-8 flex items-center justify-between">
        <div className={`font-mono text-[0.7rem] tracking-[0.16em] uppercase transition-colors duration-300 ${
          onLight ? 'text-st-ink' : 'text-white/85'
        }`}>
          ST<span className="text-st-red mx-1">●</span>SCOUT
        </div>
        <a
          href={REF}
          target="_blank"
          rel="noopener noreferrer"
          className={`font-mono text-[0.63rem] tracking-[0.13em] uppercase border px-5 py-2 transition-all duration-200 hover:bg-st-red hover:border-st-red hover:text-white ${
            onLight
              ? 'border-st-red/32 text-st-ink'
              : 'border-white/25 text-white/85'
          }`}
        >
          Join Network
        </a>
      </div>
    </nav>
  )
}
