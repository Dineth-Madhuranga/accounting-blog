import React, { useState } from 'react'

const refs = [
  'AICPA (American Institute of Certified Public Accountants) (2021) Principles of accounting. New York: AICPA.',
  'CIMA (Chartered Institute of Management Accountants) (2019) Tomorrow\'s finance function: harnessing technology. London: CIMA.',
  'Coffee, J.C. (2019) Corporate crime and punishment: the crisis of underenforcement. Oakland: Berrett-Koehler.',
  'Drury, C. (2018) Management and cost accounting. 10th edn. Andover: Cengage Learning.',
  'Financial Reporting Council (FRC) (2022) UK Corporate Governance Code. London: FRC.',
  'Freeman, R.E. (1984) Strategic management: a stakeholder approach. Boston: Pitman.',
  'House of Commons (2018) Carillion. Joint report of the Work and Pensions and BEIS Committees. London: HMSO.',
  'IASB (International Accounting Standards Board) (2018) Conceptual framework for financial reporting. London: IFRS Foundation.',
  'IFRS Foundation (2021) IFRS sustainability disclosure standards. London: IFRS Foundation.',
  'IIRC (International Integrated Reporting Council) (2021) The international <IR> framework. London: IIRC.',
  'Jensen, M.C. and Meckling, W.H. (1976) \'Theory of the firm: managerial behaviour, agency costs and ownership structure\', Journal of Financial Economics, 3(4), pp. 305–360.',
  'Kaplan, R.S. and Atkinson, A.A. (2015) Advanced management accounting. 3rd edn. Harlow: Pearson.',
  'Messier, W.F., Glover, S.M. and Prawitt, D.F. (2016) Auditing and assurance services: a systematic approach. 10th edn. New York: McGraw-Hill.',
]

export default function References() {
  const [expanded, setExpanded] = useState(false)
  const visible = expanded ? refs : refs.slice(0, 5)

  return (
    <div id="references" className="reveal" style={{
      marginTop: 40, paddingTop: 32,
      borderTop: '1px solid var(--rule)',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: 20,
      }}>
        <h3 style={{
          fontFamily: 'var(--serif)', fontSize: 20, fontWeight: 400,
          color: 'var(--ink)',
        }}>
          References
        </h3>
        <span style={{
          fontSize: 12, color: 'var(--ink3)',
          background: 'var(--cream)',
          padding: '4px 10px',
          borderRadius: 12,
          fontWeight: 500,
        }}>
          {refs.length} sources
        </span>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {visible.map((r, i) => (
          <li key={i} style={{
            fontSize: 13, color: 'var(--ink3)',
            padding: '10px 0',
            borderBottom: i < visible.length - 1 ? '1px solid var(--rule)' : 'none',
            lineHeight: 1.65,
            display: 'flex', gap: 12,
          }}>
            <span style={{
              fontFamily: 'var(--serif)',
              fontSize: 11, color: 'var(--ink3)',
              opacity: 0.5,
              flexShrink: 0,
              marginTop: 2,
            }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <span>{r}</span>
          </li>
        ))}
      </ul>

      {refs.length > 5 && (
        <button
          onClick={() => setExpanded(v => !v)}
          style={{
            marginTop: 16,
            background: 'none',
            border: '1px solid var(--rule)',
            borderRadius: 4,
            padding: '8px 20px',
            fontSize: 13,
            color: 'var(--ink3)',
            cursor: 'pointer',
            transition: 'all 0.2s',
            letterSpacing: '0.02em',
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
          {expanded ? 'Show fewer' : `Show all ${refs.length} references`}
        </button>
      )}
    </div>
  )
}
