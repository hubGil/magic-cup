const RADIUS = 0.13

type BallProps = {
  position: [number, number, number]
}

/** Pequena bolinha escondida sob um dos copos. */
export function Ball({ position }: BallProps) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <sphereGeometry args={[RADIUS, 32, 32]} />
      <meshStandardMaterial color="#c5453b" roughness={0.35} metalness={0.1} />
    </mesh>
  )
}

export const BALL_RADIUS = RADIUS
