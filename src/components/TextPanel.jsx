import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const sections = [
  {
    range: [0.00, 0.15],
    side: 'center',
    content: (
      <div className="text-center">
        <p style={{ fontFamily: 'var(--font-body)', color: '#4C1D95', fontSize: '1.1rem', marginBottom: '0.5rem', opacity: 0.8 }}>
          Onde
        </p>
        <h1 style={{ fontFamily: 'var(--font-body)', color: '#1F0A3C', fontSize: '1.6rem', fontWeight: 700, lineHeight: 1.2 }}>
          relacionamentos
        </h1>
        <h1 style={{ fontFamily: 'var(--font-display)', color: '#6D28D9', fontSize: '1.6rem', fontStyle: 'italic', lineHeight: 1.2 }}>
          viram negócios
        </h1>
        <button style={{
          marginTop: '1.5rem',
          padding: '0.6rem 1.8rem',
          background: '#6D28D9',
          border: 'none',
          borderRadius: '999px',
          color: 'white',
          fontFamily: 'var(--font-body)',
          fontSize: '0.85rem',
          cursor: 'pointer'
        }}>
          Entre em contato
        </button>
      </div>
    )
  },
  {
    range: [0.15, 0.28],
    side: 'center',
    content: (
      <div className="text-center">
        <h2 style={{ fontFamily: 'var(--font-body)', color: '#1F0A3C', fontSize: '1.2rem', fontWeight: 400 }}>
          O que donos de empresa
        </h2>
        <h2 style={{ fontFamily: 'var(--font-body)', color: '#6D28D9', fontSize: '1.2rem', fontWeight: 700 }}>
          realmente querem?
        </h2>
      </div>
    )
  },
  {
    range: [0.30, 0.43],
    side: 'left',
    content: (
      <div>
        <h3 style={{ fontFamily: 'var(--font-display)', color: '#E9D5FF', fontSize: '1.6rem', fontWeight: 700, lineHeight: 1.2, marginBottom: '1.2rem', letterSpacing: '-0.01em' }}>
          Muitas pessoas vão dizer rapidamente que é dinheiro, será mesmo?
        </h3>
        <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', lineHeight: 1.9, fontWeight: 300 }}>
          Nós temos outra visão.<br /><br />
          Donos de empresa querem reconhecimento e autoridade dentro de suas áreas.<br /><br />
          O dinheiro é apenas fruto da conquista dessas duas coisas.
        </p>
      </div>
    )
  },
  {
    range: [0.43, 0.56],
    side: 'right',
    content: (
      <div>
        <h3 style={{ fontFamily: 'var(--font-display)', color: '#E9D5FF', fontSize: '1.6rem', fontWeight: 700, lineHeight: 1.2, marginBottom: '1.2rem', letterSpacing: '-0.01em' }}>
          O que os impede de conquistar isso?
        </h3>
        <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', lineHeight: 1.9, fontWeight: 300 }}>
          O que impede essas empresas de transformarem o desconhecido no conhecido,
          e de ajudarem mais pessoas vendendo seus produtos enquanto constroem suas marcas?
        </p>
      </div>
    )
  },
  {
    range: [0.56, 0.69],
    side: 'left',
    content: (
      <div>
        <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.85)', fontSize: '1rem', lineHeight: 1.9, fontWeight: 300 }}>
          É frustrante dedicar tempo e esforço criando algo que, no final das contas,{' '}
          <strong style={{ fontFamily: 'var(--font-display)', color: 'white', fontSize: '1.15rem', fontWeight: 700, fontStyle: 'normal' }}>não ganha o reconhecimento esperado</strong>{' '}
          e não traz os resultados estimados.
        </p>
      </div>
    )
  },
  {
    range: [0.69, 0.82],
    side: 'right',
    content: (
      <div>
        <h3 style={{ fontFamily: 'var(--font-display)', color: '#E9D5FF', fontSize: '1.6rem', fontWeight: 700, lineHeight: 1.2, marginBottom: '1.2rem', letterSpacing: '-0.01em' }}>
          Por que isso acontece?
        </h3>
        <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', lineHeight: 1.9, fontWeight: 300 }}>
          Na grande parte dos casos, não é problema do produto ou da estrutura.
          O problema está na forma como a marca é vista e ouvida.<br /><br />
          <strong style={{ color: 'white', fontWeight: 500 }}>É natural que as empresas não consigam expressar o que são</strong>{' '}
          por falta de tempo ou conhecimento.
        </p>
      </div>
    )
  },
  {
    range: [0.82, 0.95],
    side: 'bottom-center',
    content: (
      <div className="text-center">
        <h2 style={{ fontFamily: 'var(--font-body)', color: 'white', fontSize: '1.5rem', fontWeight: 400, marginBottom: '0.5rem' }}>
          Mas, e se existisse algo que ajudasse você com ambos?
        </h2>
        <p style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.85)', fontSize: '1rem', lineHeight: 1.7 }}>
          E se existisse um time que te guiasse, fazendo com que a sua marca fosse vista
          e respeitada no seu mercado, enquanto você{' '}
          <strong>ganha tempo</strong> para se dedicar a outras áreas do negócio?
        </p>
      </div>
    )
  }
]

export default function TextPanel({ progress }) {
  const refs = useRef([])

  useEffect(() => {
    const interval = setInterval(() => {
      const p = progress.current
      sections.forEach((section, i) => {
        const el = refs.current[i]
        if (!el) return
        const [start, end] = section.range
        const visible = p >= start && p < end
        gsap.to(el, {
          opacity: visible ? 1 : 0,
          y: visible ? 0 : 20,
          duration: 0.4,
          ease: 'power2.out'
        })
      })
    }, 50)
    return () => clearInterval(interval)
  }, [progress])

  const getPosition = (side) => {
    const base = {
      position: 'fixed',
      zIndex: 5,
      maxWidth: '280px',
      opacity: 0,
      pointerEvents: 'none'
    }
    if (side === 'left') return { ...base, left: '3%', top: '50%', transform: 'translateY(-50%)', maxWidth: '320px' }
    if (side === 'right') return { ...base, right: '3%', top: '50%', transform: 'translateY(-50%)', maxWidth: '320px' }
    if (side === 'center') return { ...base, left: '50%', top: '42%', transform: 'translate(-50%, -50%)', maxWidth: '400px', textAlign: 'center' }
    if (side === 'bottom-center') return { ...base, left: '50%', bottom: '3%', transform: 'translateX(-50%)', maxWidth: '560px', textAlign: 'center' }
    return base
  }

  return (
    <>
      {sections.map((section, i) => (
        <div
          key={i}
          ref={el => refs.current[i] = el}
          style={getPosition(section.side)}
        >
          {section.content}
        </div>
      ))}
    </>
  )
}
