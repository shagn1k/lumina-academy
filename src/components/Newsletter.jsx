import { newsletterHighlights } from '../data/landingPage.js'

function Newsletter() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="overflow-hidden rounded-[28px] bg-green-600 px-6 py-10 text-white shadow-[0_24px_60px_rgba(37,211,102,0.28)] sm:px-10 lg:grid lg:grid-cols-[1fr_0.8fr] lg:items-center lg:gap-10 lg:px-12">
          <div>
            <div className="mb-5 flex gap-3">
              {newsletterHighlights.map((Icon, index) => (
                <span
                  key={index}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15"
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
              ))}
            </div>
            <h2 className="text-3xl font-black tracking-normal sm:text-4xl">
              Get weekly learning insights
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-green-50">
              Join learners receiving course launches, mentor notes, and career
              resources from Lumina Academy.
            </p>
          </div>

          <form className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Enter your email"
              className="min-h-12 flex-1 rounded-xl border border-white/20 bg-white px-4 text-sm font-medium text-slate-950 outline-none transition placeholder:text-slate-400 focus:ring-4 focus:ring-white/25"
            />
            <button
              type="submit"
              className="min-h-12 rounded-xl bg-slate-950 px-6 text-sm font-bold text-white transition hover:bg-slate-800"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Newsletter
