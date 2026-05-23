import React from 'react'

export default function Hero() {
  return (
    <header style={{
      maxWidth: 960, margin: '0 auto', padding: '72px 32px 56px',
      borderBottom: '1px solid var(--rule)',
      position: 'relative',
    }}>

      {/* Decorative accent line */}
      <div className="fade-up" style={{
        width: 40, height: 3,
        background: 'var(--accent)',
        borderRadius: 2,
        marginBottom: 24,
        animationDelay: '0.02s',
      }} />

      <span className="fade-up" style={{
        display: 'inline-block',
        fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase',
        color: 'var(--accent)', fontWeight: 500, marginBottom: 20,
        animationDelay: '0.05s',
      }}>
        Professional Insight · May 2026
      </span>

      <h1 className="fade-up" style={{
        fontFamily: 'var(--serif)',
        fontSize: 'clamp(32px, 5vw, 54px)',
        fontWeight: 400, lineHeight: 1.15,
        color: 'var(--ink)', maxWidth: 640,
        marginBottom: 20,
        animationDelay: '0.12s',
      }}>
        The Role of Accounting in an{' '}
        <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>Organisation</em>
      </h1>

      <p className="fade-up" style={{
        fontSize: 18, lineHeight: 1.65, color: 'var(--ink2)',
        maxWidth: 560, marginTop: 8,
        animationDelay: '0.2s',
      }}>
        Accounting is not just about numbers. It is the language through which a
        business communicates its health, its intentions, and its integrity to
        the world around it.
      </p>

      {/* Author line — feels human, not generic */}
      <div className="fade-up" style={{
        display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 12,
        fontSize: 13, color: 'var(--ink3)', marginTop: 32,
        animationDelay: '0.28s',
      }}>
        {/* Author avatar initial */}
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'var(--accent)',
          color: '#fff', fontWeight: 500,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14, fontFamily: 'var(--serif)',
          flexShrink: 0,
        }}>
          T
        </div>
        <div style={{ lineHeight: 1.4 }}>
          <span style={{ color: 'var(--ink2)', fontWeight: 400 }}>Tom &amp; Co. Accounting Services</span>
          <br />
          <span style={{ fontSize: 12, color: 'var(--ink3)' }}>
            8 min read · Published May 2026
          </span>
        </div>
      </div>

      {/* Hero Image */}
      <div className="fade-up" style={{
        marginTop: 48,
        animationDelay: '0.35s',
      }}>
        <img 
          src="/hero.png" 
          alt="Modern office desk with financial documents"
          style={{
            width: '100%',
            height: 'auto',
            maxHeight: 480,
            objectFit: 'cover',
            borderRadius: 8,
            boxShadow: '0 4px 24px rgba(0,0,0,0.06)'
          }}
        />
      </div>
    </header>
  )
}
