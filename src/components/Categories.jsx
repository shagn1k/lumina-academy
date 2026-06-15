import { categories } from '../data/landingPage.js'

function Categories() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-16 sm:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,211,102,0.12)_1px,transparent_1px)] [background-size:18px_18px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white/75 to-white" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="text-center">
          <h2 className="text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
            Explore Our Categories
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
          {categories.map(({ title, icon: Icon }) => (
            <a
              key={title}
              href="#"
              className="group rounded-[20px] bg-white p-6 text-center shadow-[0_4px_20px_rgba(15,23,42,0.05)] ring-1 ring-slate-200/70 transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(15,23,42,0.08)]"
            >
              <Icon
                aria-hidden="true"
                className="mx-auto h-10 w-10 text-green-600 transition group-hover:scale-110"
              />
              <h3 className="mt-4 text-lg font-bold text-slate-950">
                {title}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories
