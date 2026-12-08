import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring,
  useMotionTemplate, useMotionValueEvent,
} from 'motion/react'
import { profile, about, projects, skills, marquee } from '../data'
import { Magnetic, Reveal, SplitText, Counter, Marquee, ThemeToggle, scrollToId } from './effects'

const asset = (p) => (p && !p.startsWith('http') ? import.meta.env.BASE_URL + p : p)
const ease = [0.22, 1, 0.36, 1]

export function Nav() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(v > prev && v > 200)
  })
  const links = ['about', 'work', 'skills', 'contact']
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: hidden ? -100 : 0, opacity: 1 }}
      transition={{ duration: 0.5, ease }}
      className="fixed left-1/2 top-5 z-50 -translate-x-1/2"
    >
      <div className="flex items-center gap-1 rounded-full border border-fg/10 bg-fg/5 px-2 py-2 backdrop-blur-xl">
        <button onClick={() => scrollToId('top')} className="px-4 py-2 font-bold max-sm:hidden">
          {profile.name}<span className="text-accent">.</span>
        </button>
        {links.map((l) => (
          <Magnetic key={l} strength={0.25}>
            <button
              onClick={() => scrollToId(l)}
              className="rounded-full px-4 py-2 text-sm capitalize text-fg/70 transition hover:bg-fg/10 hover:text-fg max-sm:px-2.5"
            >
              {l}
            </button>
          </Magnetic>
        ))}
        <ThemeToggle />
      </div>
    </motion.nav>
  )
}

function RotatingRole() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2400)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={i}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.6, ease }}
          className="text-gradient whitespace-nowrap"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function CircleBadge() {
  const text = 'AVAILABLE FOR WORK • OPEN TO COLLAB • '
  return (
    <div className="relative h-32 w-32 md:h-40 md:w-40">
      <motion.svg
        viewBox="0 0 100 100"
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <path id="circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-fg/70 font-mono text-[7.4px] tracking-[0.12em]">
          <textPath href="#circle">{text}</textPath>
        </text>
      </motion.svg>
      <div className="absolute inset-[30%] overflow-hidden rounded-full bg-gradient-to-br from-grad-a to-grad-b">
        {profile.avatar ? (
          <img src={asset(profile.avatar)} alt={profile.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-on-accent">{profile.name[0]}</div>
        )}
      </div>
    </div>
  )
}

export function Hero({ ready }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const y = useTransform(scrollYProgress, [0, 1], [0, 200])

  return (
    <section id="top" ref={ref} className="relative flex min-h-svh items-center px-6 md:px-12">
      <motion.div style={{ scale, opacity, y }} className="mx-auto w-full max-w-7xl">
        {ready && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease }}
              className="mb-6 flex items-center gap-3 font-mono text-sm text-fg/60"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              Xin chào, mình là {profile.fullName} — {profile.location}
            </motion.div>

            <h1 className="text-[22vw] font-bold leading-[0.85] tracking-tighter md:text-[15vw]">
              <SplitText text={profile.name.toUpperCase()} delay={0.1} stagger={0.08} />
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6, type: 'spring', stiffness: 200 }}
                className="inline-block text-accent"
              >
                .
              </motion.span>
            </h1>

            <div className="mt-8 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8, ease }}
                  className="text-3xl font-medium md:text-5xl"
                >
                  <RotatingRole />
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.8, ease }}
                  className="mt-4 text-lg text-fg/60"
                >
                  {profile.tagline}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.8, ease }}
                  className="mt-8 flex flex-wrap gap-4"
                >
                  <Magnetic>
                    <button
                      onClick={() => scrollToId('work')}
                      className="group relative overflow-hidden rounded-full bg-fg px-8 py-4 font-medium text-ink"
                    >
                      <span className="relative z-10 transition group-hover:text-on-accent">Xem dự án →</span>
                      <span className="absolute inset-0 translate-y-full rounded-full bg-gradient-to-r from-grad-a to-grad-b transition-transform duration-500 group-hover:translate-y-0" />
                    </button>
                  </Magnetic>
                  {profile.cv && (
                    <Magnetic>
                      <a
                        href={asset(profile.cv)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block rounded-full border border-fg/20 px-8 py-4 font-medium transition hover:border-fg"
                      >
                        Tải CV
                      </a>
                    </Magnetic>
                  )}
                </motion.div>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.8, duration: 1.2, ease }}
                className="self-end"
              >
                <CircleBadge />
              </motion.div>
            </div>
          </>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-xs text-fg/40"
      >
        SCROLL
        <div className="h-12 w-px overflow-hidden bg-fg/10">
          <motion.div
            className="h-1/2 w-full bg-fg"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  )
}

export function TechMarquee() {
  return (
    <section className="space-y-6 py-20">
      <Marquee items={marquee} />
      <Marquee items={[...marquee].reverse()} reverse />
    </section>
  )
}

function Word({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  return <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">{word}</motion.span>
}

export function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = about.text.split(' ')
  return (
    <section id="about" className="px-6 py-32 md:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-10 font-mono text-sm text-accent-strong">// 01 — About me</p>
        </Reveal>
        <p ref={ref} className="text-3xl font-medium leading-tight md:text-6xl">
          {words.map((w, i) => (
            <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
          ))}
        </p>
        <div className="mt-24 grid gap-6 md:grid-cols-3">
          {about.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.15}>
              <div className="rounded-3xl border border-fg/10 bg-fg/[0.03] p-8 backdrop-blur">
                <div className="text-gradient text-6xl font-bold md:text-7xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-fg/60">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ p, index }) {
  const ref = useRef(null)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 150, damping: 15 })
  const ry = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 150, damping: 15 })
  const px = useTransform(mx, (v) => `${v * 100}%`)
  const py = useTransform(my, (v) => `${v * 100}%`)
  const spotlight = useMotionTemplate`radial-gradient(500px circle at ${px} ${py}, rgba(240,185,11,0.18), transparent 40%)`

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const reset = () => { mx.set(0.5); my.set(0.5) }
  const [c1, c2] = p.color

  return (
    <motion.article
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      data-cursor
      className="group relative flex h-[70vh] max-h-[640px] w-[85vw] shrink-0 flex-col overflow-hidden rounded-[2rem] border border-fg/10 bg-fg/[0.03] backdrop-blur md:w-[60vw] lg:w-[46vw]"
    >
      <motion.div style={{ background: spotlight }} className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative h-[55%] overflow-hidden" style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}>
        {p.image ? (
          <img
            src={asset(p.image)}
            alt={p.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center transition-transform duration-700 group-hover:scale-110">
            <div className="w-3/4 rounded-xl border border-white/30 bg-black/30 shadow-2xl backdrop-blur-md">
              <div className="flex gap-1.5 border-b border-white/20 p-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              </div>
              <div className="space-y-2 p-5 font-mono text-xs text-white/80">
                <div><span className="text-pink-300">const</span> project = <span className="text-amber-200">"{p.title}"</span></div>
                <div><span className="text-pink-300">await</span> ship(project)</div>
                <div className="text-white/40">// ✓ deployed</div>
              </div>
            </div>
          </div>
        )}
        <div className="absolute left-6 top-6 font-mono text-sm text-white/90">
          {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-2xl font-bold md:text-4xl">{p.title}</h3>
            <span className="font-mono text-sm text-fg/40">{p.year}</span>
          </div>
          <p className="mt-3 line-clamp-3 text-fg/60">{p.description}</p>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {p.tech.map((t) => (
              <span key={t} className="rounded-full border border-fg/15 px-3 py-1 font-mono text-xs text-fg/70">{t}</span>
            ))}
          </div>
          <div className="relative z-30 flex gap-3">
            {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="text-sm underline-offset-4 hover:underline">Code ↗</a>}
            {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="text-sm underline-offset-4 hover:underline">Live ↗</a>}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export function Projects() {
  const section = useRef(null)
  const track = useRef(null)
  const [distance, setDistance] = useState(0)

  useLayoutEffect(() => {
    const measure = () => setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth))
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, (v) => -v * distance)
  const smoothX = useSpring(x, { stiffness: 120, damping: 30, mass: 0.4 })
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="work" ref={section} className="relative" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-8 flex w-full max-w-7xl items-end justify-between px-6 md:px-12">
          <div>
            <p className="mb-3 font-mono text-sm text-accent-strong">// 02 — Selected work</p>
            <h2 className="text-5xl font-bold tracking-tight md:text-7xl">Dự án <span className="text-gradient">nổi bật</span></h2>
          </div>
          <div className="hidden h-1 w-48 overflow-hidden rounded-full bg-fg/10 md:block">
            <motion.div style={{ width: bar }} className="h-full bg-gradient-to-r from-grad-a to-grad-b" />
          </div>
        </div>
        <motion.div ref={track} style={{ x: smoothX }} className="flex gap-8 px-6 md:px-12">
          {projects.map((p, i) => <ProjectCard key={p.title} p={p} index={i} />)}
          <div className="flex w-[40vw] shrink-0 items-center justify-center md:w-[25vw]">
            <Magnetic>
              <a
                href={profile.socials[0]?.url}
                target="_blank"
                rel="noreferrer"
                className="flex h-40 w-40 items-center justify-center rounded-full border border-fg/20 text-center text-lg transition hover:bg-fg hover:text-ink"
              >
                Xem thêm<br />trên GitHub ↗
              </a>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="px-6 py-32 md:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-3 font-mono text-sm text-accent-strong">// 03 — Toolbox</p>
          <h2 className="mb-16 text-5xl font-bold tracking-tight md:text-7xl">Kỹ năng & <span className="text-gradient">công cụ</span></h2>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-6">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.1} className={i < 2 ? 'md:col-span-3' : 'md:col-span-2'}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative h-full overflow-hidden rounded-3xl border border-fg/10 bg-fg/[0.03] p-8 backdrop-blur"
              >
                <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-accent/0 blur-3xl transition duration-700 group-hover:bg-accent/30" />
                <div className="relative">
                  <div className="mb-6 flex items-center justify-between">
                    <h3 className="text-2xl font-bold">{g.group}</h3>
                    <span className="font-mono text-sm text-fg/30">0{i + 1}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((s, j) => (
                      <motion.span
                        key={s}
                        initial={{ opacity: 0, scale: 0.6 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + j * 0.06, type: 'spring', stiffness: 260, damping: 18 }}
                        whileHover={{ scale: 1.1, rotate: -3 }}
                        className="rounded-full bg-fg/5 px-4 py-2 text-sm ring-1 ring-fg/10 transition-colors hover:bg-gradient-to-r hover:from-grad-a hover:to-grad-b hover:text-on-accent"
                      >
                        {s}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit' }))
    tick()
    const t = setInterval(tick, 30000)
    return () => clearInterval(t)
  }, [])
  const copy = async () => {
    await navigator.clipboard.writeText(profile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section id="contact" className="relative px-6 pb-10 pt-32 md:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-6 font-mono text-sm text-accent-strong">// 04 — Contact</p>
        </Reveal>
        <h2 className="text-[13vw] font-bold leading-[0.9] tracking-tighter md:text-[9vw]">
          <Reveal>Cùng tạo</Reveal>
          <Reveal delay={0.1}><span className="text-gradient">điều gì đó</span></Reveal>
          <Reveal delay={0.2}>thật ngầu.</Reveal>
        </h2>

        <div className="mt-16 flex flex-col gap-8 md:flex-row md:items-center">
          <Magnetic strength={0.4}>
            <a
              href={`mailto:${profile.email}`}
              className="flex h-44 w-44 items-center justify-center rounded-full bg-gradient-to-br from-grad-a to-grad-b text-lg font-medium text-on-accent shadow-[0_0_80px_-10px_var(--color-accent)] transition-transform hover:scale-105"
            >
              Gửi email ✉
            </a>
          </Magnetic>
          <div className="space-y-4">
            <button onClick={copy} className="group flex items-center gap-3 text-xl md:text-3xl">
              <span className="border-b border-fg/20 pb-1 transition group-hover:border-fg">{profile.email}</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={copied ? 'ok' : 'copy'}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="font-mono text-sm text-fg/50"
                >
                  {copied ? '✓ đã copy' : 'copy'}
                </motion.span>
              </AnimatePresence>
            </button>
            <div className="flex gap-6">
              {profile.socials.map((s) => (
                <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="group relative text-fg/70 hover:text-fg">
                  {s.label} ↗
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-fg transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <footer className="mt-32 flex flex-col justify-between gap-4 border-t border-fg/10 pt-8 font-mono text-sm text-fg/40 md:flex-row">
          <span>© {new Date().getFullYear()} {profile.name}. Made with ♥ & motion.</span>
          <span>Giờ địa phương: {time} (GMT+7)</span>
          <button onClick={() => scrollToId('top')} className="text-left hover:text-fg">Lên đầu trang ↑</button>
        </footer>
      </div>
    </section>
  )
}
