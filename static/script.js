const gridContainer = document.getElementById("grid-container");
let gameStartedStatus = false;
let pabloIsPlaced = false;
const board = Array.from({ length: 10 }, () => Array(10).fill(null));
let currentX = 0;
let currentY = 0;
let halilPablos = 0;
let pabloX = 0;
let pabloY = 0;
let joeX = 9;
let joeY = 9;
let joeSpeed = 500;

const startGame = document.getElementById("start");
//deklaracija scorea
const score = document.getElementById("score");
//deklaracija pabla
const pablo = document.createElement("img");
//provjera pabla
function checkPablo(){
    if(currentX === pabloX && currentY === pabloY){
        halilPablos++;
        pablo.remove();
        pabloIsPlaced = false;
        score.innerText = "score " + halilPablos;

    }
}
//dodata funkcija za dugme koje zapocinje igru
startGame.onclick = () => {
    if(gameStartedStatus === false){
        //inicijalizacija igre
        gameStartedStatus = true;
        //konstrukcija ploce
        for (let i = 0; i < 10; i++){
            for(let j = 0; j < 10; j++){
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
            if(currentX > 0){
                currentX--;
                checkPablo();
                board[currentX][currentY].appendChild(halil);
            }
        }
        function onA(){
            if(currentY > 0){
                currentY--;
                checkPablo();
                board[currentX][currentY].appendChild(halil);
            }
        }
        function onS(){
            if(currentX < 9){
                currentX++;
                checkPablo();
                board[currentX][currentY].appendChild(halil);
            }
        }
        function onD(){
            if(currentY < 9){
                currentY++;
                checkPablo();
                board[currentX][currentY].appendChild(halil);
            }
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
        //funkcije za joe pokrete
        function joeUp(){
            if(joeX > 0){
                joeX--;
                board[joeX][joeY].appendChild(jojo);
            }
        }

        function joeDown(){
            if(joeX < 9){
                joeX++;
                board[joeX][joeY].appendChild(jojo);
            }
        }

        function joeLeft(){
            if(joeY > 0){
                joeY--;
                board[joeX][joeY].appendChild(jojo);
            }
        }

        function joeRight(){
            if(joeY < 9){
                joeY++;
                board[joeX][joeY].appendChild(jojo);
            }
        }
        //joe pokreti
        setInterval(() => {
            if(gameStartedStatus === true){
                let direction = Math.floor(Math.random()*4);
                switch(direction) {
                    case 0: 
                        joeUp();
                        break;
                    case 1: 
                        joeDown();
                        break;
                    case 2: 
                        joeLeft();
                        break;
                    case 3: 
                        joeRight();
                        break;
                }
            }   
        },joeSpeed);

    }
}

//spawnamo pablo
setInterval(() => {
    if(gameStartedStatus === true && pabloIsPlaced === false){
        pablo.src = "/static/img/pablo.png";
        //nepoznata petlja za spawnanje pabla
        for(let i = 0; i < 10; i++){
            for(let j = 0;j < 10; j++){
                pabloX = Math.floor(Math.random()*10);
                pabloY = Math.floor(Math.random()*10);
                if((currentX === pabloX && currentY === pabloY)||(joeX === pabloX && joeY === pabloY)){
                    continue;
                }else{
                    board[pabloX][pabloY].appendChild(pablo);
                    pabloIsPlaced = true;
                    break;
                }
            }
        }
        

    }
},10000);
