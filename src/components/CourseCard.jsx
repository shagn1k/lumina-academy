function CourseCard({ course }) {
  const mentorInitials = course.mentor
    .split(' ')
    .map((part) => part[0])
    .join('')

  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-[0_16px_40px_rgba(15,23,42,0.08)] ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(15,23,42,0.14)]">
      <div className="relative h-48 overflow-hidden">
        <img
          src={course.image}
          alt=""
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {course.badge ? (
          <span className="absolute left-4 top-4 rounded bg-white px-2.5 py-1 text-xs font-bold text-green-600 shadow-sm">
            {course.badge}
          </span>
        ) : null}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold leading-tight text-slate-950">
          {course.title}
        </h3>
        <p className="mt-3 line-clamp-2 min-h-[3rem] text-sm leading-6 text-slate-600">
          {course.description}
        </p>

        <div className="mt-5 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-50 text-xs font-bold text-green-600">
            {mentorInitials}
          </div>
          <p className="text-sm font-bold text-slate-700">{course.mentor}</p>
        </div>

        <div className="mt-7 flex items-center justify-between border-b border-slate-100 pb-5 text-xs font-semibold text-slate-600">
          <span className="flex items-center gap-1.5">
            <span aria-hidden="true">◷</span>
            {course.duration}
          </span>
          <span className="flex items-center gap-1.5 text-slate-800">
            <span aria-hidden="true" className="text-emerald-500">
              ☆
            </span>
            {course.rating}
          </span>
        </div>

        <div className="mt-5 flex items-center gap-4">
          <p className="shrink-0 text-3xl font-black tracking-normal text-slate-950">
            {course.price}
          </p>
          <a
            href="#"
            className="inline-flex min-h-10 flex-1 items-center justify-center rounded-md bg-green-600 px-4 text-sm font-bold text-white shadow-[0_10px_20px_rgba(22,163,74,0.18)] transition hover:bg-green-700"
          >
            Enroll Now
          </a>
        </div>
      </div>
    </article>
  )
}

export default CourseCard
