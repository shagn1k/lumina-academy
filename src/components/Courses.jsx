import CourseCard from './CourseCard.jsx'
import { courses } from '../data/courses.js'

function Courses() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-16 sm:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,211,102,0.14)_1px,transparent_1px)] [background-size:18px_18px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white/75 to-white" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
            Explore Popular Courses
          </h2>
          <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base">
            Hand-picked programs designed to build highly sought-after skills.
          </p>
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.title} course={course} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-md bg-green-600 px-7 py-3 text-sm font-bold text-white shadow-[0_12px_24px_rgba(22,163,74,0.22)] transition hover:bg-green-700"
          >
            Explore All Courses
          </a>
        </div>
      </div>
    </section>
  )
}

export default Courses
