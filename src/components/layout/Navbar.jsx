import { memo, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SECTION_IDS } from '../../lib/constants'

const links = [
  { id: SECTION_IDS.about, label: 'About' },
  { id: SECTION_IDS.projects, label: 'Projects' },
  { id: SECTION_IDS.skills, label: 'Skills' },
  { id: SECTION_IDS.hobbies, label: 'Life' },
  { id: SECTION_IDS.contact, label: 'Connect' },
]

function NavbarComponent() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('top')
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogoClick = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = window.__portfolioLenis

    if (lenis && !prefersReduced) {
      lenis.stop?.()
      lenis.scrollTo(0, {
        duration: 0.62,
        easing: (t) => 1 - (1 - t) ** 3,
        lock: true,
        force: true,
        onComplete: () => lenis.start?.(),
      })
      return
    }

    const behavior = prefersReduced ? 'auto' : 'smooth'
    document.documentElement.scrollTo({ top: 0, behavior })
    window.scrollTo({ top: 0, left: 0, behavior })
  }, [])

  useEffect(() => {
    let rafId = 0

    const updateActive = () => {
      rafId = 0
      const y = window.scrollY
      setScrolled(y > 20)

      if (y < 96) {
        setActive('top')
        return
      }

      const elements = links
        .map((l) => document.getElementById(l.id))
        .filter((el) => el instanceof HTMLElement)

      if (elements.length === 0) return

      const atBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 24
      if (atBottom) {
        setActive(elements[elements.length - 1].id)
        return
      }

      const anchorY = window.innerHeight * 0.38
      let current = elements[0].id

      for (const el of elements) {
        const rect = el.getBoundingClientRect()
        if (rect.top <= anchorY) {
          current = el.id
        }
        if (rect.top <= anchorY && rect.bottom > anchorY) {
          current = el.id
          break
        }
      }

      setActive(current)
    }

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive)
      }
    }

    updateActive()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [])

  useEffect(() => {
    document.body.dataset.section = active
  }, [active])

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8"
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border px-4 py-3 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'surface-divider bg-[#0a0a0c]/75 shadow-[0_10px_30px_rgba(0,0,0,0.4)] backdrop-blur-lg'
            : 'border-white/[0.08] bg-[#0a0a0c]/58 shadow-[0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-lg'
        }`}
      >
        <motion.button
          type="button"
          onClick={handleLogoClick}
          whileTap={{ scale: 0.985 }}
          aria-label="Scroll to top"
          className="group cursor-pointer text-sm font-semibold tracking-tight text-[var(--text-strong)] transition-opacity duration-300 hover:opacity-70"
        >
          AB<span className="text-[rgb(var(--section-accent-rgb))] transition-colors duration-300">.</span>
        </motion.button>
        <ul className="hidden items-center gap-0.5 md:flex">
          {links.map((l) => {
            const isActive = active === l.id
            return (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={`group relative isolate rounded-full px-3.5 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                    isActive ? 'text-[var(--text-strong)]' : 'text-[var(--text-muted)] hover:text-[var(--text-soft)]'
                  }`}
                >
                  <span
                    className={`relative z-10 ${
                      isActive ? 'drop-shadow-[0_0_12px_rgb(var(--section-accent-rgb)/0.75)]' : ''
                    }`}
                  >
                    {l.label}
                  </span>
                  {!isActive ? (
                    <span className="pointer-events-none absolute -inset-x-1 -inset-y-1 -z-10 bg-[radial-gradient(closest-side,rgb(var(--section-accent-rgb)/0.25),transparent)] opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />
                  ) : (
                    <motion.span
                      layoutId="nav-active-glow"
                      className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 -z-10 bg-[radial-gradient(closest-side,rgb(var(--section-accent-rgb)/0.45),transparent)] blur-md"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={`#${SECTION_IDS.contact}`}
            onClick={() => setMenuOpen(false)}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-[rgb(var(--section-accent-rgb)/0.55)] hover:text-white"
          >
            Connect
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-200 transition hover:border-white/25 hover:text-white"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/[0.08] bg-[#0a0a0c]/92 p-3 shadow-[0_16px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {links.map((l) => {
                const isActive = active === l.id
                return (
                  <li key={l.id}>
                    <a
                      href={`#${l.id}`}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                        isActive
                          ? 'bg-white/[0.07] text-[var(--text-strong)]'
                          : 'text-[var(--text-muted)] hover:bg-white/[0.04] hover:text-[var(--text-soft)]'
                      }`}
                    >
                      <span>{l.label}</span>
                      {isActive ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--section-accent-rgb))]" />
                      ) : null}
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  )
}

export const Navbar = memo(NavbarComponent)
