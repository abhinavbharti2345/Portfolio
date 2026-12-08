import { memo } from 'react'
import { motion } from 'framer-motion'
import { hobbies } from '../../lib/data'
import { SECTION_IDS } from '../../lib/constants'
import { fadeSlide, staggerContainer } from '../../animations/motionVariants'

function Icon({ name }) {
  const common = 'h-6 w-6 text-[color:var(--section-accent-soft)]'
  if (name === 'gamepad') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 11h4M8 9v4" strokeLinecap="round" />
        <path d="M15 12h.01M18 10h.01M18 14h.01" strokeLinecap="round" />
        <rect x="2" y="6" width="20" height="12" rx="4" />
      </svg>
    )
  }
  if (name === 'server') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="6" rx="2" />
        <rect x="3" y="14" width="18" height="6" rx="2" />
        <path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9" />
      <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" strokeLinejoin="round" />
    </svg>
  )
}

function HobbiesComponent() {
  return (
    <section
      id={SECTION_IDS.hobbies}
      className="theme-hobbies relative flex min-h-0 items-center px-4 py-14 sm:min-h-[100svh] sm:px-8 sm:py-[var(--spacing-section)]"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div data-reveal className="section-shell w-full p-5 sm:p-8">
          <p className="section-kicker text-xs font-medium uppercase tracking-[0.28em]">Beyond the code</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text-strong)] sm:mt-4 sm:text-4xl lg:text-5xl">
            Personality & play
          </h2>
        </div>

        <motion.div
          data-reveal
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-10%' }}
          className="mt-6 grid items-stretch gap-4 sm:mt-12 sm:gap-5 md:grid-cols-3"
        >
          {hobbies.map((h) => (
            <motion.article
              key={h.title}
              variants={fadeSlide}
              whileHover={{ y: -6 }}
              className="glass flex h-full flex-col gap-3 rounded-3xl p-5 transition-colors duration-300 hover:bg-[radial-gradient(110%_85%_at_20%_10%,rgb(var(--section-accent-rgb)/0.14),rgba(5,5,6,0.55)_68%,transparent_100%)] sm:gap-4 sm:p-6"
            >
              <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 sm:h-11 sm:w-11">
                  <Icon name={h.icon} />
                </div>
                <h3 className="text-base font-semibold text-[var(--text-strong)] sm:text-lg">{h.title}</h3>
              </div>
              <p className="readable-copy text-xs leading-relaxed sm:text-sm">{h.copy}</p>

              {h.into?.length ? (
                <div className="border-t border-white/10 pt-3 sm:pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--section-accent-soft)] sm:text-xs">
                    Into
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-soft)] sm:mt-2 sm:text-sm">
                    {h.into.join(' • ')}
                  </p>
                </div>
              ) : null}
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export const Hobbies = memo(HobbiesComponent)
