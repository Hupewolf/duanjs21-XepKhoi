const game = {
    rows: 4,
    cols: 4,
    grid: [],
    draggingBlock: null,
    draggingShape: null
};

// Shape definitions
const SHAPES = {
    square: [
        [1,1],
        [1,1]
    ],
    "rect-h": [[1,1,1]],
    "rect-v": [
        [1],
        [1],
        [1]
    ]
};

// Init grid
for (let r = 0; r < game.rows; r++) {
    game.grid[r] = Array(game.cols).fill(0);
}

// Build board UI
const boards = document.getElementById("board");
for (let r = 0; r < game.rows; r++) {
    for (let c = 0; c < game.cols; c++) {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.dataset.row = r;
        cell.dataset.col = c;
        boards.appendChild(cell);
    }
}

// Drag start
document.addEventListener("dragstart", e => {
    if (!e.target.classList.contains("block")) return;
    game.draggingBlock = e.target;
    game.draggingShape = SHAPES[e.target.dataset.shape];
});

// Allow drop
boards.addEventListener("dragover", e => {
    e.preventDefault();
});

// Drop logic
boards.addEventListener("drop", e => {
    const cell = e.target.closest(".cell");
    if (!cell) return;

    const row = Number(cell.dataset.row);
    const col = Number(cell.dataset.col);

    if (!canPlace(game.draggingShape, row, col)) return;

    placeShape(game.draggingShape, row, col);
    render();

    game.draggingBlock.remove();
    game.draggingBlock = null;

    checkWin();
});

// Check placement
function canPlace(shape, row, col) {
    for (let r = 0; r < shape.length; r++) {
        for (let c = 0; c < shape[r].length; c++) {
            if (shape[r][c] === 1) {
                if (game.grid[row + r]?.[col + c] !== 0) {
                    return false;
                }
            }
        }
    }
    return true;
}

// Place shape
function placeShape(shape, row, col) {
    for (let r = 0; r < shape.length; r++) {
        for (let c = 0; c < shape[r].length; c++) {
            if (shape[r][c] === 1) {
                game.grid[row + r][col + c] = 1;
            }
        }
    }
}

// Render grid
function render() {
    document.querySelectorAll(".cell").forEach(cell => {
        const r = cell.dataset.row;
        const c = cell.dataset.col;
        cell.classList.toggle("filled", game.grid[r][c] === 1);
    });
}

// Win check
function checkWin() {
    const win = game.grid.flat().every(v => v === 1);
    if (win) {
        document.getElementById("status").textContent = "🎉 YOU WIN!";
    }
}