import styles from './Timeline.module.css'
import Reveal from './Reveal'

const items = [
  {
    period: 'February 2026 - Currently',
    role: 'End-of-studies internship',
    org: 'DBS techniques, Geneva (Switzerland)',
    desc: [
      {
        title: 'Implemented operational site monitoring',
        text: 'Developed a Python Flask web app with timers, visual status tracking, and automated CSV/SQLite archiving.',
        impact: 'Eliminated manual entry errors, enabled real-time cycle monitoring and performance measurement.'
      },
    
      {
        title: 'Structured ISO 9001 quality system',
        text: 'Mapped internal processes, formalized procedures, redesigned Excel tools with VBA macros, conducted chemical product inventory and compliance reclassification.',
        impact: 'Built the foundations of a compliant IMS aligned with ALTRAD ENDEL group standards.'
      },
    
      {
        title: 'Supported field operations',
        text: 'Conducted on-site measurements, drafted supplier quotes, supported tender responses.',
        impact: 'Gained end-to-end operational visibility across maintenance, procurement, and commercial functions.'
      }
    ],
    type: 'exp',
  },
  {
    period: 'June 2024 -  August 2024',
    role: 'Summer internship',
    org: 'Henri Bossonnet, Sallanches (France)',
    desc: [
      {
        title: 'Ensure weekly preventive maintenance on production machines',
        text: 'Inspected and cleaned oilers and greasers, performed oil changes, removed chips, and verified functional clearances using a dial gauge on critical components (camshaft, rocker arm, bronze gear)',
        impact: 'Maintained machine uptime and production continuity with micron-level precision tolerances'
      },
    
      {
        title: 'Diagnose and resolve machine faults affecting part quality',
        text: 'Lapped chucks marking workpieces, used a lathe to restore dimensions and surface finishes, fabricated custom ejection barrels and part holders',
        impact: 'Restored machine performance and ensured parts met dimensional specifications'
      },
    ],
    type: 'exp',
  },
  {
    period: '2023 — 2026',
    role: 'Engineering master degree',
    org: 'Arts et Métiers (ENSAM), Cluny (France)',
    desc: `Mechanical and industrial engineering
    *Exchange semester: University of Basque country, Bilbao (Spain)*`,
    type: 'edu',
  },
  {
    period: '2021 — 2023',
    role: 'Preparatory class - Mathematics/Physics',
    org: 'Lycée Janson de Sailly, Paris (France)',
    desc: 'Two-year intensive program preparing for the national competitive exam for entry to engineering school',
    type: 'edu',
  },
]

export default function Timeline() {
  return (
    <section id="timeline" className={styles.section}>
      <div className={styles.header}>
        <span className={styles.num}>03</span>
        <h2>Timeline</h2>
      </div>
      <div className={styles.timeline}>
        {items.map((item, i) => (
          <Reveal key={i} >
            <div className={styles.item}>
              <div className={styles.left}>
                <span className={styles.period}>{item.period}</span>
                <span className={`${styles.badge} ${item.type === 'exp' ? styles.exp : styles.edu}`}>
                  {item.type === 'exp' ? 'Experience' : 'Education'}
                </span>
              </div>
              <div className={styles.connector}>
                <div className={styles.dot} />
                {i < items.length - 1 && <div className={styles.line} />}
              </div>
              <div className={styles.right}>
                <h3 className={styles.role}>{item.role}</h3>
                <p className={styles.org}>{item.org}</p>
                <div className={styles.desc}>

                  {typeof item.desc === 'string' ? (

                    <p>
                    {item.desc.split('*').map((part, index) =>
                      index % 2 === 1
                        ? <em key={index}>{part}</em>
                        : part
                    )}
                    </p>

                  ) : (

                    item.desc.map((d, index) => (
                      <div key={index} className={styles.block}>

                        <p>
                          <strong>{d.title}:</strong> {d.text}
                        </p>

                        <p className={styles.impact}>
                          → {d.impact}
                        </p>

                      </div>
                    ))

                  )}

                  </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
