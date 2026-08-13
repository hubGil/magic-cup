import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { GameScene } from '../../organisms/GameScene/GameScene'
import './GameCanvasTemplate.css'

/**
 * Ocupa a tela inteira e hospeda o <Canvas> do react-three-fiber. A câmera
 * fica levemente acima e recuada, olhando para o centro da caixa, e o
 * OrbitControls tem o ângulo limitado para preservar a leitura da cena.
 */
export function GameCanvasTemplate() {
  return (
    <div className="game-canvas-template">
      <Canvas
        className="game-canvas-template__canvas"
        shadows
        camera={{ position: [0, 4.4, 5.4], fov: 38 }}
      >
        <GameScene />
        <OrbitControls
          enablePan={false}
          minDistance={4}
          maxDistance={9}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.3}
        />
      </Canvas>
    </div>
  )
}
