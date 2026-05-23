import React from 'react'
import SectionWrapper from './SectionWrapper'
import PullQuote from './PullQuote'

const nodes = [
  { emoji: '📈', title: 'Investors & Shareholders', desc: 'Profitability, returns, risk exposure, dividend capacity', color: '#b5541e' },
  { emoji: '🏦', title: 'Lenders & Creditors',     desc: 'Solvency, liquidity ratios, covenant compliance, cash flow', color: '#2c5f4a' },
  { emoji: '🏛️', title: 'Regulators & Government', desc: 'Tax compliance, statutory reporting, sector-specific disclosures', color: '#2d5a8e' },
  { emoji: '👥', title: 'Employees & Society',     desc: 'Job security, pay equity, environmental and social impact', color: '#6b6b63' },
]

export default function SectionStakeholders() {
  return (
    <SectionWrapper id="stakeholders" tag="04 — Stakeholders & Society" title="Who Is Accounting Really For?">

      <p className="drop-cap" style={{ color: 'var(--ink2)', marginBottom: 16, maxWidth: 680 }}>
        The standard answer is shareholders. And for publicly listed companies, the shareholder
        primacy model has indeed dominated accounting thought for decades — rooted in agency theory
        and the idea that management acts as the agent of owners, with financial reporting as the
        accountability mechanism (Jensen and Meckling, 1976).
      </p>

      <p style={{ color: 'var(--ink2)', marginBottom: 16, maxWidth: 680 }}>
        But this view is increasingly challenged. Freeman's (1984) stakeholder theory argues that
        businesses have responsibilities not only to shareholders but to all groups who affect or
        are affected by the organisation's activities. Under this lens, accounting becomes a much
        broader communication exercise — one that addresses employees, suppliers, lenders,
        regulators, communities, and future generations as well as investors.
      </p>

      {/* Stakeholder diagram */}
      <div style={{ margin: '36px 0', textAlign: 'center' }}>
        <div style={{
          display: 'inline-block',
          background: 'var(--ink)', color: 'var(--paper)',
          fontFamily: 'var(--serif)', fontSize: 16,
          padding: '16px 36px', borderRadius: 4,
          marginBottom: 8,
        }}>
          Accounting Information
        </div>

        {/* Connecting lines visual */}
        <div style={{
          display: 'flex', justifyContent: 'center', gap: 0,
          margin: '0 0 8px',
        }}>
          <div style={{ width: 1, height: 20, background: 'var(--rule)' }} />
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 12,
        }}>
          {nodes.map(n => (
            <div key={n.title} className="hover-lift" style={{
              border: '1px solid var(--rule)',
              borderRadius: 6, padding: '20px 14px',
              textAlign: 'center',
              borderTop: `3px solid ${n.color}`,
              cursor: 'default',
            }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{n.emoji}</div>
              <h5 style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)', marginBottom: 6 }}>
                {n.title}
              </h5>
              <p style={{ fontSize: 12, color: 'var(--ink3)', lineHeight: 1.55 }}>{n.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stakeholders Image */}
      <div style={{ margin: '48px 0' }}>
        <img 
          src="/stakeholders.png" 
          alt="Diverse professionals in a modern boardroom discussing strategy"
          style={{
            width: '100%',
            height: 'auto',
            maxHeight: 440,
            objectFit: 'cover',
            borderRadius: 8,
            boxShadow: '0 8px 32px rgba(0,0,0,0.08)'
          }}
        />
      </div>

      <p style={{ color: 'var(--ink2)', marginBottom: 16, maxWidth: 680 }}>
        The practical implications of this shift are visible in the growing adoption of Integrated
        Reporting (&lt;IR&gt;), a framework developed by the International Integrated Reporting
        Council that asks organisations to report not just on financial capital but on manufactured,
        intellectual, human, social, and natural capital too (IIRC, 2021). In this model, accounting
        moves from a backward-looking compliance exercise to a forward-looking account of value
        creation.
      </p>

      <p style={{ color: 'var(--ink2)', marginBottom: 16, maxWidth: 680 }}>
        For smaller businesses — including accounting practices like this one that serve a range of
        clients — the stakeholder lens offers a practical reframe. The question is not just "have we
        produced the accounts on time?" but "are the people who rely on these accounts getting what
        they actually need?"
      </p>

      <p style={{ color: 'var(--ink2)', maxWidth: 680 }}>
        A client preparing for a bank loan needs different insight from a client managing a period
        of rapid growth. A family-owned business thinking about succession needs different reporting
        from one preparing for a trade sale. Accounting, done well, is always contextual — shaped
        by who needs to know what, and why.
      </p>

      <PullQuote
        text='"The role of the accountant is not just to report the past but to illuminate the path forward — for the business, its people, and the communities it touches."'
        cite="CIMA, 2019, Tomorrow's Finance Function"
      />

    </SectionWrapper>
  )
}
