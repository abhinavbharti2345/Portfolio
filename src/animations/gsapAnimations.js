import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initSectionReveal(root = document) {
  const isTouchOrCompact =
    typeof window !== 'undefined' &&
    window.matchMedia('(max-width: 1024px), (pointer: coarse)').matches

  const ctx = gsap.context(() => {
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        isTouchOrCompact
          ? { autoAlpha: 0, y: 18 }
          : { autoAlpha: 0, y: 36, filter: 'blur(8px)' },
        {
          autoAlpha: 1,
          y: 0,
          ...(isTouchOrCompact ? {} : { filter: 'blur(0px)' }),
          duration: isTouchOrCompact ? 0.45 : 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: isTouchOrCompact ? 'top 92%' : 'top 84%',
            toggleActions: isTouchOrCompact ? 'play none none none' : 'play none none reverse',
          },
        },
      )
    })
  }, root)

  return () => ctx.revert()
}

export function initParallaxLayers(root = document) {
  const ctx = gsap.context(() => {
    gsap.utils.toArray('[data-parallax]').forEach((el) => {
      const speed = Number(el.dataset.parallax) || 0.12
      gsap.to(el, {
        yPercent: -8 * speed * 10,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          scrub: 1.1,
          start: 'top bottom',
          end: 'bottom top',
        },
      })
    })
  }, root)

  return () => ctx.revert()
}
