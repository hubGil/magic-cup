import { ContactShadows } from '@react-three/drei'
import type { GamePhase } from '../../../hooks/useShellGame'
import { KraftBox } from '../../atoms/KraftBox/KraftBox'
import { CupsRow } from '../../molecules/CupsRow/CupsRow'
import { ResponsiveCamera } from './ResponsiveCamera'

type GameSceneProps = {
  order: number[]
  ballCupId: number
  phase: GamePhase
  guessedCupId: number | null
  isCorrect: boolean | null
  onSelectCup: (cupId: number) => void
}

/**
 * Composição completa da cena: caixa kraft, os três copos e a iluminação
 * de três pontos que dá volume à cena sem depender de texturas externas.
 */
export function GameScene(props: GameSceneProps) {
  return (
    <>
      <color attach="background" args={['#1b1712']} />
      <ResponsiveCamera />

      <ambientLight intensity={0.55} />
      <directionalLight
        position={[4, 6, 3]}
        intensity={1.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-4, 3, -2]} intensity={0.35} />

      <KraftBox />
      <CupsRow {...props} />

      <ContactShadows
        position={[0, -0.43, 0]}
        opacity={0.5}
        scale={8}
        blur={2}
        far={2}
      />
    </>
  )
}
