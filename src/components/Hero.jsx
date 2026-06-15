function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,211,102,0.16)_1px,transparent_1px)] [background-size:18px_18px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/60 to-white/80" />

      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.02fr_0.98fr] lg:px-10 lg:py-24">
        <div className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-bold text-green-800 shadow-sm">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-600 text-[10px] text-white">
              i
            </span>
            Number 1 Learning Platform
          </div>

          <h1 className="max-w-xl text-4xl font-black leading-[0.95] tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
            Learn From{' '}
            <span className="text-green-600">Industry Experts</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-slate-700 sm:text-lg">
            Accelerate your career with curated courses in tech, design, and
            business. Master new skills through interactive, project-based
            learning.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-3 rounded-md bg-green-600 px-7 py-4 text-sm font-bold text-white shadow-[0_12px_24px_rgba(22,163,74,0.28)] transition hover:bg-green-700"
            >
              Browse Courses
              <span aria-hidden="true" className="text-lg leading-none">
                →
              </span>
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-3 rounded-md border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-900 shadow-sm transition hover:border-green-200 hover:text-green-600"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-slate-900 text-[9px]">
                ▶
              </span>
              Watch Demo
            </a>
          </div>
        </div>

        <div className="relative mx-auto flex min-h-[360px] w-full max-w-xl items-center justify-center sm:min-h-[450px]">
          <article className="relative w-full max-w-[360px] rounded-xl border border-slate-100 bg-white/95 p-7 shadow-[0_22px_60px_rgba(15,23,42,0.14)] sm:max-w-[410px] sm:p-8">
            <h2 className="mb-7 text-xl font-black text-slate-700">
              Platform Impact
            </h2>

            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-md bg-green-50 p-5">
                <p className="text-4xl font-black leading-none text-green-600">
                  50k+
                </p>
                <p className="mt-2 text-xs font-bold text-slate-500">
                  Learners
                </p>
              </div>
              <div className="rounded-md bg-slate-50 p-5">
                <p className="text-4xl font-black leading-none text-emerald-600">
                  4.9
                </p>
                <p className="mt-2 text-xs font-bold text-slate-500">
                  Avg Rating
                </p>
              </div>
              <div className="rounded-md bg-slate-50 p-5">
                <p className="text-4xl font-black leading-none text-emerald-500">
                  96%
                </p>
                <p className="mt-2 text-xs font-bold text-slate-500">
                  Completion
                </p>
              </div>
              <div className="rounded-md bg-slate-50 p-5">
                <p className="text-4xl font-black leading-none text-slate-800">
                  1.2k
                </p>
                <p className="mt-2 text-xs font-bold text-slate-500">
                  Sessions
                </p>
              </div>
            </div>
          </article>

          <aside className="absolute right-0 top-6 w-[230px] rotate-3 rounded-lg border border-slate-100 bg-white p-4 shadow-[0_18px_45px_rgba(15,23,42,0.13)] sm:right-[-6px] lg:right-[-24px]">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-xs font-black text-green-600">
                SJ
              </div>
              <div>
                <p className="text-xs font-black text-slate-800">
                  Sarah Johnson
                </p>
                <p className="text-[10px] font-semibold text-slate-400">
                  Product Designer
                </p>
              </div>
            </div>
            <p className="text-xs font-semibold leading-5 text-slate-600">
              "The AI Bootcamp completely transformed my career trajectory."
            </p>
          </aside>

          <aside className="absolute bottom-8 left-0 w-[230px] -rotate-2 rounded-lg border border-slate-100 bg-white p-4 shadow-[0_18px_45px_rgba(15,23,42,0.13)] sm:left-[-8px] lg:left-[-36px]">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-xs font-black text-emerald-700">
                DK
              </div>
              <div>
                <p className="text-xs font-black text-slate-800">
                  Daniel Kim
                </p>
                <p className="text-[10px] font-semibold text-slate-400">
                  Frontend Developer
                </p>
              </div>
            </div>
            <p className="text-xs font-semibold leading-5 text-slate-600">
              "Incredible mentors and practical projects."
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default Hero
