import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import {
  motion, AnimatePresence, useMotionValue, useSpring, useScroll, useVelocity, useInView, animate, useTransform,
} from 'motion/react'
import Lenis from 'lenis'
import { useLang } from '../i18n'
import { ui } from '../data'

export function LangToggle() {
  const { lang, t, toggle } = useLang()
  return (
    <button
      onClick={toggle}
      aria-label={t(ui.langSwitch)}
      className="relative h-9 overflow-hidden rounded-full px-2.5 font-mono text-xs font-medium text-fg/70 transition hover:bg-fg/10 hover:text-fg"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={lang}
          className="block"
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {lang === 'vi' ? 'VI' : 'EN'}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export function ThemeToggle() {
  const { t } = useLang()
  const root = document.documentElement
  const [theme, setTheme] = useState(root.dataset.theme || 'dark')

  const toggle = (e) => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const apply = () => {
      root.dataset.theme = next
      try { localStorage.setItem('theme', next) } catch { /* storage blocked */ }
      setTheme(next)
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduced) return apply()
    const r = e.currentTarget.getBoundingClientRect()
    root.style.setProperty('--vt-x', `${r.left + r.width / 2}px`)
    root.style.setProperty('--vt-y', `${r.top + r.height / 2}px`)
    // The theme is already applied if the animation gets interrupted (e.g. by a resize).
    document.startViewTransition(() => flushSync(apply)).ready.catch(() => {})
  }

  return (
    <button
      onClick={toggle}
      aria-label={t(theme === 'dark' ? ui.themeToLight : ui.themeToDark)}
      className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full text-accent-strong transition hover:bg-fg/10"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.svg
          key={theme}
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ rotate: -90, scale: 0, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 90, scale: 0, opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {theme === 'dark' ? (
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" fill="currentColor" />
          ) : (
            <>
              <circle cx="12" cy="12" r="4" fill="currentColor" />
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </>
          )}
        </motion.svg>
      </AnimatePresence>
    </button>
  )
}

export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.09 })
    window.__lenis = lenis
    let id
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); lenis.destroy() }
  }, [])
}

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 350, damping: 30, mass: 0.6 })
  const ry = useSpring(y, { stiffness: 350, damping: 30, mass: 0.6 })
  const [hover, setHover] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const [inside, setInside] = useState(false)

  // Scrolling down trails light upward from the cursor (the way the page moves), and vice versa.
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 220, damping: 32 })
  const trailRotate = useTransform(velocity, (v) => (v >= 0 ? 0 : 180))
  const trailScale = useTransform(velocity, (v) => Math.min(Math.abs(v) / 2200, 1))
  const trailOpacity = useTransform(velocity, (v) => Math.min(Math.abs(v) / 900, 0.75))

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    setEnabled(true)
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setInside(true)
      setHover(!!e.target.closest('a, button, [data-cursor]'))
    }
    const leave = () => setInside(false)
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [x, y])

  if (!enabled) return null
  return (
    <>
      {inside && (
        <motion.div
          data-cursor-trail
          className="pointer-events-none fixed left-0 top-0 z-[99] h-0 w-0"
          style={{ x, y, rotate: trailRotate, opacity: trailOpacity }}
        >
          <motion.div
            className="absolute bottom-0 left-1/2 h-64 w-7 origin-bottom -translate-x-1/2 rounded-full bg-gradient-to-t from-accent to-transparent blur-md"
            style={{ scaleY: trailScale }}
          />
        </motion.div>
      )}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference"
        style={{ x, y }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white mix-blend-difference"
        style={{ x: rx, y: ry }}
        animate={{ width: hover ? 72 : 36, height: hover ? 72 : 36, backgroundColor: hover ? '#ffffff' : 'rgba(255,255,255,0)' }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      />
    </>
  )
}

export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null)
  const x = useSpring(0, { stiffness: 200, damping: 15 })
  const y = useSpring(0, { stiffness: 200, damping: 15 })
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * strength)
    y.set((e.clientY - r.top - r.height / 2) * strength)
  }
  const reset = () => { x.set(0); y.set(0) }
  return (
    <motion.div ref={ref} onPointerMove={onMove} onPointerLeave={reset} style={{ x, y }} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  )
}

const BEAM_COUNT = 32

function makeBeams() {
  // Angles are spread evenly (with jitter) so beams converge from every direction.
  // Later beams (only shown at higher progress) are faster, so the stream speeds up as loading advances.
  const order = Array.from({ length: BEAM_COUNT }, (_, i) => i).sort(() => Math.random() - 0.5)
  return order.map((slot, i) => ({
    angle: (slot / BEAM_COUNT) * 360 + (Math.random() - 0.5) * (360 / BEAM_COUNT),
    length: 80 + Math.random() * 180,
    thickness: Math.random() < 0.25 ? 2 : 1,
    duration: 1.8 - (i / BEAM_COUNT) * 0.9 + Math.random() * 0.3,
    delay: -Math.random() * 1.8,
  }))
}

function Beams({ count }) {
  const [beams] = useState(makeBeams)
  const visible = Math.round(8 + (count / 100) * (BEAM_COUNT - 8))
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {beams.slice(0, visible).map((b, i) => (
        <div key={i} className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transform: `rotate(${b.angle}deg)` }}>
          <span
            className="beam absolute right-0 top-0 rounded-full bg-gradient-to-r from-transparent via-accent/60 to-grad-a"
            style={{
              width: b.length,
              height: b.thickness,
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            }}
          />
        </div>
      ))}
    </div>
  )
}

export function Preloader({ onDone }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 1.8,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => setTimeout(onDone, 250),
    })
    return () => controls.stop()
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-6 bg-ink p-4"
      exit={{ y: '-100%', transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
    >
      <Beams count={count} />
      <div className="relative">
        <motion.div
          className="absolute inset-0 -z-10 rounded-full bg-accent blur-3xl"
          initial={{ opacity: 0.18, scale: 1 }}
          animate={count === 100 ? { opacity: [0.18, 0.6, 0.18], scale: [1, 1.5, 1] } : { opacity: 0.18, scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
        <motion.div
          className="text-gradient text-7xl font-bold leading-none tabular-nums md:text-9xl"
          animate={count === 100 ? { scale: [1, 1.12, 1] } : { scale: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          {count}%
        </motion.div>
      </div>
      <div
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-grad-a to-grad-b"
        style={{ width: `${count}%` }}
      />
      <div className="overflow-hidden">
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-sm uppercase tracking-[0.3em] text-fg/60"
        >
          Loading
        </motion.div>
      </div>
    </motion.div>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-grad-a to-grad-b"
    />
  )
}

export function Background() {
  const { scrollYProgress } = useScroll()
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 180])
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <motion.div style={{ rotate }} className="absolute inset-0">
        <motion.div
          className="absolute -left-40 -top-40 h-[40rem] w-[40rem] rounded-full bg-blob-1/30 blur-[120px]"
          animate={{ x: [0, 120, -60, 0], y: [0, 80, 140, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -right-40 top-1/3 h-[36rem] w-[36rem] rounded-full bg-blob-2/25 blur-[120px]"
          animate={{ x: [0, -140, 40, 0], y: [0, -100, 60, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[-10rem] left-1/3 h-[30rem] w-[30rem] rounded-full bg-blob-3/15 blur-[120px]"
          animate={{ x: [0, 80, -120, 0], y: [0, -60, 20, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
      <div className="grain" />
    </div>
  )
}

export function Reveal({ children, delay = 0, y = 40, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SplitText({ text, className = '', delay = 0, stagger = 0.04 }) {
  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {text.split('').map((ch, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden>
          <motion.span
            className="inline-block"
            initial={{ y: '110%', rotate: 8 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 1, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
          >
            {ch === ' ' ? ' ' : ch}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export function Counter({ value, suffix = '', decimals = 0 }) {
  const { lang } = useLang()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 2.2, ease: [0.16, 1, 0.3, 1], onUpdate: setN })
    return () => c.stop()
  }, [inView, value])
  const text = n.toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
  return <span ref={ref} className="tabular-nums">{text}{suffix}</span>
}

export function Marquee({ items, reverse = false }) {
  const row = [...items, ...items]
  return (
    <div className="relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        className="flex shrink-0 gap-12 pr-12"
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap text-4xl font-bold text-fg/15 md:text-7xl">
            {t} <span className="text-gradient">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
