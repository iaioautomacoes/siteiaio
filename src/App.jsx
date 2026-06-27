import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import Solutions from './components/Solutions.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Plans from './components/Plans.jsx'
import Testimonials from './components/Testimonials.jsx'
import CTA from './components/CTA.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [billing, setBilling] = useState('mensal')

  return (
    <div style={{ width: '100%', overflowX: 'hidden' }}>
      <Header />
      <Hero animateChat />
      <Stats />
      <Solutions />
      <HowItWorks />
      <Plans billing={billing} setBilling={setBilling} />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  )
}
