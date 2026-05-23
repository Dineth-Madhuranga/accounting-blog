import React from 'react'
import SectionWrapper from './SectionWrapper'
import PullQuote from './PullQuote'

const ethicsCards = [
  {
    color: '#b5541e',
    bg: '#faeae0',
    title: 'Constraint',
    emoji: '🔒',
    body: `Compliance absorbs management time and financial resources. In smaller businesses, the
    regulatory burden can feel disproportionate — particularly when rules designed for large listed
    companies are applied uniformly.`,
  },
  {
    color: '#2c5f4a',
    bg: '#e2f0e8',
    title: 'Enabler',
    emoji: '🤝',
    body: `Strong ethical frameworks and clear regulation build trust. Investors and lenders are
    more willing to commit capital to organisations they believe report honestly. Regulation, in
    this sense, reduces the cost of capital.`,
  },
  {
    color: '#2d5a8e',
    bg: '#e0eaf5',
    title: 'Navigator',
    emoji: '🧭',
    body: `The ICAEW's Code of Ethics — built around integrity, objectivity, confidentiality,
    professional competence and professional behaviour — gives accountants a principled basis for
    navigating grey areas.`,
  },
]

export default function SectionEthics() {
  return (
    <SectionWrapper id="ethics" tag="02 — Ethics, Regulation & Compliance" title="Are Rules a Cage or a Compass?">

      <p className="drop-cap" style={{ color: 'var(--ink2)', marginBottom: 16, maxWidth: 680 }}>
        There is a tension that runs through every conversation about accounting regulation. On one
        side, businesses — particularly fast-moving ones — often experience compliance as a burden.
        Reporting requirements take time. Audits are costly. Regulatory change demands staff training,
        system upgrades, and sometimes expensive restructuring of how information is recorded.
      </p>

      <p style={{ color: 'var(--ink2)', marginBottom: 16, maxWidth: 680 }}>
        On the other side, history makes a compelling case for robust oversight. The collapses of
        Enron in 2001 and Carillion in 2018 both revealed what happens when financial reporting
        becomes detached from reality. In both cases, creative accounting obscured the true state of
        the business from investors, creditors, and employees — with catastrophic consequences
        (Coffee, 2019; House of Commons, 2018).
      </p>

      {/* Ethics Image */}
      <div style={{ marginTop: 32, marginBottom: 32 }}>
        <img 
          src="/ethics.png" 
          alt="Abstract architectural balance representing ethics and structure"
          style={{
            width: '100%',
            height: 'auto',
            maxHeight: 400,
            objectFit: 'cover',
            borderRadius: 8,
            border: '1px solid var(--rule)'
          }}
        />
      </div>

      {/* Ethics cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 16, marginTop: 28, marginBottom: 28,
      }}>
        {ethicsCards.map(c => (
          <div key={c.title} className="hover-lift" style={{
            border: '1px solid var(--rule)',
            borderRadius: 6, padding: '24px 20px',
            borderTop: `3px solid ${c.color}`,
            cursor: 'default',
          }}>
            <div style={{ fontSize: 24, marginBottom: 12 }}>{c.emoji}</div>
            <h4 style={{
              fontSize: 14, fontWeight: 500,
              color: 'var(--ink)', marginBottom: 8,
              letterSpacing: '0.02em',
            }}>{c.title}</h4>
            <p style={{ fontSize: 14, color: 'var(--ink3)', lineHeight: 1.7 }}>{c.body}</p>
          </div>
        ))}
      </div>

      <p style={{ color: 'var(--ink2)', marginBottom: 16, maxWidth: 680 }}>
        The International Financial Reporting Standards (IFRS) and UK Generally Accepted Accounting
        Practice (UK GAAP) exist precisely to create a common financial language — one that allows a
        business in Birmingham to be assessed by an investor in Boston using consistent principles.
        Without that consistency, capital markets would function far less efficiently.
      </p>

      <p style={{ color: 'var(--ink2)', marginBottom: 16, maxWidth: 680 }}>
        What matters, then, is not whether regulation exists but whether it is well-designed and
        proportionately applied. The Financial Reporting Council (FRC) in the UK has continued to
        reform audit and reporting standards following high-profile corporate failures, signalling
        that the relationship between accounting and regulation is an evolving one rather than a
        fixed constraint (FRC, 2022).
      </p>

      <PullQuote
        text='"The purpose of financial reporting is not merely to satisfy regulators — it is to tell the truth about a business in a way that others can rely on."'
        cite="Adapted from the IASB Conceptual Framework, 2018"
      />

      <p style={{ color: 'var(--ink2)', maxWidth: 680 }}>
        For organisations themselves, the ethical dimension extends beyond compliance. A business can
        meet every regulatory requirement and still engage in practices that damage trust — aggressive
        tax planning that is technically legal but reputationally damaging, or earnings management
        that skews incentives without crossing a legal line. This is why professional ethics training
        and a strong internal culture around financial integrity matter as much as external
        regulation (Messier et al., 2016).
      </p>

    </SectionWrapper>
  )
}
