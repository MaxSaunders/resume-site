// A waffle board is a 5x5 grid with four holes. Three words read across
// (rows 0, 2, 4) and three read down (columns 0, 2, 4).
export const PUZZLES = [
  { across: ['REACT', 'STATE', 'TITLE'], down: ['RESET', 'AWAIT', 'THEME'] },
  { across: ['ADMIN', 'ERROR', 'THEME'], down: ['AGENT', 'MERGE', 'NERVE'] },
  { across: ['REPOS', 'ARRAY', 'THEME'], down: ['REACT', 'PARSE', 'STYLE'] },
]

export const SCRAMBLE_SWAPS = 8
export const ALLOWED_SWAPS = 13

export const isHole = (cell) => Math.floor(cell / 5) % 2 === 1 && (cell % 5) % 2 === 1
export const CELLS = [...Array(25).keys()].filter((cell) => !isHole(cell))

const LINES = [0, 2, 4].flatMap((n) => [
  [0, 1, 2, 3, 4].map((i) => n * 5 + i),
  [0, 1, 2, 3, 4].map((i) => i * 5 + n),
])

export const solve = ({ across, down }) => {
  const letters = Array(25).fill(null)
  ;[0, 2, 4].forEach((n, w) => {
    for (let i = 0; i < 5; i++) {
      letters[n * 5 + i] = across[w][i]
      letters[i * 5 + n] = down[w][i]
    }
  })
  return letters
}

export const swap = (letters, a, b) => {
  const next = [...letters]
  ;[next[a], next[b]] = [next[b], next[a]]
  return next
}

// Swaps disjoint pairs of differing letters, so every board can be solved in
// SCRAMBLE_SWAPS moves or fewer.
export const scramble = (solution, random = Math.random) => {
  const pool = [...CELLS]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  let letters = solution
  let made = 0
  while (made < SCRAMBLE_SWAPS && pool.length > 1) {
    const a = pool.pop()
    const at = pool.findIndex((b) => solution[b] !== solution[a])
    if (at === -1) continue
    letters = swap(letters, a, pool.splice(at, 1)[0])
    made++
  }
  return letters
}

// 'right': correct place. 'near': belongs elsewhere in one of this cell's words.
export const cellStatus = (letters, solution, cell) => {
  if (letters[cell] === solution[cell]) return 'right'
  const near = LINES.filter((line) => line.includes(cell)).some((line) => {
    const open = line.filter((c) => letters[c] !== solution[c])
    const wanted = open.filter((c) => solution[c] === letters[cell]).length
    const earlier = open.filter((c) => c < cell && letters[c] === letters[cell]).length
    return earlier < wanted
  })
  return near ? 'near' : 'wrong'
}
