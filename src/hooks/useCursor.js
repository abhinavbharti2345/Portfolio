import { useEffect, useRef, useState } from 'react'

function getFinePointer() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(pointer: fine) and (hover: hover)').matches
}

export function useCursor() {
  const follower = useRef(null)
  const [enabled, setEnabled] = useState(getFinePointer)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)')
    const onChange = () => setEnabled(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!enabled) return undefined

    const el = follower.current
    if (!el) return undefined

    let frame = 0
    let initialized = false
    let visible = false
    let hovering = false
    const pos = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }

    const applyTransform = () => {
      const s = hovering ? 1.35 : 1
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${s})`
    }

    const tick = () => {
      frame = 0
      const dx = target.x - pos.x
      const dy = target.y - pos.y

      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
        pos.x = target.x
        pos.y = target.y
        applyTransform()
        return
      }

      pos.x += dx * 0.3
      pos.y += dy * 0.3
      applyTransform()
      frame = requestAnimationFrame(tick)
    }

    const scheduleTick = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const onMove = (e) => {
      if (e.pointerType === 'touch') {
        if (visible) {
          visible = false
          el.style.opacity = '0'
        }
        return
      }

      target.x = e.clientX
      target.y = e.clientY

      if (!initialized) {
        pos.x = target.x
        pos.y = target.y
        initialized = true
      }

      if (!visible) {
        visible = true
        el.style.opacity = '1'
      }

      scheduleTick()
    }

    const onLeave = () => {
      visible = false
      el.style.opacity = '0'
    }

    const onOver = (e) => {
      const next = Boolean(e.target?.closest?.('a, button, [role="button"]'))
      if (next !== hovering) {
        hovering = next
        if (visible) applyTransform()
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('blur', onLeave)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [enabled])

  return { followerRef: follower, enabled }
}
