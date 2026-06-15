import { HiBolt } from 'react-icons/hi2'
import { footerLinks } from '../data/landingPage.js'

function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.3fr_2fr] lg:px-10">
        <div>
          <a href="#" className="inline-flex items-center gap-2 text-lg font-bold">
            <HiBolt aria-hidden="true" className="h-5 w-5 text-green-400" />
            Lumina Academy
          </a>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">
            Premium online learning for professionals who want structured,
            project-based growth.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-bold text-white">{group.title}</h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="transition hover:text-green-300">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-slate-400 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <p>© 2026 Lumina Academy. All rights reserved.</p>
          <p>Built for focused, modern learning.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
