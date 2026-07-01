import dice1 from './assets/dice-six-faces-1.png'
import dice2 from './assets/dice-six-faces-2.png'
import dice3 from './assets/dice-six-faces-3.png'
import dice4 from './assets/dice-six-faces-4.png'
import dice5 from './assets/dice-six-faces-5.png'
import dice6 from './assets/dice-six-faces-6.png'

const diceImages = [null, dice1, dice2, dice3, dice4, dice5, dice6]

function Die({ value, isHeld, onHold }) {
  return (
    <button
      className={isHeld ? 'die held' : 'die'}
      type="button"
      aria-pressed={isHeld}
      aria-label={`Die with value ${value}. ${isHeld ? 'Held' : 'Not held'}.`}
      onClick={onHold}
    >
      <img src={diceImages[value]} alt="" aria-hidden="true" />
    </button>
  )
}

export default Die
