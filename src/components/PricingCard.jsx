import { HiCheck } from 'react-icons/hi2'

function PricingCard({ plan }) {
  const featuredClasses = plan.featured
    ? 'relative z-10 bg-green-600 text-white shadow-[0_18px_45px_rgba(37,211,102,0.26)] ring-1 ring-green-600 lg:-translate-y-3'
    : 'bg-white text-slate-950 shadow-[0_4px_20px_rgba(15,23,42,0.05)] ring-1 ring-slate-200/70'

  return (
    <article
      className={`flex min-h-full flex-col rounded-[20px] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(15,23,42,0.1)] ${featuredClasses}`}
    >
      {plan.badge ? (
        <span className="absolute right-0 top-0 rounded-bl-xl rounded-tr-[20px] bg-emerald-500 px-4 py-1.5 text-xs font-bold text-white">
          {plan.badge}
        </span>
      ) : null}

      <h3 className="text-2xl font-bold">{plan.name}</h3>
      <p
        className={`mt-3 text-4xl font-black ${
          plan.featured ? 'text-white' : 'text-green-600'
        }`}
      >
        {plan.price}
        {plan.period ? (
          <span
            className={`text-sm font-medium ${
              plan.featured ? 'text-green-100' : 'text-slate-500'
            }`}
          >
            {plan.period}
          </span>
        ) : null}
      </p>

      <ul className="mt-7 flex flex-1 flex-col gap-4 text-sm font-medium">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <HiCheck
              aria-hidden="true"
              className={plan.featured ? 'text-white' : 'text-green-600'}
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href="#"
        className={`mt-8 inline-flex min-h-11 items-center justify-center rounded-lg px-5 text-sm font-bold transition ${
          plan.featured
            ? 'bg-white text-green-600 hover:bg-green-50'
            : 'bg-green-600 text-white hover:bg-green-700'
        }`}
      >
        Select Plan
      </a>
    </article>
  )
}

export default PricingCard
