import styles from './Projects.module.css'
import Reveal from './Reveal'
import SlideInLeft from './SlideInLeft'

const projects = [
  {
    title: 'BOISRAUDEUR project — Modular wooden car conversion kit (ENSAM, 2025)',
    type: 'Group project',
    year: '2025',
    desc: `Inspired by the growing Van Life movement, this project aimed to design and manufacture two modular wooden kits enabling users to sleep and store belongings in a compact city car or small SUV, at a cost under €500. The project was carried out by a team of six students over two semesters: CAD design in the first semester, followed by CAM programming, manufacturing, and assembly in the second.

Each kit consists of a main storage box with two drawers, a hinged lid, and a foldable bed extension. All parts were machined on a 3-axis CNC router (SBC DSB 1121) from 15 mm poplar plywood panels, achieving a waste rate of only 7% thanks to layout optimisation using CutList Optimizer. CAM programming was carried out in Alphacam. Assembly combines gluing, screwing, and hinges, with an illustrated assembly guide provided for the end user. The production cost per kit came to approximately €424.

The project was a valuable opportunity to bridge digital design and real-world manufacturing: several adjustments were required during production — managing assembly clearances, manual finishing of slots, and planing of rebates — all of which proved to be enriching lessons learned.`,
    
    tags: [
      'CAD (3DEXPERIENCE)',
      'CAM (Alphacam)',
      'CNC wood machining',
      'Nesting optimisation',
      'Wood assembly',
      'Project management',
      'Cost estimation'
    ],

    links: [
      {
        label: 'See project',
        url: 'https://drive.google.com/file/d/1ri_jnHJQq-zhqhu2eyv5jVBbi_LZT72D/view?usp=sharing'
      }
    ],
  },

  {
    title: 'MECALAB — Functional mechanical teaching device (ENSAM, 2025)',
    type: 'Group project',
    year: '2025',

    desc: `This project involved designing and manufacturing from scratch a functional scale model illustrating the conversion of rotary motion into reciprocating motion, based on the mechanism of a scroll saw. Carried out as a team of three (Yoann Geitzholz, Pierre Le Digol, Guillaume Vuillemin), it covered the full industrial design chain: functional analysis, 3D modelling on 3DEXPERIENCE, tolerance stack-up calculations (CLIC method), process planning sheets (APEF), and workshop manufacturing.

The crank-and-connecting-rod system comprises around twenty parts produced through a wide range of processes: conventional and CNC milling, sand casting in AlSi7Mg0.6 aluminium alloy, TIG welding, laser cutting, and wood machining. The eccentric — the core component of the mechanism — required post-casting remachining to meet functional tolerances. Total production cost came to approximately €300.

The device passed all functional tests: smooth motion transmission, no jamming, and good overall rigidity. It is now used as a teaching aid in the school's workshops.`,

    tags: [
      'CAD (3DEXPERIENCE)',
      'Sand casting',
      'Milling',
      'TIG welding',
      'Laser cutting',
      'Tolerance analysis',
      'Process planning',
      'Project management'
    ],

    links: [
      {
        label: 'See project',
        url: 'https://drive.google.com/file/d/1tlshoFRmK4Y6u23E5wU-qoCLfB_2fjnI/view?usp=sharing'
      }
    ],
  },
]

export default function Projects() {

  return (
    <section id="projects" className={styles.section}>

      <div className={styles.header}>
        <span className={styles.num}>02</span>
        <h2>Projects</h2>
      </div>

      <div className={styles.list}>

        {projects.map((p, i) => (

          <div key={p.title} className={styles.projects}>

            <SlideInLeft>
              <div className={styles.meta}>
                <span className={styles.idx}>0{i + 1}</span>
                <span className={styles.type}>{p.type}</span>
                <span className={styles.year}>{p.year}</span>
              </div>
            </SlideInLeft>

            <Reveal>
              <div className={styles.body}>

                <h3 className={styles.title}>
                  {p.title}
                </h3>

                <p className={styles.desc}>
                  {p.desc}
                </p>

                <div className={styles.tags}>
                  {p.tags.map(t => (
                    <span key={t} className={styles.tag}>
                      {t}
                    </span>
                  ))}
                </div>

                {p.links && (
                  <div className={styles.links}>

                    {p.links.map(link => (

                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.link}
                      >
                        {link.label} ↗
                      </a>

                    ))}

                  </div>
                )}

              </div>
            </Reveal>

          </div>

        ))}

      </div>
    </section>
  )
}