export default function Ticker() {
  const items = Array(2).fill(null)

  return (
    <div className="bg-st-dark border-t border-st-red/22 border-b border-st-red/22 py-3.5 overflow-hidden" aria-hidden>
      <div className="flex w-max animate-marquee">
        {items.map((_, i) => (
          <span key={i} className="font-mono text-[0.64rem] tracking-[0.18em] uppercase text-white/45 whitespace-nowrap px-14">
            DISCOVER YOUR ROLE <span className="text-st-red mx-2">✦</span>
            SOLANA ECOSYSTEM <span className="text-st-red mx-2">✦</span>
            SCOUT: LUACANTU <span className="text-st-red mx-2">✦</span>
            talent.superteam.fun/join?scout=luacantu <span className="text-st-red mx-2">✦</span>
            TALENT DISCOVERY EXPERIENCE <span className="text-st-red mx-2">✦</span>
            JOIN THE NETWORK <span className="text-st-red mx-2">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
