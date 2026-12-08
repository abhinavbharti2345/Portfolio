import { memo } from 'react'
import { motion } from 'framer-motion'
import { techCategories, expertise } from '../../lib/data'
import { SECTION_IDS } from '../../lib/constants'
import { fadeSlide, staggerContainer } from '../../animations/motionVariants'

function TechCategory({ category }) {
  return (
    <div className="space-y-4">
      <h4 className="text-[13px] font-medium text-zinc-300">{category.name}</h4>
      <div className="flex flex-wrap gap-2">
        {category.techs.map(tech => (
          <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium tracking-wider uppercase text-zinc-400">
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}

function SkillsComponent() {
  return (
    <section
      id={SECTION_IDS.skills}
      className="theme-skills relative px-4 py-[var(--spacing-section)] sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="section-shell max-w-2xl p-6 sm:p-8">
          <p className="section-kicker text-xs font-medium uppercase tracking-[0.28em]">Expertise</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--text-strong)] sm:text-4xl lg:text-5xl">
            Full-Stack AI Engineering
          </h2>
          <p className="readable-copy mt-4 text-sm sm:text-base">
            Designing, engineering, and deploying scalable AI-powered products end-to-end.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:mt-14 sm:gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-12%' }}
            className="glass flex h-full flex-col justify-between rounded-3xl p-5 sm:p-8"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">Technologies</h3>
            <div className="mt-6 space-y-6 sm:mt-7">
              {techCategories.map((category) => (
                <motion.div key={category.name} variants={fadeSlide}>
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
                className="flex flex-1 flex-col justify-center rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.09] to-transparent p-5 shadow-[0_24px_80px_rgba(0,0,0,0.4)] sm:p-7"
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
