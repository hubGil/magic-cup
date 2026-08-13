import { BALL_RADIUS, Ball } from '../../atoms/Ball/Ball'
import { Cup, CUP_HEIGHT } from '../../atoms/Cup/Cup'
import { TOP_Y } from '../../atoms/KraftBox/KraftBox'

const CUP_SPACING = 1.3
const CUP_POSITIONS_X = [-CUP_SPACING, 0, CUP_SPACING]
const CUP_Y = TOP_Y + CUP_HEIGHT / 2

type CupsRowProps = {
  /** Índice (0, 1 ou 2) do copo que esconde a bolinha. */
  hiddenBallIndex?: 0 | 1 | 2
}

/**
 * Três copos idênticos alinhados lado a lado sobre a caixa, com a bolinha
 * posicionada sob um deles (coberta pela base do copo, portanto invisível).
 */
export function CupsRow({ hiddenBallIndex = 1 }: CupsRowProps) {
  const ballX = CUP_POSITIONS_X[hiddenBallIndex]

  return (
    <group>
      <Ball position={[ballX, TOP_Y + BALL_RADIUS, 0]} />
      {CUP_POSITIONS_X.map((x, index) => (
        <Cup key={index} position={[x, CUP_Y, 0]} />
      ))}
    </group>
  )
}
