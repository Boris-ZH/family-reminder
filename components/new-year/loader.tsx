type NewYearLoaderProps = {
  subtitle?: string
}

export default function NewYearLoader({
  subtitle = 'Загружаем семейный календарь…',
}: NewYearLoaderProps) {
  return (
    <div className="ny-loader fixed inset-0 z-[30] flex items-center justify-center overflow-hidden px-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute -right-16 -bottom-24 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <div className="relative w-full max-w-sm text-center" role="status" aria-live="polite">
        <p className="text-[11px] font-semibold tracking-[0.42em] text-sky-300/70 uppercase">
          Семейный календарь
        </p>

        <h1 className="ny-loader-title mt-3 text-4xl leading-[1.1] font-extrabold sm:text-5xl">
          С Наступающим
          <br />
          Новым Годом!
        </h1>

        <div aria-hidden="true" className="mt-5 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-sky-300/50" />
          <span className="text-[11px] tracking-[0.35em] text-sky-200/70">❄ ❄ ❄</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-sky-300/50" />
        </div>

        <p className="mt-5 text-sm font-medium text-sky-100/80">{subtitle}</p>

        <div
          className="ny-loader-bar mx-auto mt-6 h-1 w-44 overflow-hidden rounded-full bg-white/10"
          role="progressbar"
          aria-label="Загрузка"
        >
          <span className="block h-full w-1/2 rounded-full bg-gradient-to-r from-sky-300 via-white to-sky-300" />
        </div>
      </div>
    </div>
  )
}
