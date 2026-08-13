import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const TOP_RADIUS = 0.28
const BOTTOM_RADIUS = 0.46
const HEIGHT = 0.85
const LIFT_HEIGHT = 0.9

const BASE_COLOR = '#f4efe6'
const CORRECT_COLOR = '#5fae62'
const WRONG_COLOR = '#b3453d'

export type CupHighlight = 'correct' | 'wrong' | null

type CupProps = {
  /** Posição X do slot atual (anima suavemente até aqui a cada troca). */
  targetX: number
  /** Altura de repouso do copo, apoiado na plataforma da caixa. */
  restY: number
  lifted: boolean
  interactive: boolean
  highlight: CupHighlight
  onSelect?: () => void
}

/**
 * Copo virado para baixo. A posição não é controlada via prop `position`
 * (isso brigaria com a animação); o mesh começa em (0,0,0) e desliza até
 * `targetX`/`restY` sozinho via useFrame, com uma leve inclinação na
 * direção do movimento para dar sensação de embaralhamento físico.
 */
export function Cup({ targetX, restY, lifted, interactive, highlight, onSelect }: CupProps) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    const mesh = meshRef.current
    if (!mesh) return

    const dx = targetX - mesh.position.x
    mesh.position.x = THREE.MathUtils.damp(mesh.position.x, targetX, 6, delta)

    const targetY = lifted ? restY + LIFT_HEIGHT : restY
    mesh.position.y = THREE.MathUtils.damp(mesh.position.y, targetY, 6, delta)

    const targetTilt = lifted ? 0 : THREE.MathUtils.clamp(dx * 0.6, -0.3, 0.3)
    mesh.rotation.z = THREE.MathUtils.damp(mesh.rotation.z, targetTilt, 8, delta)
  })

  const color =
    highlight === 'correct' ? CORRECT_COLOR : highlight === 'wrong' ? WRONG_COLOR : BASE_COLOR

  return (
    <mesh
      ref={meshRef}
      castShadow
      receiveShadow
      onClick={(event) => {
        if (!interactive) return
        event.stopPropagation()
        onSelect?.()
      }}
      onPointerOver={(event) => {
        if (!interactive) return
        event.stopPropagation()
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto'
      }}
    >
      <cylinderGeometry args={[TOP_RADIUS, BOTTOM_RADIUS, HEIGHT, 32]} />
      <meshStandardMaterial color={color} roughness={0.45} metalness={0.05} />
    </mesh>
  )
}

export const CUP_HEIGHT = HEIGHT
