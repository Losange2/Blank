const size = 21;
const board = document.querySelector('#maze-board');
const status = document.querySelector('#maze-status');
const goal = { x: size - 2, y: size - 2 };
let player = { x: 1, y: 1 };

function createMaze() {
  const cells = Array.from({ length: size }, () => Array(size).fill(1));
  const stack = [{ x: 1, y: 1 }];
  cells[1][1] = 0;
  while (stack.length) {
    const current = stack[stack.length - 1];
    const options = [[0, -2], [2, 0], [0, 2], [-2, 0]]
      .map(([dx, dy]) => ({ x: current.x + dx, y: current.y + dy, dx, dy }))
      .filter(next => next.x > 0 && next.x < size - 1 && next.y > 0 && next.y < size - 1 && cells[next.y][next.x] === 1);
    if (!options.length) {
      stack.pop();
      continue;
    }
    const next = options[Math.floor(Math.random() * options.length)];
    cells[current.y + next.dy / 2][current.x + next.dx / 2] = 0;
    cells[next.y][next.x] = 0;
    stack.push({ x: next.x, y: next.y });
  }
  return cells;
}

const maze = createMaze();
function renderMaze() {
  board.replaceChildren();
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const cell = document.createElement('span');
      cell.className = `maze-cell ${maze[y][x] ? 'is-wall' : 'is-floor'}`;
      cell.setAttribute('role', 'gridcell');
      if (x === player.x && y === player.y) {
        cell.classList.add('is-player');
        cell.textContent = '🧍';
        cell.setAttribute('aria-label', 'Votre position');
      } else if (x === goal.x && y === goal.y) {
        cell.classList.add('is-exit');
        cell.textContent = '🏁';
        cell.setAttribute('aria-label', 'Sortie du labyrinthe');
      } else {
        cell.setAttribute('aria-hidden', 'true');
      }
      board.append(cell);
    }
  }
}

function move(direction) {
  const delta = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[direction];
  if (!delta) return;
  const x = player.x + delta[0];
  const y = player.y + delta[1];
  if (maze[y]?.[x] !== 0) return;
  player = { x, y };
  if (x === goal.x && y === goal.y) status.textContent = 'Bravo, tu as trouvé la sortie du labyrinthe !';
  renderMaze();
}

document.addEventListener('keydown', event => {
  const direction = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[event.key];
  if (!direction) return;
  event.preventDefault();
  move(direction);
});

document.querySelectorAll('[data-maze-move]').forEach(button => {
  button.addEventListener('click', () => move(button.dataset.mazeMove));
});

renderMaze();
