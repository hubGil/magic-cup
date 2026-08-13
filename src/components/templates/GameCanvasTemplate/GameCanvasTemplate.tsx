import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useShellGame } from '../../../hooks/useShellGame'
import { GameHud } from '../../organisms/GameHud/GameHud'
import { GameScene } from '../../organisms/GameScene/GameScene'
import './GameCanvasTemplate.css'

/**
 * Ocupa a tela inteira: hospeda o <Canvas> do react-three-fiber com a cena
 * do jogo e o HUD (DOM) sobreposto com o status da rodada e o botão de
 * ação. O estado do jogo mora aqui porque é a peça que une cena 3D e HUD.
 */
export function GameCanvasTemplate() {
  const { order, ballCupId, phase, guessedCupId, isCorrect, start, selectCup } = useShellGame()

  return (
    <div className="game-canvas-template">
      <Canvas
        className="game-canvas-template__canvas"
        shadows
        camera={{ position: [0, 4.4, 5.4], fov: 38 }}
      >
        <GameScene
          order={order}
          ballCupId={ballCupId}
          phase={phase}
          guessedCupId={guessedCupId}
          isCorrect={isCorrect}
          onSelectCup={selectCup}
        />
        <OrbitControls
          enablePan={false}
          minDistance={4}
          maxDistance={11}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.3}
        />
      </Canvas>

      <GameHud phase={phase} isCorrect={isCorrect} onStart={start} />
    </div>
  )
}
