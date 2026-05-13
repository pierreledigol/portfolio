import styles from './Contact.module.css'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.header}>
        <span className={styles.num}>04</span>
        <h2>Contact</h2>
      </div>
      <Reveal>
          <div className={styles.inner}>
            <p className={styles.intro}>
              Open to opportunities
            </p>
            <a href="mailto:pierre.ledigol@gmail.com" className={styles.email}>
              pierre.ledigol@gmail.com
            </a>
            <div className={styles.links}>
              <a href="https://www.linkedin.com/in/pierreledigol/" target="_blank" rel="noreferrer" className={styles.link}>
                LinkedIn ↗
              </a>
              {/*<a href="https://github.com/alexdupont" target="_blank" rel="noreferrer" className={styles.link}>
                GitHub ↗
              </a>*/}
              <a href="https://drive.google.com/file/d/1srEIJOLGejgRrOnDVN8XHuK79CzKcmYa/view?usp=drive_link" target="_blank" className={styles.link}>
                RESUME PDF ↗
              </a>
            </div>
          </div>
      </Reveal>
    </section>
  )
}
