import { ContactShadows } from '@react-three/drei'
import { KraftBox } from '../../atoms/KraftBox/KraftBox'
import { CupsRow } from '../../molecules/CupsRow/CupsRow'

/**
 * Composição completa da cena: caixa kraft, os três copos e a iluminação
 * de três pontos que dá volume à cena sem depender de texturas externas.
 */
export function GameScene() {
  return (
    <>
      <color attach="background" args={['#1b1712']} />

      <ambientLight intensity={0.55} />
      <directionalLight
        position={[4, 6, 3]}
        intensity={1.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-4, 3, -2]} intensity={0.35} />

      <KraftBox />
      <CupsRow hiddenBallIndex={1} />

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
