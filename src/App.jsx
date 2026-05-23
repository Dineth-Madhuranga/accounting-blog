import React, { useEffect } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import StatsStrip from './components/StatsStrip'
import SectionPurpose from './components/SectionPurpose'
import SectionEthics from './components/SectionEthics'
import SectionDecisions from './components/SectionDecisions'
import SectionStakeholders from './components/SectionStakeholders'
import Conclusion from './components/Conclusion'
import References from './components/References'
import Footer from './components/Footer'

export default function App() {

  useEffect(() => {
    /* ── Reading progress bar ── */
    const progressBar = document.getElementById('reading-progress')
    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      if (progressBar) progressBar.style.width = pct + '%'
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    /* ── Scroll-reveal observer ── */
    const reveals = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    reveals.forEach(el => observer.observe(el))

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div id="reading-progress" />
      <Nav />
      <Hero />

      <main style={{ maxWidth: 960, margin: '0 auto', padding: '0 32px 80px' }}>
        <StatsStrip />
        <SectionPurpose />
        <SectionEthics />
        <SectionDecisions />
        <SectionStakeholders />
        <Conclusion />
        <References />
      </main>

      <Footer />
    </>
  )
}
