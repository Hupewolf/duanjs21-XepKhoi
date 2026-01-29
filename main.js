const board = document.querySelector(".board");
let draggingItem = null;

board.addEventListener("dragstart", e => {
    if (!e.target.classList.contains("card")) return;
    draggingItem = e.target;
    e.target.classList.add("dragging");
});

board.addEventListener("dragend", e => {
    e.target.classList.remove("dragging");
    draggingItem = null;
});

board.addEventListener("dragover", e => {
    e.preventDefault();
    const afterElement = getDragAfterElement(board, e.clientY);
    if (afterElement == null) {
        board.appendChild(draggingItem);
    } 
    else {
        board.insertBefore(draggingItem, afterElement);
    }
});

function getDragAfterElement(container, y) {
    const cards = [...container.querySelectorAll(".card:not(.dragging)")];
    let closest = null;
    let closestOffset = -Infinity;
    for (const card of cards) {
        const box = card.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closestOffset) {
            closestOffset = offset;
            closest = card;
        }
    }
    return closest;
}



