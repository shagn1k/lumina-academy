import { HiLink } from 'react-icons/hi2'

function MentorCard({ mentor }) {
  return (
    <article className="flex flex-col items-center rounded-[20px] bg-white p-6 text-center shadow-[0_4px_20px_rgba(15,23,42,0.05)] ring-1 ring-slate-200/70 transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(15,23,42,0.08)]">
      <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-slate-200 text-xl font-black text-slate-500">
        {mentor.initials}
      </div>
      <h3 className="text-xl font-bold text-slate-950">{mentor.name}</h3>
      <p className="mt-1 text-sm font-bold text-green-600">{mentor.role}</p>
      <p className="mt-2 text-xs font-semibold text-slate-500">
        {mentor.experience}
      </p>
      <a
        href="#"
        aria-label={`${mentor.name} profile`}
        className="mt-4 text-slate-400 transition hover:text-green-600"
      >
        <HiLink aria-hidden="true" className="h-5 w-5" />
      </a>
    </article>
  )
}

export default MentorCard
