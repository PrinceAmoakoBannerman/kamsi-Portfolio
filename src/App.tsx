import { MotionConfig } from 'framer-motion'
import { About } from './components/About'
import { Approach } from './components/Approach'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Interests } from './components/Interests'
import { Navbar } from './components/Navbar'
import { Packages } from './components/Packages'
import { Stats } from './components/Stats'
import { Terms } from './components/Terms'
import { WhyItWorks } from './components/WhyItWorks'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Interests />
        <Approach />
        <WhyItWorks />
        <Packages />
        <Terms />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
