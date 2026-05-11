import styles from './Skills.module.css'

const categories = [
  {
    label: 'Industrial engineering',
    items: ['Lean manufacturing', 'Continuous improvement', 'Process optimization', 'Production planning', 'Supply chain management'],
  },
  {
    label: 'Software',
    items: ['CATIA', '3DEXPERIENCE', 'Abaqus', 'Github', 'Render', 'Neon'],
  },
  {
    label: 'Management tools',
    items: ['Excel', 'Word', 'PowerPoint', 'Power BI'],
  },
  {
    label: 'Languages',
    items: ['French (Native)', 'English (Proficient)', 'Spanish (Intermediate)'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.header}>
        <span className={styles.num}>01</span>
        <h2>Skills</h2>
      </div>
      <div className={styles.grid}>
        {categories.map(cat => (
          <div key={cat.label} className={styles.card}>
            <p className={styles.cardLabel}>{cat.label}</p>
            <ul className={styles.list}>
              {cat.items.map(item => (
                <li key={item} className={styles.item}>
                  <span className={styles.dot} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
