import { useRef, useEffect } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const toRad = (deg) => deg * Math.PI / 180
const BASE_ROT = -1.600

export default function Billboard({ progress }) {
  const group = useRef()
  const { scene } = useGLTF('/OutDoor.glb')

  useEffect(() => {
    if (!scene) return
    scene.traverse((child) => {
      if (child.isMesh && child.material) {
        const mat = child.material

        if (mat.name === 'Material.001') {
          // Cria canvas com vignette
          const canvas = document.createElement('canvas')
          canvas.width = 1024
          canvas.height = 512
          const ctx = canvas.getContext('2d')

          // Fundo branco
          ctx.fillStyle = '#FFFFFF'
          ctx.fillRect(0, 0, 1024, 512)

          // Vignette radial nas bordas
          const gradient = ctx.createRadialGradient(512, 256, 150, 512, 256, 600)
          gradient.addColorStop(0, 'rgba(0,0,0,0)')
          gradient.addColorStop(0.6, 'rgba(0,0,0,0)')
          gradient.addColorStop(1, 'rgba(0,0,0,0.65)')
          ctx.fillStyle = gradient
          ctx.fillRect(0, 0, 1024, 512)

          // Aplica como textura
          const texture = new THREE.CanvasTexture(canvas)
          mat.map = texture
          mat.color.set('#FFFFFF')
          mat.emissive.set('#FFFFFF')
          mat.emissiveIntensity = 0.9
          mat.emissiveMap = texture
          mat.roughness = 0.05
          mat.metalness = 0
          mat.needsUpdate = true
        }

        // Estrutura metálica — mantém como está
        if (mat.name === 'pilar' || mat.name === 'cabo') {
          mat.color.set('#1A0533')
          mat.needsUpdate = true
        }
      }
    })
  }, [scene])

  useFrame(() => {
    if (!group.current) return
    const p = progress.current
    let targetY = BASE_ROT

    if (p < 0.30) {
      targetY = BASE_ROT
    } else if (p < 0.40) {
      const t = (p - 0.30) / 0.10
      targetY = BASE_ROT + toRad(-35) * t
    } else if (p < 0.50) {
      const t = (p - 0.40) / 0.10
      targetY = BASE_ROT + toRad(-35) + toRad(70) * t
    } else if (p < 0.60) {
      const t = (p - 0.50) / 0.10
      targetY = BASE_ROT + toRad(35) + toRad(-60) * t
    } else if (p < 0.70) {
      const t = (p - 0.60) / 0.10
      targetY = BASE_ROT + toRad(-25) + toRad(45) * t
    } else if (p < 0.85) {
      const t = (p - 0.70) / 0.15
      targetY = BASE_ROT + toRad(20) + toRad(-20) * t
    } else {
      targetY = BASE_ROT
    }

    group.current.rotation.y += (targetY - group.current.rotation.y) * 0.08
  })

  return (
    <group
      ref={group}
      position={[0, -2.8, 0]}
      scale={[0.44, 0.44, 0.44]}
      rotation={[0, BASE_ROT, 0]}
    >
      <primitive object={scene} />
    </group>
  )
}

useGLTF.preload('/OutDoor.glb')
