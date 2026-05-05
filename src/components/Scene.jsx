import { useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js'
import Billboard from './Billboard'
import CameraRig from './CameraRig'

function SceneInner({ progress }) {
  useEffect(() => {
    RectAreaLightUniformsLib.init()
  }, [])

  return (
    <>
      {/* Fundo roxo */}
      <color attach="background" args={['#6B21A8']} />
      <fog attach="fog" args={['#4A1080', 20, 50]} />

      {/* Luz ambiente fraca — só para não ficar completamente escuro */}
      <ambientLight color="#9333EA" intensity={0.8} />

      {/* RectAreaLight frontal roxo — principal fonte de luz */}
      <rectAreaLight
        position={[0, 3, 8]}
        width={14}
        height={8}
        color="#A855F7"
        intensity={4}
      />

      {/* SpotLight de cima — cria sombra dramática */}
      <spotLight
        position={[0, 12, 6]}
        angle={0.35}
        penumbra={0.9}
        intensity={3}
        color="#C084FC"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* Luz roxa vibrante vinda de baixo — glow no chão */}
      <pointLight
        position={[0, -4, 4]}
        color="#7C3AED"
        intensity={4}
        distance={12}
      />

      {/* Luz roxa frontal-baixo — revela detalhes da estrutura */}
      <pointLight
        position={[0, -2, 6]}
        color="#A855F7"
        intensity={6}
        distance={18}
      />

      {/* Luz lateral esquerda — profundidade */}
      <pointLight
        position={[-8, 2, 2]}
        color="#6D28D9"
        intensity={3}
        distance={15}
      />

      {/* Luz lateral direita — profundidade */}
      <pointLight
        position={[8, 2, 2]}
        color="#6D28D9"
        intensity={3}
        distance={15}
      />

      <Billboard progress={progress} />
      <CameraRig progress={progress} />
    </>
  )
}

export default function Scene({ progress }) {
  return (
    <Canvas
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: false }}
      shadows
      camera={{ position: [0, 1, 22], fov: 28, near: 0.1, far: 100 }}
    >
      <SceneInner progress={progress} />
    </Canvas>
  )
}
