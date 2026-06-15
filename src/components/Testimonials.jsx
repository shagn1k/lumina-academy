import TestimonialCard from './TestimonialCard.jsx'
import { testimonials } from '../data/landingPage.js'

function Testimonials() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="text-center">
          <h2 className="text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
            What Our Students Say
          </h2>
        </div>

        <div className="mt-12 columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={`${testimonial.author}-${testimonial.quote}`}
              testimonial={testimonial}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
