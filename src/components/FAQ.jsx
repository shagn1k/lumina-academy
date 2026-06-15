import { HiChevronDown } from 'react-icons/hi2'
import { faqs } from '../data/landingPage.js'

function FAQ() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-16 sm:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,211,102,0.1)_1px,transparent_1px)] [background-size:18px_18px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white/80 to-white" />

      <div className="relative mx-auto w-full max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Everything you need to know before starting your learning journey.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-[20px] bg-white p-6 shadow-[0_4px_20px_rgba(15,23,42,0.05)] ring-1 ring-slate-200/70"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-bold text-slate-950">
                {faq.question}
                <HiChevronDown
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-green-600 transition group-open:rotate-180"
                />
              </summary>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
