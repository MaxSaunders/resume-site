import { useLayoutEffect, useRef, useState } from 'react'
import { ALLOWED_SWAPS, CELLS, PUZZLES, cellStatus, isHole, scramble, solve, swap } from './puzzle'

const STATUS_LABEL = {
  right: 'in the right place',
  near: 'in the right word, wrong place',
  wrong: 'not in this word',
}
const ARROWS = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }

const deal = (index) => {
  const solution = solve(PUZZLES[index])
  return { index, solution, letters: scramble(solution), swapsLeft: ALLOWED_SWAPS }
}

const Waffle = () => {
  const [game, setGame] = useState(() => deal(0))
  const [picked, setPicked] = useState(null)
  const [focusCell, setFocusCell] = useState(0)
  const tiles = useRef({})
  const pressed = useRef(null)
  const lastSwap = useRef(null)

  const { index, solution, letters, swapsLeft } = game
  const solved = CELLS.every((cell) => letters[cell] === solution[cell])
  const over = solved || swapsLeft === 0
  const isLocked = (cell) => over || letters[cell] === solution[cell]

  // Slide the two swapped tiles from where their letters used to be.
  useLayoutEffect(() => {
    const pair = lastSwap.current
    lastSwap.current = null
    if (!pair || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const [a, b] = pair.map((cell) => tiles.current[cell])
    const from = a.getBoundingClientRect()
    const to = b.getBoundingClientRect()
    const dx = to.left - from.left
    const dy = to.top - from.top
    const timing = { duration: 220, easing: 'cubic-bezier(.2,.8,.3,1)' }
    a.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], timing)
    b.animate([{ transform: `translate(${-dx}px, ${-dy}px)` }, { transform: 'none' }], timing)
  }, [letters])

  const trySwap = (a, b) => {
    setPicked(null)
    if (a === b || isLocked(a) || isLocked(b) || letters[a] === letters[b]) return
    lastSwap.current = [a, b]
    setGame({ ...game, letters: swap(letters, a, b), swapsLeft: swapsLeft - 1 })
  }

  const handleClick = (cell) => {
    setFocusCell(cell)
    if (isLocked(cell)) return
    if (picked === null) setPicked(cell)
    else trySwap(picked, cell)
  }

  // Mouse users can also drag one tile onto another. Touch keeps to tapping so
  // that swiping over the board still scrolls the page.
  const handlePointerUp = (event) => {
    const start = pressed.current
    pressed.current = null
    const end = event.target.closest('[data-cell]')?.dataset.cell
    if (start === null || end === undefined || Number(end) === start) return
    trySwap(start, Number(end))
  }

  const handleKeyDown = (event, cell) => {
    if (event.key === 'Escape') setPicked(null)
    const step = ARROWS[event.key]
    if (!step) return
    event.preventDefault()
    let row = Math.floor(cell / 5)
    let col = cell % 5
    do {
      row += step[0]
      col += step[1]
    } while (row >= 0 && row < 5 && col >= 0 && col < 5 && isHole(row * 5 + col))
    if (row < 0 || row > 4 || col < 0 || col > 4) return
    setFocusCell(row * 5 + col)
    tiles.current[row * 5 + col].focus()
  }

  const start = (next) => {
    setPicked(null)
    setGame(deal(next))
  }

  let message = `Swap tiles to spell six coding words. ${swapsLeft} swaps left.`
  if (solved) message = `Solved with ${swapsLeft} ${swapsLeft === 1 ? 'swap' : 'swaps'} to spare.`
  else if (over) message = 'Out of swaps.'
  else if (swapsLeft === 1) message = 'Swap tiles to spell six coding words. 1 swap left.'

  return (
    <div className='waffle'>
      <div
        className={`waffle-board${solved ? ' is-solved' : ''}`}
        role='group'
        aria-label='Word puzzle. Arrow keys move between tiles; Enter picks a tile, then its swap.'
        onPointerUp={handlePointerUp}
      >
        {CELLS.map((cell) => {
          const status = cellStatus(letters, solution, cell)
          return (
            <button
              key={cell}
              ref={(node) => { tiles.current[cell] = node }}
              type='button'
              data-cell={cell}
              className={`tile is-${status}${picked === cell ? ' is-picked' : ''}`}
              style={{ gridRow: Math.floor(cell / 5) + 1, gridColumn: (cell % 5) + 1, '--order': Math.floor(cell / 5) + (cell % 5) }}
              tabIndex={cell === focusCell ? 0 : -1}
              aria-label={`${letters[cell]}, ${STATUS_LABEL[status]}`}
              aria-pressed={picked === cell}
              aria-disabled={isLocked(cell)}
              onClick={() => handleClick(cell)}
              onKeyDown={(event) => handleKeyDown(event, cell)}
              onPointerDown={(event) => { pressed.current = event.pointerType === 'mouse' ? cell : null }}
            >
              {letters[cell]}
            </button>
          )
        })}
      </div>
      <div className='waffle-status'>
        <p aria-live='polite'>{message}</p>
        {!over && (
          <p className='waffle-key'>
            <span>Right place</span>
            <span className='key-near'>Right word, wrong place</span>
          </p>
        )}
        {over && (
          <button type='button' className='text-button' onClick={() => start(solved ? (index + 1) % PUZZLES.length : index)}>
            {solved ? 'Play another' : 'Try again'}
          </button>
        )}
      </div>
    </div>
  )
}

export default Waffle
