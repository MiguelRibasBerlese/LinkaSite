import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function TransitionOverlay({ progress, onDone }) {
  const overlayRef = useRef()
  const doneRef = useRef(false)

  useEffect(() => {
    const interval = setInterval(() => {
      const p = progress.current

      if (p >= 0.97 && !doneRef.current) {
        gsap.to(overlayRef.current, {
          opacity: 1,
          duration: 0.5,
          ease: 'power2.inOut',
          onComplete: () => {
            doneRef.current = true
            onDone()
          }
        })
      }

      if (p < 0.95 && doneRef.current) {
        doneRef.current = false
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.3
        })
      }
    }, 50)

    return () => clearInterval(interval)
  }, [progress, onDone])

  return (
    <div
      ref={overlayRef}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'white',
        opacity: 0,
        zIndex: 20,
        pointerEvents: 'none'
      }}
    />
  )
}
