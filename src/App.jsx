import { useEffect, useRef, useState } from 'react'
import Confetti from 'react-confetti'
import { useWindowSize } from 'react-use'
import Die from './Die.jsx'

const DICE_COUNT = 10
const MAX_DIE_VALUE = 6

function createDie() {
  return {
    id: crypto.randomUUID(),
    value: Math.ceil(Math.random() * MAX_DIE_VALUE),
    isHeld: false,
  }
}

function createDice() {
  return Array.from({ length: DICE_COUNT }, createDie)
}

function App() {
  const [dice, setDice] = useState(createDice)
  const rollButtonRef = useRef(null)
  const { width, height } = useWindowSize()

  const gameWon = dice.every((die) => die.isHeld && die.value === dice[0].value)

  useEffect(() => {
    if (gameWon) {
      rollButtonRef.current?.focus()
    }
  }, [gameWon])

  function holdDie(id) {
    setDice((oldDice) =>
      oldDice.map((die) => (die.id === id ? { ...die, isHeld: !die.isHeld } : die)),
    )
  }

  function rollDice() {
    if (gameWon) {
      setDice(createDice())
      return
    }

    setDice((oldDice) => oldDice.map((die) => (die.isHeld ? die : createDie())))
  }

  const diceElements = dice.map((die) => (
    <Die key={die.id} value={die.value} isHeld={die.isHeld} onHold={() => holdDie(die.id)} />
  ))

  return (
    <main className="game-page">
      {gameWon && <Confetti width={width} height={height} recycle={false} />}

      <section className="game-card" aria-labelledby="game-title">
        <div className="game-header">
          <h1 id="game-title">Tenzies</h1>
          <p>Roll until all dice show the same number. Click a die to hold it between rolls.</p>
        </div>

        <div className="dice-grid" aria-label="Dice board">
          {diceElements}
        </div>

        <p className="status" aria-live="polite">
          {gameWon ? 'You won! Start a new game.' : 'Hold matching dice and keep rolling.'}
        </p>

        <button className="roll-button" ref={rollButtonRef} onClick={rollDice}>
          {gameWon ? 'New Game' : 'Roll'}
        </button>
      </section>
    </main>
  )
}

export default App
