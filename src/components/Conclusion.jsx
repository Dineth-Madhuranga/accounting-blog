import React from 'react'

const takeaways = [
  { num: '01', text: 'Accounting is a strategic tool, not just a compliance obligation.' },
  { num: '02', text: 'Ethics and regulation build the trust that markets depend on.' },
  { num: '03', text: 'Good accounting turns raw data into clear, actionable direction.' },
  { num: '04', text: 'The audience for accounting goes far beyond shareholders alone.' },
]

export default function Conclusion() {
  return (
    <div className="reveal" style={{
      background: 'var(--ink)', color: 'var(--paper)',
      borderRadius: 8, padding: '52px 40px',
      margin: '48px 0 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Subtle decorative accent */}
      <div style={{
        position: 'absolute', top: 0, left: 0,
        width: '100%', height: 3,
        background: 'linear-gradient(90deg, var(--accent), var(--accent2), var(--blue))',
      }} />

      <h2 style={{
        fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 400,
        color: 'var(--paper)', marginBottom: 24,
      }}>
        Accounting as a Strategic Asset
      </h2>

      <p style={{ color: 'rgba(250,249,246,0.75)', lineHeight: 1.8, maxWidth: 620, marginBottom: 14 }}>
        The temptation, when thinking about accounting, is to frame it as a back-office function —
        the necessary administration that keeps a business legal and its tax affairs tidy. This blog
        has tried to push back on that framing.
      </p>

      <p style={{ color: 'rgba(250,249,246,0.75)', lineHeight: 1.8, maxWidth: 620, marginBottom: 14 }}>
        In complex organisations, accounting is the mechanism through which strategy is tested
        against reality, ethics are embedded into reporting culture, and the needs of diverse
        stakeholders are acknowledged and met. It is the language in which a business speaks
        honestly about itself — or, when things go wrong, the language in which it conceals the truth.
      </p>

      <p style={{ color: 'rgba(250,249,246,0.75)', lineHeight: 1.8, maxWidth: 620, marginBottom: 32 }}>
        For any organisation serious about sustainable, trustworthy performance, the accounting
        function deserves a seat at the strategic table. Not because accountants always have the
        right answer, but because the questions they ask — about costs, value, risk, and
        responsibility — are the right questions to be asking.
      </p>

      {/* Key takeaways */}
      <div style={{
        borderTop: '1px solid rgba(250,249,246,0.12)',
        paddingTop: 28, marginBottom: 28,
      }}>
        <div style={{
          fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase',
          color: 'var(--accent)', fontWeight: 500, marginBottom: 18,
        }}>
          Key Takeaways
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
        }}>
          {takeaways.map(t => (
            <div key={t.num} style={{
              display: 'flex', gap: 12, alignItems: 'flex-start',
            }}>
              <span style={{
                fontFamily: 'var(--serif)', fontSize: 20,
                color: 'var(--accent)', lineHeight: 1.2,
                flexShrink: 0,
              }}>{t.num}</span>
              <span style={{
                fontSize: 14, color: 'rgba(250,249,246,0.7)',
                lineHeight: 1.5,
              }}>{t.text}</span>
            </div>
          ))}
        </div>
      </div>

      <p style={{
        color: 'rgba(250,249,246,0.6)', lineHeight: 1.8, maxWidth: 620,
        fontStyle: 'italic', fontSize: 15,
        paddingTop: 20,
        borderTop: '1px solid rgba(250,249,246,0.08)',
      }}>
        If you would like to explore how these principles can be applied to your business, we would
        be glad to have that conversation.
      </p>
    </div>
  )
}
