const gridContainer = document.getElementById("grid-container");
let gameStartedStatus = false;
const board = Array.from({ length: 10 }, () => Array(10).fill(null));



const startGame = document.getElementById("start");

startGame.onclick = () => {
    if(gameStartedStatus === false){
        gameStartedStatus = true;
        for (var i = 0; i < 10; i++){
            for(var j = 0; j < 10; j++){
                const cell = document.createElement("div");
                cell.className = "cell";
                gridContainer.appendChild(cell);
                board[i][j] = cell;
            }
        }
    }
}
