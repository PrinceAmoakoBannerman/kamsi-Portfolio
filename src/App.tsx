import { MotionConfig } from 'framer-motion'
import { useCallback, useState } from 'react'
import { About } from './components/About'
import { Approach } from './components/Approach'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Enquiry } from './components/Enquiry'
import { Hero } from './components/Hero'
import { Interests } from './components/Interests'
import { Loader, SEEN_KEY } from './components/Loader'
import { Navbar } from './components/Navbar'
import { Packages } from './components/Packages'
import { Stats } from './components/Stats'
import { Terms } from './components/Terms'
import { WhyItWorks } from './components/WhyItWorks'

function seenIntro() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}

export default function App() {
  const [showIntro] = useState(() => !seenIntro())
  const [ready, setReady] = useState(!showIntro)
  const reveal = useCallback(() => setReady(true), [])

  return (
    <MotionConfig reducedMotion="user">
      {showIntro && <Loader onReveal={reveal} />}
      <Navbar />
      <main id="main">
        <Hero ready={ready} />
        <Stats />
        <About />
        <Interests />
        <Approach />
        <WhyItWorks />
        <Packages />
        <Terms />
        <Enquiry />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
