import React from 'react'

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer style={{
      borderTop: '1px solid var(--rule)',
      padding: '32px 32px',
      maxWidth: 960, margin: '0 auto',
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 16,
      }}>
        <div>
          <div style={{
            fontFamily: 'var(--serif)',
            fontSize: 14, color: 'var(--ink2)',
            marginBottom: 4,
          }}>
            Tom &amp; Co. Accounting Services
          </div>
          <span style={{ fontSize: 12, color: 'var(--ink3)' }}>
            © 2026 · All rights reserved
          </span>
        </div>

        <button
          onClick={scrollToTop}
          style={{
            background: 'none',
            border: '1px solid var(--rule)',
            borderRadius: 4,
            padding: '8px 16px',
            fontSize: 12,
            color: 'var(--ink3)',
            cursor: 'pointer',
            transition: 'all 0.2s',
            letterSpacing: '0.04em',
          }}
          onMouseEnter={e => {
            e.target.style.borderColor = 'var(--accent)'
            e.target.style.color = 'var(--accent)'
          }}
          onMouseLeave={e => {
            e.target.style.borderColor = 'var(--rule)'
            e.target.style.color = 'var(--ink3)'
          }}
        >
          ↑ Back to top
        </button>
      </div>
    </footer>
  )
}
