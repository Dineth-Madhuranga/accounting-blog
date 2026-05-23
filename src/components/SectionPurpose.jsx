import React from 'react'
import SectionWrapper from './SectionWrapper'
import PullQuote from './PullQuote'

const twoColCards = [
  {
    title: 'Financial Accounting',
    body: `Concerned with preparing statutory accounts — the balance sheet, income statement, and cash flow statement. These are the external-facing documents that tell investors, lenders, and regulators how the organisation has performed and where it stands financially.`,
    foot: 'Key output: Annual reports, tax returns, statutory disclosures',
    icon: '📊',
  },
  {
    title: 'Management Accounting',
    body: `Focused on producing timely, relevant information for internal decision-makers. Budgets, variance analysis, cost reports, and forecasting models all fall here. Unlike financial accounting, there is no single prescribed format — the goal is usefulness.`,
    foot: 'Key output: Management accounts, KPI dashboards, project appraisals',
    icon: '📋',
  },
]

export default function SectionPurpose() {
  return (
    <SectionWrapper id="purpose" tag="01 — Purpose & Scope" title="What Does Accounting Actually Do for a Business?">

      <p className="drop-cap" style={{ color: 'var(--ink2)', marginBottom: 16, maxWidth: 680 }}>
        Ask most people what accounting is and they will say — somewhat wearily — "the numbers." But
        that answer undersells what accounting genuinely does inside a complex organisation. At its
        heart, accounting is the systematic process of recording, classifying, and communicating
        financial information so that those who need to make decisions can do so with clarity rather
        than guesswork.
      </p>

      <p style={{ color: 'var(--ink2)', marginBottom: 16, maxWidth: 680 }}>
        Drury (2018) draws an important distinction here: financial accounting looks outward,
        producing reports for shareholders, regulators and creditors, while management accounting
        looks inward, helping managers plan costs, budgets and performance targets. Both serve
        different audiences, but together they give an organisation its full financial picture.
      </p>

      <p style={{ color: 'var(--ink2)', marginBottom: 16, maxWidth: 680 }}>
        In complex operating environments — think multinationals managing supply chains across five
        continents, or a mid-sized manufacturer dealing with volatile raw material costs — this dual
        function becomes even more critical. A business operating in multiple jurisdictions must comply
        with varying reporting standards (IFRS versus local GAAP, for instance), manage currency
        exposure, and still produce internal data that actually helps someone on the ground make a
        call on Monday morning.
      </p>

      {/* Two-column cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: 24, marginTop: 32,
      }}>
        {twoColCards.map(c => (
          <div key={c.title} className="hover-lift" style={{
            background: 'var(--cream)',
            border: '1px solid var(--rule)',
            borderRadius: 6, padding: '28px 24px',
            cursor: 'default',
          }}>
            <div style={{ fontSize: 28, marginBottom: 14 }}>{c.icon}</div>
            <h3 style={{
              fontFamily: 'var(--serif)', fontSize: 20, fontWeight: 400,
              color: 'var(--ink)', marginBottom: 12,
            }}>{c.title}</h3>
            <p style={{ fontSize: 15, color: 'var(--ink2)', lineHeight: 1.75, marginBottom: 14 }}>
              {c.body}
            </p>
            <p style={{
              fontSize: 13, color: 'var(--ink3)', fontStyle: 'italic',
              paddingTop: 12,
              borderTop: '1px solid var(--rule)',
            }}>{c.foot}</p>
          </div>
        ))}
      </div>

      <PullQuote
        text='"Accounting is the art of recording, classifying, and summarising financial transactions and events in a significant manner and in terms of money."'
        cite="American Institute of Certified Public Accountants (AICPA)"
      />

      <p style={{ color: 'var(--ink2)', maxWidth: 680 }}>
        It is worth noting that accounting's scope has expanded considerably. Sustainability
        reporting, integrated reporting, and ESG (Environmental, Social and Governance) disclosures
        have all pushed accounting into territory that would have felt foreign to practitioners a
        generation ago. The accountant of today is not simply crunching historical figures — they
        are helping an organisation understand its full impact on the world (IFRS Foundation, 2021).
      </p>

    </SectionWrapper>
  )
}
