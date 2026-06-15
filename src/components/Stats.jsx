import { stats } from '../data/landingPage.js'

function Stats() {
  return (
    <section className="bg-white py-10 sm:py-12">
      <div className="mx-auto w-full max-w-7xl rounded-[20px] bg-green-50/80 px-5 py-10 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-3 lg:grid-cols-6">
          {stats.map(({ value, label, icon: Icon }) => (
            <div key={label} className="flex flex-col items-center">
              <Icon aria-hidden="true" className="mb-3 h-8 w-8 text-green-600" />
              <span className="text-3xl font-black text-slate-950">
                {value}
              </span>
              <span className="mt-1 text-sm font-medium text-slate-600">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
