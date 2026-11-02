import { useState, useEffect, useCallback } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Courses from './components/Courses'
import WhyUs from './components/WhyUs'
import Tools from './components/Tools'
import Contact from './components/Contact'
import Footer from './components/Footer'
import IntroAnimation from './components/IntroAnimation'
import BlogList from './components/BlogList'
import BlogPost from './components/BlogPost'
import TransformerBlockPost from './components/TransformerBlockPost'
import { registerWebMCPTools } from './webmcp'

function HomePage({
  theme,
  toggleTheme,
  introComplete,
  handleIntroDone,
}: {
  theme: 'dark' | 'light'
  toggleTheme: () => void
  introComplete: boolean
  handleIntroDone: () => void
}) {
  const location = useLocation()

  // Scroll to section when navigating from blog pages
  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null
    if (state?.scrollTo) {
      const id = state.scrollTo
      // Small delay to let the DOM render after route change
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      })
      // Clear the state to prevent re-scrolling
      window.history.replaceState({}, document.title)
    }
  }, [location.state])

  return (
    <>
      {!introComplete && <IntroAnimation onDone={handleIntroDone} />}
      <Nav
        theme={theme}
        toggleTheme={toggleTheme}
        introComplete={introComplete}
      />
      <Hero introComplete={introComplete} />
      <Courses />
      <WhyUs />
      <Tools />
      <Contact />
      <Footer />
    </>
  )
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('jns-theme') as 'dark' | 'light') || 'dark'
  })
  const [introComplete, setIntroComplete] = useState(false)
  const handleIntroDone = useCallback(() => setIntroComplete(true), [])

  useEffect(() => registerWebMCPTools(), [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('jns-theme', theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme(t => t === 'dark' ? 'light' : 'dark')
  }, [])

  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
            theme={theme}
            toggleTheme={toggleTheme}
            introComplete={introComplete}
            handleIntroDone={handleIntroDone}
          />
        }
      />
      <Route
        path="/blog"
        element={
          <BlogList
            theme={theme}
            toggleTheme={toggleTheme}
            introComplete={introComplete}
          />
        }
      />
      <Route
        path="/blog/transformer-block"
        element={<TransformerBlockPost />}
      />
      <Route
        path="/blog/:slug"
        element={
          <BlogPost
            theme={theme}
            toggleTheme={toggleTheme}
            introComplete={introComplete}
          />
        }
      />
    </Routes>
  )
}
