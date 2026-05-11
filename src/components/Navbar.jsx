import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

const links = ['Skills', 'Projects', 'Timeline', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a href="#hero" className={styles.logo}>Pierre<span>.</span></a>
      <ul className={styles.links}>
        {links.map(l => (
          <li key={l}>
            <a href={`#${l.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}`}>{l}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
