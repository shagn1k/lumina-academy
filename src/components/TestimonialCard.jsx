function TestimonialCard({ testimonial }) {
  return (
    <article className="mb-6 break-inside-avoid rounded-[20px] bg-white p-6 shadow-[0_4px_20px_rgba(15,23,42,0.05)] ring-1 ring-slate-200/70 transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(15,23,42,0.08)]">
      <p className="text-sm leading-6 text-slate-600">"{testimonial.quote}"</p>
      <p className="mt-4 text-sm font-bold text-slate-950">
        - {testimonial.author}
      </p>
    </article>
  )
}

export default TestimonialCard
