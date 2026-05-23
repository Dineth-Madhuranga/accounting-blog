import React from 'react'

export default function PullQuote({ text, cite }) {
  return (
    <blockquote style={{
      margin: '40px 0',
      padding: '32px 36px 28px',
      borderLeft: '3px solid var(--accent)',
      background: 'var(--cream)',
      borderRadius: '0 6px 6px 0',
      position: 'relative',
    }}>
      {/* Decorative big quote mark */}
      <span style={{
        position: 'absolute',
        top: 14, left: 16,
        fontFamily: 'var(--serif)',
        fontSize: 64,
        lineHeight: 1,
        color: 'var(--accent)',
        opacity: 0.12,
        pointerEvents: 'none',
        userSelect: 'none',
      }}>"</span>

      <p style={{
        fontFamily: 'var(--serif)',
        fontSize: 20, fontStyle: 'italic',
        color: 'var(--ink)', lineHeight: 1.55,
        marginBottom: cite ? 10 : 0,
        position: 'relative',
      }}>
        {text}
      </p>
      {cite && (
        <cite style={{
          fontSize: 13, color: 'var(--ink3)',
          fontStyle: 'normal', letterSpacing: '0.04em',
          display: 'block',
        }}>
          — {cite}
        </cite>
      )}
    </blockquote>
  )
}
