import React, { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Purpose', href: '#purpose' },
  { label: 'Ethics', href: '#ethics' },
  { label: 'Decisions', href: '#decisions' },
  { label: 'Stakeholders', href: '#stakeholders' },
  { label: 'References', href: '#references' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)

      // Track which section is currently in view
      const ids = navLinks.map(l => l.href.slice(1))
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 120) current = id
        }
      }
      setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 99,
      background: scrolled ? 'rgba(250,249,246,0.92)' : 'var(--paper)',
      backdropFilter: scrolled ? 'blur(8px)' : 'none',
      borderBottom: `1px solid ${scrolled ? 'var(--rule)' : 'transparent'}`,
      transition: 'all 0.3s ease',
      padding: '14px 0',
    }}>
      <div style={{
        maxWidth: 960, margin: '0 auto', padding: '0 32px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <a href="#" style={{
          fontFamily: 'var(--serif)', fontSize: 15,
          letterSpacing: '0.04em', color: 'var(--ink2)',
          textDecoration: 'none',
        }}>
          Tom &amp; Co. Accounting
        </a>

        {/* Desktop links */}
        <ul className="hide-mobile" style={{
          display: 'flex', gap: 28, listStyle: 'none',
        }}>
          {navLinks.map(l => {
            const isActive = active === l.href.slice(1)
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  style={{
                    fontSize: 13,
                    color: isActive ? 'var(--accent)' : 'var(--ink3)',
                    textDecoration: 'none',
                    letterSpacing: '0.04em',
                    transition: 'color 0.2s',
                    fontWeight: isActive ? 500 : 400,
                    position: 'relative',
                    paddingBottom: 4,
                    borderBottom: isActive ? '2px solid var(--accent)' : '2px solid transparent',
                  }}
                  onMouseEnter={e => { if (!isActive) e.target.style.color = 'var(--accent)' }}
                  onMouseLeave={e => { if (!isActive) e.target.style.color = 'var(--ink3)' }}
                >
                  {l.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="show-mobile"
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu"
          style={{
            background: 'none', border: 'none',
            cursor: 'pointer', padding: 4,
          }}
        >
          <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
            <path
              d={menuOpen
                ? 'M2 2l16 10M2 12l16-10'
                : 'M0 1h20M0 7h20M0 13h20'
              }
              stroke="var(--ink2)" strokeWidth="1.5" strokeLinecap="round"
              style={{ transition: 'd 0.3s' }}
            />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div style={{
          background: 'var(--paper)', borderTop: '1px solid var(--rule)',
          padding: '16px 32px', display: 'flex', flexDirection: 'column', gap: 12,
        }}>
          {navLinks.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize: 14, color: active === l.href.slice(1) ? 'var(--accent)' : 'var(--ink2)',
                textDecoration: 'none',
                letterSpacing: '0.03em',
                fontWeight: active === l.href.slice(1) ? 500 : 400,
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
