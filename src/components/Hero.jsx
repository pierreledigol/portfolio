import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.grid}>
        <div className={styles.line} style={{'--i':0}} />
        <div className={styles.line} style={{'--i':1}} />
        <div className={styles.line} style={{'--i':2}} />
        <div className={styles.line} style={{'--i':3}} />
      </div>

      <div className={styles.content}>
        <p className={styles.tag}>Available engineer — Geneva</p>
        <h1 className={styles.name}>
          Pierre<br />
          <span>Le Digol</span>
        </h1>
        <p className={styles.role}>Mechanical and Industrial engineer</p>
        <p className={styles.bio}>
        I am a final-year mechanical and industrial engineering student at Arts et Métiers (ENSAM), 
        currently completing my end-of-studies internship at ALTRAD DBS Techniques in Geneva. 
        With hands-on experience spanning industrial maintenance, quality management and process improvement, 
        I enjoy working at the intersection of field operations and structured engineering methods. 
        My projects range from designing and manufacturing mechanical prototypes to structuring quality management 
        systems in industrial environments.
        </p>
        <div className={styles.cta}>
          <a href="#projets" className={styles.btnPrimary}>See my projects</a>
          <a href="#contact" className={styles.btnSecondary}>Contact me</a>
        </div>
      </div>

      <div className={styles.badge}>
        <span>Available</span>
      </div>
    </section>
  )
}
