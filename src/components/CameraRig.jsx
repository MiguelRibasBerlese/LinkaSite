import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'

export default function CameraRig({ progress }) {
  const { camera } = useThree()
  const targetZ = useRef(22)
  const targetY = useRef(1)
  const targetFov = useRef(28)

  useFrame(() => {
    const p = progress.current

    if (p < 0.85) {
      targetZ.current = 22
      targetY.current = 1
      targetFov.current = 28
    } else {
      const t = (p - 0.85) / 0.15
      const eased = t * t * (3 - 2 * t)
      targetZ.current = 22 - eased * 19
      targetY.current = 1 + eased * 2
      targetFov.current = 28 - eased * 20
    }

    camera.position.z += (targetZ.current - camera.position.z) * 0.06
    camera.position.y += (targetY.current - camera.position.y) * 0.06
    camera.fov += (targetFov.current - camera.fov) * 0.06
    camera.updateProjectionMatrix()
  })

  return null
}
