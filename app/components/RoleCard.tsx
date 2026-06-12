import { Role } from '@/lib/data'

const CARD_BAR = (
  <svg className="w-full h-2 my-3 flex-shrink-0" viewBox="0 0 400 8" preserveAspectRatio="none" fill="none" aria-hidden>
    <line x1="0" y1="4" x2="400" y2="4" stroke="rgba(214,35,24,0.18)" strokeWidth="0.5"/>
    <rect y="0" width="8" height="8" fill="rgba(214,35,24,0.38)"/>
    <rect x="392" y="0" width="8" height="8" fill="rgba(214,35,24,0.38)"/>
    <rect x="196" y="1" width="8" height="6" fill="rgba(214,35,24,0.15)"/>
  </svg>
)

interface Props {
  role: Role
  index?: string
  onApply: (url: string) => void
}

export default function RoleCard({ role, index, onApply }: Props) {
  return (
    <article className="bg-white border border-black/9 border-l-[3px] border-l-st-red p-7 flex flex-col relative corner-bracket transition-all duration-[220ms] ease-[cubic-bezier(.33,1,.68,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_rgba(214,35,24,0.25)]">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[0.5rem] tracking-[0.18em] text-st-muted">
          [{index ?? role.id}]
        </span>
        <span className="font-mono text-[0.58rem] tracking-[0.2em] uppercase text-st-red font-bold">
          {role.co}
        </span>
      </div>

      {CARD_BAR}

      <div className="text-st-ink font-bold text-[clamp(1.05rem,2vw,1.28rem)] leading-tight tracking-tight mb-3 flex-1">
        {role.title}
      </div>

      <div className="font-mono text-[0.52rem] tracking-[0.1em] uppercase text-st-muted mb-3">
        {role.loc}<span className="text-st-red mx-1">·</span>{role.mode}
      </div>

      <div className="flex flex-wrap gap-1 mb-5">
        {role.tags.map(tag => (
          <span key={tag} className="font-mono text-[0.5rem] tracking-[0.1em] uppercase text-st-muted border border-black/10 px-2 py-0.5 bg-st-bg">
            {tag}
          </span>
        ))}
      </div>

      <button
        className="mt-auto w-full py-3 bg-st-red text-white font-mono text-[0.65rem] tracking-[0.2em] uppercase text-center hover:bg-st-red2 hover:shadow-[4px_4px_0_rgba(214,35,24,0.25)] transition-all"
        onClick={() => onApply(role.notion)}
        aria-label={`Apply for ${role.title} at ${role.co}`}
      >
        APPLY NOW →
      </button>
    </article>
  )
}
