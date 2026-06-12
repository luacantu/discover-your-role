'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ROLES, Role } from '@/lib/data'
import RoleCard from './RoleCard'

const FILTERS = [
  { key: 'all',         label: 'ALL' },
  { key: 'engineering', label: 'ENGINEERING' },
  { key: 'design',      label: 'DESIGN' },
  { key: 'business',    label: 'BUSINESS' },
  { key: 'operations',  label: 'OPERATIONS' },
]

interface Props {
  onApply: (url: string) => void
}

export default function AllTransmissions({ onApply }: Props) {
  const [filter, setFilter] = useState('all')
  const gridRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const roles: Role[] = filter === 'all'
    ? ROLES
    : ROLES.filter(r => r.type.includes(filter))

  // Animate cards when filter changes
  useEffect(() => {
    if (!gridRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.role-card',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', stagger: 0.025 }
      )
    }, gridRef)
    return () => ctx.revert()
  }, [filter])

  // ScrollTrigger initial reveal
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: gridRef.current,
        start: 'top 88%',
        once: true,
        onEnter() {
          gsap.fromTo('.role-card',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', stagger: 0.025 }
          )
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="roles" ref={sectionRef} className="bg-st-bg py-[clamp(5.5rem,11vw,9rem)]">
      <div className="max-w-[1280px] mx-auto px-8">

        <div className="font-mono text-[0.58rem] tracking-[0.28em] uppercase text-st-red mb-11 before:content-['//\00a0']">
          TRANSMISSIONS
        </div>

        <div className="mb-14">
          <h2 className="font-display font-black text-[clamp(3rem,7vw,7rem)] leading-[0.88] tracking-tight uppercase text-st-ink mb-2">
            All<br />Transmissions
          </h2>
          <p className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-st-muted">
            STATUS: <em className="text-st-red not-italic">36</em> OPEN POSITIONS{' '}
            <em className="text-st-red not-italic">●</em> LIVE
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap gap-2 mb-14" role="group" aria-label="Filter roles">
          {FILTERS.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`font-mono text-[0.58rem] tracking-[0.14em] uppercase px-4 py-2 border transition-all ${
                filter === f.key
                  ? 'bg-st-red border-st-red text-white'
                  : 'border-black/10 text-st-muted hover:text-st-ink hover:border-black/30'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-[repeat(auto-fill,minmax(330px,1fr))] gap-5"
        >
          {roles.map(role => (
            <div key={role.id} className="role-card">
              <RoleCard role={role} onApply={onApply} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
