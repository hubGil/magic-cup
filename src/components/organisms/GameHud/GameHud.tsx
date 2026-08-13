import type { GamePhase } from '../../../hooks/useShellGame'
import './GameHud.css'

const MESSAGES: Record<Exclude<GamePhase, 'result'>, string> = {
  idle: 'Observe onde a bolinha vai parar antes do embaralhamento começar.',
  reveal: 'Fique de olho na bolinha...',
  shuffling: 'Embaralhando os copos...',
  guessing: 'Onde está a bolinha? Escolha um copo.',
}

type GameHudProps = {
  phase: GamePhase
  isCorrect: boolean | null
  onStart: () => void
}

/** Overlay com o status da rodada e o botão para começar/jogar de novo. */
export function GameHud({ phase, isCorrect, onStart }: GameHudProps) {
  const message =
    phase === 'result'
      ? isCorrect
        ? 'Você acertou! A bolinha estava ali.'
        : 'Você errou. A bolinha estava em outro copo.'
      : MESSAGES[phase]

  const showButton = phase === 'idle' || phase === 'result'
  const buttonLabel = phase === 'idle' ? 'Começar' : 'Jogar de novo'

  return (
    <div className="game-hud">
      <p className="game-hud__message">{message}</p>
      {showButton && (
        <button type="button" className="game-hud__button" onClick={onStart}>
          {buttonLabel}
        </button>
      )}
    </div>
  )
}
