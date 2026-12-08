import { forwardRef, memo, useCallback, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const MotionButton = motion.button
const MotionA = motion.a

const magneticSpring = { stiffness: 220, damping: 18, mass: 0.35 }

export const Button = memo(
  forwardRef(function Button(
    {
      className = '',
      variant = 'primary',
      children,
      href,
      magnetic = false,
      ...props
    },
    ref,
  ) {
    const wrapRef = useRef(null)
    const mx = useMotionValue(0)
    const my = useMotionValue(0)
    const sx = useSpring(mx, magneticSpring)
    const sy = useSpring(my, magneticSpring)

    const setRefs = useCallback(
      (node) => {
        wrapRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      },
      [ref],
    )

    const onMove = useCallback(
      (e) => {
        if (!magnetic || !wrapRef.current) return
        const r = wrapRef.current.getBoundingClientRect()
        const cx = r.left + r.width / 2
        const cy = r.top + r.height / 2
        mx.set((e.clientX - cx) * 0.12)
        my.set((e.clientY - cy) * 0.12)
      },
      [magnetic, mx, my],
    )

    const onLeave = useCallback(() => {
      mx.set(0)
      my.set(0)
    }, [mx, my])

    const base =
      'group relative isolate inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(var(--section-accent-rgb)/0.78)]'

    const variants = {
      primary:
        'text-[var(--text-strong)] drop-shadow-[0_0_12px_rgb(var(--section-accent-rgb)/0.5)]',
      ghost:
        'text-[var(--text-soft)] hover:text-[var(--text-strong)]',
    }

    const cls = `${base} ${variants[variant] ?? variants.primary} ${className}`

    const motionProps = {
      whileHover: { scale: 1.03, y: -2 },
      whileTap: { scale: 0.97 },
      transition: { type: 'spring', stiffness: 400, damping: 22 },
      className: cls,
      ...(magnetic
        ? {
            onPointerMove: onMove,
            onPointerLeave: onLeave,
            style: { x: sx, y: sy },
          }
        : {}),
      ...props,
      ref: setRefs,
    }

    const glowLayer = (
      <span
        aria-hidden
        className={`pointer-events-none absolute -inset-x-2 -inset-y-1 -z-10 blur-md transition-opacity duration-300 ${
          variant === 'ghost'
            ? 'bg-[radial-gradient(closest-side,rgb(var(--section-accent-rgb)/0.24),transparent)] opacity-0 group-hover:opacity-100'
            : 'bg-[radial-gradient(closest-side,rgb(var(--section-accent-rgb)/0.36),transparent)] opacity-80 group-hover:opacity-100'
        }`}
      />
    )

    if (href) {
      return (
        <MotionA href={href} {...motionProps}>
          {glowLayer}
          <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
        </MotionA>
      )
    }

    return (
      <MotionButton type="button" {...motionProps}>
        {glowLayer}
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </MotionButton>
    )
  }),
)

Button.displayName = 'Button'
