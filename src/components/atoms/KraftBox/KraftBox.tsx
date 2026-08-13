import { RoundedBox } from '@react-three/drei'

/**
 * Base de papelão kraft: corpo baixo e retangular com uma "tampa" ligeiramente
 * menor por cima, criando o degrau que lembra a borda dobrada de uma caixa
 * de papelão ondulado. O topo da tampa (y = TOP_Y) é a plataforma de apoio
 * onde os copos são posicionados.
 */
const BODY_SIZE: [number, number, number] = [4.6, 0.42, 2.4]
const LID_SIZE: [number, number, number] = [4.5, 0.14, 2.3]
const BODY_Y = -BODY_SIZE[1] / 2
const LID_Y = LID_SIZE[1] / 2

export const TOP_Y = LID_SIZE[1]

export function KraftBox() {
  return (
    <group>
      <RoundedBox
        args={BODY_SIZE}
        radius={0.05}
        smoothness={4}
        position={[0, BODY_Y, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#7a5836" roughness={0.95} metalness={0} />
      </RoundedBox>

      <RoundedBox
        args={LID_SIZE}
        radius={0.04}
        smoothness={4}
        position={[0, LID_Y, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#b3894f" roughness={0.9} metalness={0} />
      </RoundedBox>
    </group>
  )
}
