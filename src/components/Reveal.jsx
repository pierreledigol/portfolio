import { useEffect, useRef, useState, cloneElement } from 'react'
import styles from './Reveal.module.css'

export default function Reveal({ children }) {

  const ref = useRef(null)

  const [visible, setVisible] = useState(false)

  useEffect(() => {

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
      },
      {
        threshold: 0,
        rootMargin: '0px 0px -20% 0px',
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()

  }, [])

  return cloneElement(children, {
    ref,
    className: `
      ${children.props.className || ''}
      ${styles.item}
      ${visible ? styles.visible : ''}
    `
  })
}