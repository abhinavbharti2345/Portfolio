import { memo, useState } from 'react'
import { motion } from 'framer-motion'
import { techCategories, expertise } from '../../lib/data'
import { SECTION_IDS } from '../../lib/constants'
import { fadeSlide, staggerContainer } from '../../animations/motionVariants'

function TechCategory({ category }) {
  return (
    <div className="py-4 first:pt-0 last:pb-0">
      <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--section-accent-soft)]">
        {category.name}
      </h4>
      <p className="mt-2 text-sm leading-relaxed text-[var(--text-soft)]">
        {category.techs.join(' • ')}
      </p>
    </div>
  )
}

function SkillsComponent() {
  const [mobileTab, setMobileTab] = useState('technologies')

  return (
    <section
      id={SECTION_IDS.skills}
      className="theme-skills relative px-4 py-14 sm:px-8 sm:py-[var(--spacing-section)]"
    >
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="section-shell w-full p-5 sm:p-8">
          <p className="section-kicker text-xs font-medium uppercase tracking-[0.28em]">Expertise</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text-strong)] sm:mt-4 sm:text-4xl lg:text-5xl">
            Full-Stack AI Engineering
          </h2>
          <p className="readable-copy mt-3 text-sm sm:mt-4 sm:text-base">
            Designing, engineering, and deploying scalable AI-powered products end-to-end.
          </p>
        </div>

        <div className="mt-5 flex gap-2 sm:hidden" role="tablist" aria-label="Skills view">
          {[
            { id: 'technologies', label: 'Technologies' },
            { id: 'expertise', label: 'Expertise' },
          ].map((tab) => {
            const isActive = mobileTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setMobileTab(tab.id)}
                className={`flex-1 rounded-2xl px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all ${
                  isActive
                    ? 'bg-[radial-gradient(closest-side,rgb(var(--section-accent-rgb)/0.22),rgb(var(--section-accent-rgb)/0.06))] text-[var(--text-strong)] shadow-[0_0_18px_rgb(var(--section-accent-rgb)/0.2)]'
                    : 'bg-white/[0.03] text-[var(--text-muted)] hover:text-[var(--text-soft)]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="mt-4 sm:hidden">
          {mobileTab === 'technologies' ? (
            <div className="glass divide-y divide-white/8 rounded-3xl p-5">
              {techCategories.map((category) => (
                <div key={category.name} className="py-4 first:pt-0 last:pb-0">
                  <TechCategory category={category} />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {expertise.map((exp) => (
                <div
                  key={exp.title}
                  className="rounded-3xl bg-[radial-gradient(110%_85%_at_18%_20%,rgb(var(--section-accent-rgb)/0.09),rgba(5,5,6,0.48)_65%,transparent_100%)] p-5"
                >
                  <h3 className="text-base font-semibold text-[var(--text-strong)]">{exp.title}</h3>
                  <p className="readable-copy mt-2 text-xs leading-relaxed">{exp.detail}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-14 hidden gap-8 sm:grid lg:grid-cols-2 lg:items-stretch lg:gap-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-12%' }}
            className="glass flex h-full flex-col rounded-3xl p-5 sm:p-8"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">Technologies</h3>
            <div className="mt-6 divide-y divide-white/8 sm:mt-7">
              {techCategories.map((category) => (
                <motion.div key={category.name} variants={fadeSlide} className="py-4 first:pt-0 last:pb-0">
                  <TechCategory category={category} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-12%' }}
            className="grid gap-4 md:grid-cols-3 lg:flex lg:h-full lg:flex-col"
          >
            {expertise.map((exp) => (
              <motion.div
                key={exp.title}
                variants={fadeSlide}
                whileHover={{ y: -3, transition: { type: 'spring', stiffness: 320, damping: 22 } }}
                className="flex flex-1 flex-col justify-center rounded-3xl bg-[radial-gradient(110%_85%_at_18%_20%,rgb(var(--section-accent-rgb)/0.09),rgba(5,5,6,0.48)_65%,transparent_100%)] p-5 transition-colors duration-300 hover:bg-[radial-gradient(110%_85%_at_18%_20%,rgb(var(--section-accent-rgb)/0.16),rgba(5,5,6,0.52)_65%,transparent_100%)] sm:p-7"
              >
                <h3 className="text-lg font-semibold text-[var(--text-strong)]">{exp.title}</h3>
                <p className="readable-copy mt-3 text-sm leading-relaxed">{exp.detail}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export const Skills = memo(SkillsComponent)
