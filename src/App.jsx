import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { Background, Cursor, Preloader, ScrollProgress, useSmoothScroll } from './components/effects'
import { Nav, Hero, TechMarquee, About, Projects, Skills, Contact } from './components/sections'
import { LangProvider } from './i18n'

export default function App() {
  const [loading, setLoading] = useState(true)
  const done = useCallback(() => setLoading(false), [])
  useSmoothScroll()

  useEffect(() => {
    document.documentElement.style.overflow = loading ? 'hidden' : ''
    if (loading) {
      window.scrollTo(0, 0)
      window.__lenis?.stop()
    } else {
      window.__lenis?.start()
    }
  }, [loading])

  return (
    <LangProvider>
      <MotionConfig reducedMotion="user">
        <AnimatePresence>{loading && <Preloader key="pre" onDone={done} />}</AnimatePresence>
        <Background />
        <Cursor />
        <ScrollProgress />
        <Nav />
        <main>
          <Hero ready={!loading} />
          <TechMarquee />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </main>
      </MotionConfig>
    </LangProvider>
  )
}
