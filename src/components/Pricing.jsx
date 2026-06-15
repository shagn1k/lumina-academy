import PricingCard from './PricingCard.jsx'
import { pricingPlans } from '../data/landingPage.js'

function Pricing() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="text-center">
          <h2 className="text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
            Pricing Plans
          </h2>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-3 lg:items-stretch">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing
