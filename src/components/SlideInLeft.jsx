import { useEffect, useRef, useState } from 'react'
import styles from './SlideInLeft.module.css'

export default function SlideInLeft({ children }) {

  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
      },
      {
        threshold: 0,
        rootMargin: '0px 0px -15% 0px',
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()

  }, [])

  return (
    <div
      ref={ref}
      className={`${styles.wrapper} ${visible ? styles.visible : ''}`}
    >
      {children}
    </div>
  )
}