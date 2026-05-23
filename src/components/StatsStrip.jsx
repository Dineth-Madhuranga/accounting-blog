import React, { useState, useEffect, useRef } from 'react'

const stats = [
  {
    target: 3,
    suffix: '',
    label: 'Core Functions',
    color: '#b5541e',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="6" y="8" width="36" height="32" rx="3" stroke="#b5541e" strokeWidth="1.5"/>
        <path d="M14 20h20M14 28h12" stroke="#b5541e" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="36" cy="28" r="5" fill="#faeae0" stroke="#b5541e" strokeWidth="1.5"/>
        <path d="M34 28l1.5 1.5L38 26" stroke="#b5541e" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    target: null,
    display: '∞',
    label: 'Stakeholders Served',
    color: '#2c5f4a',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="16" stroke="#2c5f4a" strokeWidth="1.5"/>
        <path d="M24 14v10l6 4" stroke="#2c5f4a" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    target: 360,
    suffix: '°',
    label: 'Decision Support',
    color: '#2d5a8e',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path d="M10 36L20 24l8 8 10-16" stroke="#2d5a8e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="38" cy="16" r="3" fill="#e0eaf5" stroke="#2d5a8e" strokeWidth="1.5"/>
      </svg>
    ),
  },
]

function AnimatedNum({ target, suffix, display }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    if (target === null) return

    const el = ref.current
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const duration = 1000
          const start = performance.now()
          const step = now => {
            const progress = Math.min((now - start) / duration, 1)
            // ease-out quad
            const eased = 1 - (1 - progress) * (1 - progress)
            setVal(Math.round(eased * target))
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
          obs.unobserve(el)
        }
      },
      { threshold: 0.4 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [target])

  if (target === null) return <span>{display}</span>
  return <span ref={ref}>{val}{suffix}</span>
}

export default function StatsStrip() {
  return (
    <div className="reveal" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: 16, margin: '48px 0',
    }}>
      {stats.map(s => (
        <div key={s.label} className="hover-lift" style={{
          background: 'var(--cream)',
          border: '1px solid var(--rule)',
          borderRadius: 6,
          padding: '28px 20px 22px',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: 12,
          textAlign: 'center',
          cursor: 'default',
        }}>
          {s.icon}
          <div style={{
            fontFamily: 'var(--serif)',
            fontSize: 28,
            color: 'var(--ink)',
            lineHeight: 1,
          }}>
            <AnimatedNum target={s.target} suffix={s.suffix} display={s.display} />
          </div>
          <div style={{
            fontSize: 12, letterSpacing: '0.06em',
            textTransform: 'uppercase', color: 'var(--ink3)', fontWeight: 500,
          }}>
            {s.label}
          </div>
        </div>
      ))}
    </div>
  )
}
