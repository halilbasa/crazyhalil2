const gridContainer = document.getElementById("grid-container");
let gameStartedStatus = false;
const board = Array.from({ length: 10 }, () => Array(10).fill(null));
let currentX = 0;
let currentY = 0;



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
        //spawnamo halila
        const halil = document.createElement("img");
        halil.src = "/static/img/halil.png";
        board[0][0].appendChild(halil);

        //spawnamo joju
        const jojo = document.createElement("img");
        jojo.src = "/static/img/jojo.png";
        board[9][9].appendChild(jojo);

        //deklaracija funkcija za evente
        function onW(){
            console.log("radi");
        }
        function onA(){
            console.log("radi");
        }
        function onS(){
            console.log("radi");
        }
        function onD(){
            console.log("radi");
        }

        //dodat event listener
        document.addEventListener("keydown",(event) =>{
            if(event.repeat) return;
            switch(event.code) {
                case "KeyW": onW(); break;
                case "KeyA": onA(); break;
                case "KeyS": onS(); break;
                case "KeyD": onD(); break;
            }
        });

    }
}
