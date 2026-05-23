import React from 'react'

export default function SectionWrapper({ id, tag, title, children }) {
  return (
    <section
      id={id}
      className="reveal"
      style={{
        padding: '52px 0',
        borderBottom: '1px solid var(--rule)',
      }}
    >
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        marginBottom: 14,
      }}>
        <div style={{
          width: 20, height: 2,
          background: 'var(--accent2)',
          borderRadius: 1,
          flexShrink: 0,
        }} />
        <div style={{
          fontSize: 11, letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--accent2)', fontWeight: 500,
        }}>
          {tag}
        </div>
      </div>
      <h2 style={{
        fontFamily: 'var(--serif)',
        fontSize: 'clamp(22px, 3vw, 32px)',
        fontWeight: 400, lineHeight: 1.25,
        color: 'var(--ink)',
        marginBottom: 24, maxWidth: 580,
      }}>
        {title}
      </h2>
      {children}
    </section>
  )
}
