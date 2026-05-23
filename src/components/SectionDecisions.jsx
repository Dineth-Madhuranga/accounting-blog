import React, { useState } from 'react'
import SectionWrapper from './SectionWrapper'

const tools = [
  {
    name: 'Budgeting & Forecasting',
    what: 'Sets financial targets and projects future performance based on assumptions',
    when: 'Annual planning, resource allocation, investor communication',
    type: 'Planning', typeBg: '#e2f0e8', typeColor: '#2c5f4a',
  },
  {
    name: 'Variance Analysis',
    what: 'Compares actual results to budget; isolates causes of over- or under-performance',
    when: 'Monthly management review, operational control',
    type: 'Control', typeBg: '#faeae0', typeColor: '#b5541e',
  },
  {
    name: 'NPV / IRR',
    what: 'Discounts future cash flows to assess whether an investment creates value',
    when: 'Capital investment, M&A appraisal, project go/no-go decisions',
    type: 'Appraisal', typeBg: '#e0eaf5', typeColor: '#2d5a8e',
  },
  {
    name: 'Break-even Analysis',
    what: 'Identifies the sales volume at which total revenue equals total costs',
    when: 'Pricing strategy, new product launches, risk assessment',
    type: 'Planning', typeBg: '#e2f0e8', typeColor: '#2c5f4a',
  },
  {
    name: 'Activity-Based Costing',
    what: 'Allocates overhead costs to products based on actual resource consumption',
    when: 'Product profitability analysis, pricing, cost reduction',
    type: 'Control', typeBg: '#faeae0', typeColor: '#b5541e',
  },
]

function ToolRow({ t, i }) {
  const [hovered, setHovered] = useState(false)

  return (
    <tr
      style={{
        background: hovered ? 'var(--cream)' : (i % 2 === 0 ? 'transparent' : 'rgba(0,0,0,0.015)'),
        transition: 'background 0.2s',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <td style={{
        padding: '14px 16px', borderBottom: '1px solid var(--rule)',
        color: 'var(--ink)', fontWeight: 500, verticalAlign: 'top',
        whiteSpace: 'nowrap',
      }}>{t.name}</td>
      <td style={{
        padding: '14px 16px', borderBottom: '1px solid var(--rule)',
        color: 'var(--ink2)', verticalAlign: 'top', lineHeight: 1.6,
      }}>{t.what}</td>
      <td style={{
        padding: '14px 16px', borderBottom: '1px solid var(--rule)',
        color: 'var(--ink2)', verticalAlign: 'top', lineHeight: 1.6,
      }}>{t.when}</td>
      <td style={{
        padding: '14px 16px', borderBottom: '1px solid var(--rule)',
        verticalAlign: 'top',
      }}>
        <span style={{
          display: 'inline-block', fontSize: 11, padding: '3px 10px',
          borderRadius: 20, fontWeight: 500, letterSpacing: '0.04em',
          background: t.typeBg, color: t.typeColor,
          whiteSpace: 'nowrap',
        }}>
          {t.type}
        </span>
      </td>
    </tr>
  )
}

export default function SectionDecisions() {
  return (
    <SectionWrapper id="decisions" tag="03 — Accounting & Decision Making" title="The Function That Turns Data Into Direction">

      <p className="drop-cap" style={{ color: 'var(--ink2)', marginBottom: 16, maxWidth: 680 }}>
        If there is one place where accounting earns its keep most visibly, it is in supporting
        decisions. Whether a business is deciding whether to launch a new product line, close a
        factory, acquire a competitor, or simply set next year's budget, accounting information
        sits at the centre of the conversation.
      </p>

      <p style={{ color: 'var(--ink2)', marginBottom: 16, maxWidth: 680 }}>
        CIMA (2019) identifies several key management accounting techniques that translate raw
        financial data into decision-useful insights. Among the most widely used are
        cost-volume-profit analysis (which tells managers at what level of output a product becomes
        profitable), variance analysis (which compares actual results to budgeted figures and
        prompts investigation when they diverge), and investment appraisal techniques such as Net
        Present Value (NPV) and Internal Rate of Return (IRR), which bring rigour to capital
        allocation decisions.
      </p>

      {/* Responsive table wrapper */}
      <div style={{ overflowX: 'auto', marginTop: 24, borderRadius: 6, border: '1px solid var(--rule)' }}>
        <table style={{
          width: '100%', borderCollapse: 'collapse',
          fontSize: 14, minWidth: 560,
        }}>
          <thead>
            <tr style={{ background: 'var(--cream)' }}>
              {['Tool', 'What it does', 'Best used for', 'Type'].map(h => (
                <th key={h} style={{
                  textAlign: 'left', padding: '12px 16px',
                  borderBottom: '2px solid var(--ink)',
                  fontWeight: 500, letterSpacing: '0.04em',
                  fontSize: 12, textTransform: 'uppercase',
                  color: 'var(--ink2)',
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tools.map((t, i) => (
              <ToolRow key={t.name} t={t} i={i} />
            ))}
          </tbody>
        </table>
      </div>

      <p style={{ color: 'var(--ink2)', marginTop: 28, marginBottom: 16, maxWidth: 680 }}>
        However, accounting information is not infallible as a decision-making input. Kaplan and
        Atkinson (2015) caution that traditional cost accounting systems, designed for manufacturing
        environments, can distort product profitability in service-led or knowledge-intensive
        businesses. A law firm that allocates overhead equally across cases, regardless of
        complexity, will systematically under-price its most demanding work.
      </p>

      <p style={{ color: 'var(--ink2)', maxWidth: 680 }}>
        This is why the modern accounting function does not simply produce reports — it interprets
        them. A skilled management accountant adds value not by running the spreadsheet but by
        asking the right questions of the numbers: why is margin shrinking in one segment while
        growing in another? What does the working capital trend imply about cash flow next quarter?
        These are not mechanical questions, and they do not have mechanical answers.
      </p>

    </SectionWrapper>
  )
}
