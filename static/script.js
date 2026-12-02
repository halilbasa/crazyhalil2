const gridContainer = document.getElementById("grid-container");
let gameStartedStatus = false;
const board = Array.from({ length: 10 }, () => Array(10).fill(null));



const startGame = document.getElementById("start");
//dodata funkcija za dugme koje zapocinje igru
startGame.onclick = () => {
    if(gameStartedStatus === false){
        //inicijalizacija igre
        gameStartedStatus = true;
        //konstrukcija ploce
        for (var i = 0; i < 10; i++){
            for(var j = 0; j < 10; j++){
                const cell = document.createElement("div");
                cell.className = "cell";
                gridContainer.appendChild(cell);
                board[i][j] = cell;
            }
        }
        //dodat event listener
        document.addEventListener("keydown",(event) =>{
            if(event.repeat) return;
            switch(event.code) {
                case "KeyW": return;
                case "KeyA": return;
                case "KeyS": return;
                case "KeyD": return;
            }
        });

    }
}
