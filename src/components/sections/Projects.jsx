import { memo, useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Card } from '../ui/Card'
import { projects } from '../../lib/data'
import { SECTION_IDS } from '../../lib/constants'
import { modalBackdrop, modalPanel } from '../../animations/motionVariants'

function ProjectCard({ project, onOpen, featured }) {
  return (
    <Card
      className={`group relative h-full cursor-pointer border ${featured ? 'border-white/15 bg-[#111113]/92 sm:col-span-2 shadow-[0_0_30px_rgb(var(--section-accent-rgb)/0.08)]' : 'border-white/8 bg-[#111113]/82'} p-5 transition-[transform,box-shadow,border-color,background-color] duration-400 hover:-translate-y-1 sm:p-7 lg:p-8 overflow-hidden`}
      whileHover={{
        y: -6,
        boxShadow:
          '0 20px 40px rgba(0,0,0,0.4), 0 0 0 1px rgb(var(--section-accent-rgb) / 0.4)',
      }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen(project)
        }
      }}
    >
      <div className="relative flex h-full flex-col justify-between gap-4">
        <div className="space-y-4">
          <div>
            <h3 className={`${featured ? 'text-2xl sm:text-3xl' : 'text-xl'} font-semibold tracking-tight text-[var(--text-strong)] group-hover:text-white transition-colors duration-300`}>{project.name}</h3>
            <p className={`readable-copy ${featured ? 'mt-3 text-base text-[var(--section-accent-soft)]' : 'mt-2 text-sm'}`}>{project.tagline}</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <li
                key={t}
                className="rounded-full border border-white/10 bg-[#09090b]/70 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[var(--text-soft)]"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
        <span className="section-kicker text-xs font-medium">Open detail →</span>
      </div>
    </Card>
  )
}

const MemoProjectCard = memo(ProjectCard)

function ProjectsComponent() {
  const [active, setActive] = useState(null)
  const [expandedMobileId, setExpandedMobileId] = useState(null)

  const close = useCallback(() => setActive(null), [])

  useEffect(() => {
    if (!active) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [active, close])

  const list = useMemo(() => projects, [])

  return (
    <section
      id={SECTION_IDS.projects}
      className="theme-projects relative px-4 py-[var(--spacing-section)] sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="section-shell w-full p-6 sm:p-8">
          <p className="section-kicker text-xs font-medium uppercase tracking-[0.28em]">Selected work</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--text-strong)] sm:text-4xl lg:text-5xl">
            Projects with depth
          </h2>
          <p className="readable-copy mt-4 text-sm sm:text-base">
            Full-stack AI systems, developer tooling, and offline-first products—from AST analysis to 3D terrain twins. Tap a card to explore.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:hidden">
          {list.map((p) => {
            const isExpanded = expandedMobileId === p.id
            return (
              <div
                key={p.id}
                className={`rounded-2xl border transition-colors ${
                  isExpanded
                    ? 'border-[rgb(var(--section-accent-rgb)/0.38)] bg-[#111113]/95'
                    : 'border-white/8 bg-[#111113]/85'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedMobileId((prev) => (prev === p.id ? null : p.id))}
                  aria-expanded={isExpanded}
                  className="w-full px-4 py-3.5 text-left"
                >
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold tracking-tight text-[var(--text-strong)]">
                      {p.name}
                    </h3>
                    <p className="mt-1 truncate text-xs text-[var(--text-soft)]">{p.tagline}</p>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded ? (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-4 border-t border-white/8 px-4 pb-4 pt-3">
                        <p className="text-xs leading-relaxed text-zinc-300">{p.description}</p>

                        <ul className="flex flex-wrap gap-1.5">
                          {p.stack.map((t) => (
                            <li
                              key={t}
                              className="rounded-full border border-white/10 bg-[#09090b]/70 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[var(--text-soft)]"
                            >
                              {t}
                            </li>
                          ))}
                        </ul>

                        {(p.liveUrl || p.repoUrl || p.extendedDetails) ? (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {p.liveUrl ? (
                              <a
                                href={p.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center rounded-full border border-white/12 bg-white/6 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-strong)] transition hover:border-[rgb(var(--section-accent-rgb)/0.55)]"
                              >
                                {p.ctaLabel || 'Open Live Site'}
                              </a>
                            ) : null}
                            {p.repoUrl ? (
                              <a
                                href={p.repoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center rounded-full border border-white/12 bg-white/4 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-300 transition hover:border-white/25 hover:text-white"
                              >
                                GitHub →
                              </a>
                            ) : null}
                            {p.extendedDetails ? (
                              <button
                                type="button"
                                onClick={() => setActive(p)}
                                className="inline-flex items-center rounded-full border border-[rgb(var(--section-accent-rgb)/0.35)] bg-[rgb(var(--section-accent-rgb)/0.1)] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--section-accent-soft)]"
                              >
                                Case study →
                              </button>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        <div className="perspective-[1400px] hidden sm:mt-14 sm:grid sm:grid-cols-2 sm:gap-6 lg:mt-16 lg:grid-cols-2">
          {list.map((p) => (
            <MemoProjectCard key={p.id} project={p} onOpen={setActive} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-[60] flex items-end justify-center bg-black/65 p-4 backdrop-blur-md sm:items-center"
            variants={modalBackdrop}
            initial="hidden"
            animate="show"
            exit="exit"
            onClick={close}
            role="presentation"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-title"
              className="relative z-[61] flex max-h-[88dvh] w-full max-w-2xl flex-col rounded-2xl glass-strong p-5 shadow-[0_24px_64px_rgba(0,0,0,0.5)] sm:max-h-[90vh] sm:rounded-3xl sm:p-8"
              variants={modalPanel}
              initial="hidden"
              animate="show"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              tabIndex={-1}
            >
              <button
                type="button"
                onClick={close}
                className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300 transition hover:border-white/20 hover:text-white backdrop-blur-md"
              >
                Close
              </button>
              
              <div className="overflow-y-auto pr-2 pb-2">
                <p className="section-kicker text-xs font-medium uppercase tracking-[0.22em]">Case study</p>
                <h3 id="project-title" className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text-strong)]">
                  {active.name}
                </h3>
                <p className="readable-copy mt-2 text-sm text-[var(--section-accent-soft)]">{active.tagline}</p>
                
                {active.extendedDetails ? (
                  <div className="mt-8 space-y-8 text-sm leading-relaxed text-zinc-200">
                    <p className="text-[15px] leading-relaxed text-zinc-300">{active.description}</p>
                    
                    {active.extendedDetails.features?.length ? (
                      <div className="space-y-4">
                        <h4 className="text-zinc-100 font-semibold tracking-wider text-[11px] uppercase opacity-80">Core Features</h4>
                        <ul className="list-disc pl-5 space-y-2 text-[15px] text-zinc-300 marker:text-zinc-600">
                          {active.extendedDetails.features.map(f => <li key={f}>{f}</li>)}
                        </ul>
                      </div>
                    ) : null}

                    {active.extendedDetails.architecture ? (
                      <div className="space-y-4 pt-2">
                        <h4 className="text-zinc-100 font-semibold tracking-wider text-[11px] uppercase opacity-80">Architecture</h4>
                        <p className="text-[15px] text-zinc-300 leading-relaxed">{active.extendedDetails.architecture}</p>
                      </div>
                    ) : null}

                    {active.extendedDetails.ai ? (
                      <div className="space-y-4 pt-2">
                        <h4 className="text-zinc-100 font-semibold tracking-wider text-[11px] uppercase opacity-80">AI Integration</h4>
                        <p className="text-[15px] text-zinc-300 leading-relaxed">{active.extendedDetails.ai}</p>
                      </div>
                    ) : null}

                    {active.extendedDetails.highlights && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 pb-2">
                        {active.extendedDetails.highlights.map(h => (
                          <div key={h.title} className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-4 flex items-center gap-3.5 transition-colors duration-300 hover:bg-white/[0.06] hover:border-white/[0.15]">
                            <span className="text-xl">{h.icon}</span>
                            <span className="text-sm font-medium tracking-tight text-zinc-200">{h.title}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="mt-5 text-sm leading-relaxed text-zinc-200">{active.description}</p>
                )}

                <div className="mt-8 flex flex-wrap gap-2">
                  {active.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-black/35 px-3 py-1 text-[11px] font-medium text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {(active.liveUrl || active.repoUrl) ? (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {active.liveUrl ? (
                      <a
                        href={active.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center rounded-full border border-white/12 bg-white/6 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-strong)] transition duration-300 hover:border-[rgb(var(--section-accent-rgb)/0.55)] hover:bg-[rgb(var(--section-accent-rgb)/0.14)] hover:shadow-[0_0_20px_rgb(var(--section-accent-rgb)/0.2)]"
                      >
                        {active.ctaLabel || 'Open Live Site'}
                      </a>
                    ) : null}
                    {active.repoUrl ? (
                      <a
                        href={active.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center rounded-full border border-white/12 bg-white/4 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-300 transition duration-300 hover:border-white/25 hover:bg-white/10 hover:text-white"
                      >
                        View on GitHub →
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}

export const Projects = memo(ProjectsComponent)
