import type { GamePhase } from '../../../hooks/useShellGame'
import { BALL_RADIUS, Ball } from '../../atoms/Ball/Ball'
import { CUP_HEIGHT, Cup, type CupHighlight } from '../../atoms/Cup/Cup'
import { TOP_Y } from '../../atoms/KraftBox/KraftBox'

const CUP_SPACING = 1.3
const SLOT_X = [-CUP_SPACING, 0, CUP_SPACING]
const CUP_REST_Y = TOP_Y + CUP_HEIGHT / 2
const CUP_IDS = [0, 1, 2]

type CupsRowProps = {
  /** order[slot] = id do copo que está atualmente naquele slot. */
  order: number[]
  ballCupId: number
  phase: GamePhase
  guessedCupId: number | null
  isCorrect: boolean | null
  onSelectCup: (cupId: number) => void
}

/**
 * Três copos idênticos alinhados sobre a caixa. Cada copo é identificado
 * por um id estável (0, 1 ou 2) usado como key, para que a mesma instância
 * do componente — e sua animação — persista enquanto ele troca de slot.
 */
export function CupsRow({
  order,
  ballCupId,
  phase,
  guessedCupId,
  isCorrect,
  onSelectCup,
}: CupsRowProps) {
  const interactive = phase === 'guessing'
  const ballSlot = order.indexOf(ballCupId)
  const ballVisible = phase === 'reveal' || phase === 'result'

  return (
    <group>
      {ballVisible && <Ball position={[SLOT_X[ballSlot], TOP_Y + BALL_RADIUS, 0]} />}

      {CUP_IDS.map((cupId) => {
        const slot = order.indexOf(cupId)
        const isBallCup = cupId === ballCupId
        const isGuessedCup = cupId === guessedCupId

        const lifted =
          (phase === 'reveal' && isBallCup) ||
          (phase === 'result' && (isBallCup || isGuessedCup))

        let highlight: CupHighlight = null
        if (phase === 'result') {
          if (isGuessedCup) highlight = isCorrect ? 'correct' : 'wrong'
          else if (isBallCup) highlight = 'correct'
        }

        return (
          <Cup
            key={cupId}
            targetX={SLOT_X[slot]}
            restY={CUP_REST_Y}
            lifted={lifted}
            interactive={interactive}
            highlight={highlight}
            onSelect={() => onSelectCup(cupId)}
          />
        )
      })}
    </group>
  )
}
