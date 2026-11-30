const gridContainer = document.getElementById("grid-container");

const board = Array.from({ length: 10 }, () => Array(10).fill(null));

for (var i = 0; i < 10; i++){
    for(var j = 0; j < 10; j++){
        const cell = document.createElement("div");
        cell.className = "cell";
        gridContainer.appendChild(cell);
        board[i][j] = cell;
    }
}