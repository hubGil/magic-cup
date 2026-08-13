const TOP_RADIUS = 0.28
const BOTTOM_RADIUS = 0.46
const HEIGHT = 0.85

type CupProps = {
  position: [number, number, number]
}

/**
 * Copo simples virado para baixo: base larga (BOTTOM_RADIUS) apoiada na
 * plataforma e topo estreito (TOP_RADIUS), como um copo de embaralhamento.
 */
export function Cup({ position }: CupProps) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <cylinderGeometry
        args={[TOP_RADIUS, BOTTOM_RADIUS, HEIGHT, 32]}
      />
      <meshStandardMaterial color="#f4efe6" roughness={0.45} metalness={0.05} />
    </mesh>
  )
}

export const CUP_HEIGHT = HEIGHT
