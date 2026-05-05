import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import Scene from './components/Scene'
import TextPanel from './components/TextPanel'
import TransitionOverlay from './components/TransitionOverlay'
import useScrollProgress from './hooks/useScrollProgress'

export default function App() {
  const progress = useScrollProgress()
  const [transitionDone, setTransitionDone] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const lenisRef = useRef()

  useEffect(() => {
    if (reducedMotion) return

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })
    lenisRef.current = lenis

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [reducedMotion])

  const handleSkip = () => {
    // Força progress para 1 e dispara a transição diretamente
    progress.current = 1
    setTransitionDone(true)
  }

  if (reducedMotion) {
    return (
      <div style={{
        background: 'white',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-body)',
        fontSize: '2rem',
        color: '#333'
      }}>
        Conteúdo do site
      </div>
    )
  }

  return (
    <div id="scroll-container" style={{ height: '800vh', position: 'relative' }}>

      {/* Botão skip */}
      {!transitionDone && (
        <button
          onClick={handleSkip}
          style={{
            position: 'fixed',
            top: '1.5rem',
            right: '1.5rem',
            zIndex: 30,
            background: 'rgba(255,255,255,0.15)',
            border: '1px solid rgba(255,255,255,0.3)',
            borderRadius: '999px',
            color: 'white',
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            padding: '0.4rem 1rem',
            cursor: 'pointer',
            backdropFilter: 'blur(8px)',
            letterSpacing: '0.05em'
          }}
        >
          pular intro →
        </button>
      )}

      {/* Canvas 3D fixo na tela */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        <Scene progress={progress} />
      </div>

      {/* Textos que aparecem por seção */}
      <TextPanel progress={progress} />

      {/* Overlay branco da transição final */}
      <TransitionOverlay progress={progress} onDone={() => setTransitionDone(true)} />

      {/* Conteúdo real após o zoom */}
      {transitionDone && (
        <div style={{
          position: 'relative',
          zIndex: 10,
          background: 'white',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '4rem 2rem',
          textAlign: 'center'
        }}>
          <p style={{
            fontFamily: 'var(--font-body)',
            color: '#6D28D9',
            fontSize: '1.1rem',
            fontWeight: 500,
            marginBottom: '1.5rem'
          }}>
            A boa notícia é que isso existe, e está mais perto do que você pensa.
          </p>

          <h2 style={{
            fontFamily: 'var(--font-body)',
            color: '#1F0A3C',
            fontSize: '1.8rem',
            fontWeight: 700,
            maxWidth: '600px',
            lineHeight: 1.4,
            marginBottom: '2.5rem'
          }}>
            Agende uma reunião com o nosso time e dê o primeiro passo para se tornar a{' '}
            <span style={{ color: '#6D28D9' }}>maior referência da sua região.</span>
          </h2>

          <button style={{
            padding: '0.9rem 2.5rem',
            background: '#6D28D9',
            border: 'none',
            borderRadius: '999px',
            color: 'white',
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            fontWeight: 500,
            cursor: 'pointer',
            letterSpacing: '0.02em',
            boxShadow: '0 4px 20px rgba(109, 40, 217, 0.4)',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
          onMouseEnter={e => {
            e.target.style.transform = 'translateY(-2px)'
            e.target.style.boxShadow = '0 8px 30px rgba(109, 40, 217, 0.5)'
          }}
          onMouseLeave={e => {
            e.target.style.transform = 'translateY(0)'
            e.target.style.boxShadow = '0 4px 20px rgba(109, 40, 217, 0.4)'
          }}
          >
            Entre em contato
          </button>
        </div>
      )}
    </div>
  )
}
