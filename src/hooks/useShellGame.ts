import { useCallback, useEffect, useRef, useState } from 'react'

export type GamePhase = 'idle' | 'reveal' | 'shuffling' | 'guessing' | 'result'

const CUP_IDS = [0, 1, 2]
const REVEAL_MS = 1400
const SWAP_COUNT = 6
const SWAP_INTERVAL_MS = 550

function randomCupId() {
  return Math.floor(Math.random() * CUP_IDS.length)
}

function generateSwaps(count: number): Array<[number, number]> {
  const swaps: Array<[number, number]> = []
  for (let i = 0; i < count; i++) {
    const a = randomCupId()
    let b = randomCupId()
    while (b === a) b = randomCupId()
    swaps.push([a, b])
  }
  return swaps
}

/**
 * Máquina de estados do jogo dos copos: revela a bolinha, embaralha os
 * copos trocando pares de posições ao longo do tempo e depois libera a
 * escolha do jogador, validando contra o copo que esconde a bolinha.
 */
export function useShellGame() {
  const [order, setOrder] = useState<number[]>([0, 1, 2])
  const [ballCupId, setBallCupId] = useState(1)
  const [phase, setPhase] = useState<GamePhase>('idle')
  const [guessedCupId, setGuessedCupId] = useState<number | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const timeouts = useRef<number[]>([])

  const clearTimers = useCallback(() => {
    timeouts.current.forEach((id) => window.clearTimeout(id))
    timeouts.current = []
  }, [])

  useEffect(() => clearTimers, [clearTimers])

  const start = useCallback(() => {
    clearTimers()
    setOrder([0, 1, 2])
    setBallCupId(randomCupId())
    setGuessedCupId(null)
    setIsCorrect(null)
    setPhase('reveal')

    const revealTimeout = window.setTimeout(() => {
      setPhase('shuffling')
      const swaps = generateSwaps(SWAP_COUNT)

      swaps.forEach(([a, b], index) => {
        const id = window.setTimeout(() => {
          setOrder((prev) => {
            const next = [...prev]
            ;[next[a], next[b]] = [next[b], next[a]]
            return next
          })
          if (index === swaps.length - 1) {
            setPhase('guessing')
          }
        }, index * SWAP_INTERVAL_MS)
        timeouts.current.push(id)
      })
    }, REVEAL_MS)
    timeouts.current.push(revealTimeout)
  }, [clearTimers])

  const selectCup = useCallback(
    (cupId: number) => {
      if (phase !== 'guessing') return
      setGuessedCupId(cupId)
      setIsCorrect(cupId === ballCupId)
      setPhase('result')
    },
    [phase, ballCupId],
  )

  return { order, ballCupId, phase, guessedCupId, isCorrect, start, selectCup }
}
