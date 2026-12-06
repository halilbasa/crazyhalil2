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
let joePablos = 0;

const startGame = document.getElementById("start");
//deklaracija scorea
const score = document.getElementById("score");
//deklaracija pabla
const pablo = document.createElement("img");

//funkcija za reset ui
function resetUi() {
    currentX = 0;
    currentY = 0;
    halilPablos = 0;
    pabloX = 0;
    pabloY = 0;
    joeX = 9;
    joeY = 9;
    joeSpeed = 500;
    joePablos = 0;
}


//provjera pabla
function checkPablo(){
    if(pabloIsPlaced === false){
        return;
    }else {
        if(currentX === pabloX && currentY === pabloY){
            console.log("halil tick");
            halilPablos++;
            pablo.remove();
            pabloIsPlaced = false;
            score.innerText = "score " + halilPablos;
            if(joePablos > 0){
                joePablos--;
                joeSpeed = joeSpeed + 20;
            }

        }
    }
}

//provjera pabla za joju
function checkPabloJoe(){
    if(pabloIsPlaced === false){ 
        return;
    } else {
        if(joeX === pabloX && joeY === pabloY){
            console.log("joe tick");
            if(halilPablos > 0){
                halilPablos--;
                score.innerText = "score " + halilPablos;
            }
            joePablos++;
            pablo.remove();
            pabloIsPlaced = false;
            if(joeSpeed > 250) {
                joeSpeed = joeSpeed - 20;
            }
        

        }
    }
}

//deklaracija funkcije za provjeru halila i joje te win/lose screena
function winscreen() {
    console.log("win");
}

function losescreen(){
    console.log("loss")
}


function halilJoeCheck(){
    if(currentX === joeX && currentY === joeY){
        if(halilPablos >= 40) {
            winscreen();
        } else {
            losescreen();
        }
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
                checkPabloJoe();
                board[joeX][joeY].appendChild(jojo);
            }
        }

        function joeDown(){
            if(joeX < 9){
                joeX++;
                checkPabloJoe();
                board[joeX][joeY].appendChild(jojo);
            }
        }

        function joeLeft(){
            if(joeY > 0){
                joeY--;
                checkPabloJoe()
                board[joeX][joeY].appendChild(jojo);
            }
        }

        function joeRight(){
            if(joeY < 9){
                joeY++;
                checkPabloJoe();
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
