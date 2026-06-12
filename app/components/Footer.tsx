export default function Footer() {
  return (
    <footer className="relative z-20 py-10 bg-st-dark border-t border-white/[0.07]">
      <div className="max-w-[1280px] mx-auto px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">

        <span className="font-mono text-[0.54rem] tracking-[0.18em] uppercase text-white/30">
          SC-01 // LUANA CANTU // SUPERTEAM TALENT SCOUT
        </span>

        <span className="font-mono text-[0.54rem] tracking-[0.18em] uppercase text-white/20">
          © 2026
        </span>

        <a
          href="https://x.com/luacantu"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[0.54rem] tracking-[0.18em] uppercase text-white/30 hover:text-st-red transition-colors"
        >
          @luacantu on X
        </a>

      </div>
    </footer>
  )
}
