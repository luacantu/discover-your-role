'use client'

import { useState } from 'react'
import { FAQS } from '@/lib/data'

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="bg-st-bg border-t border-black/10 py-[clamp(5.5rem,11vw,9rem)]">
      <div className="max-w-[1280px] mx-auto px-8">

        <div className="font-mono text-[0.58rem] tracking-[0.28em] uppercase text-st-red mb-11 before:content-['//\00a0']">
          DECODED
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div>
            <h2 className="font-display font-black text-[clamp(2.8rem,6vw,6rem)] leading-[0.88] tracking-tight uppercase text-st-ink lg:sticky lg:top-24">
              FAQ
            </h2>
          </div>

          <div>
            {FAQS.map((item, i) => (
              <div key={i} className={`border-t border-black/10 ${i === FAQS.length - 1 ? 'border-b' : ''}`}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full text-left py-5 flex justify-between items-center gap-4 font-body font-semibold text-[0.9rem] text-st-ink2 hover:text-st-ink transition-colors"
                  aria-expanded={open === i}
                >
                  <span>{item.q}</span>
                  <span
                    className={`font-mono text-st-red text-base flex-shrink-0 transition-transform duration-[250ms] ease-[cubic-bezier(.33,1,.68,1)] ${open === i ? 'rotate-45' : ''}`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>

                <div
                  className="overflow-hidden transition-all duration-[380ms] ease-[cubic-bezier(.33,1,.68,1)]"
                  style={{ maxHeight: open === i ? '200px' : '0' }}
                >
                  <p className="font-mono text-[0.78rem] text-st-muted leading-relaxed pb-5 max-w-[50ch]">
                    {item.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
