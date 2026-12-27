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
let abortEvent = false;

const startGame = document.getElementById("start");
//deklaracija scorea
const score = document.getElementById("score");
//deklaracija pabla
const pablo = document.createElement("img");

//funkcija za reset ui
function resetUi() {
    gameStartedStatus = false;
    pabloIsPlaced = false;
    currentX = 0;
    currentY = 0;
    halilPablos = 0;
    pabloX = 0;
    pabloY = 0;
    joeX = 9;
    joeY = 9;
    joeSpeed = 500;
    joePablos = 0;
    score.textContent = halilPablos;
}



//spawnamo halila
const halil = document.createElement("img");
halil.src = "/static/img/halil.png";

//spawnamo joju
const jojo = document.createElement("img");
jojo.src = "/static/img/jojo.png";

//provjera pabla
function checkPablo(){
    if(pabloIsPlaced === false){
        return;
    }else {
        if(currentX === pabloX && currentY === pabloY){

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
            return true;

        }
    }
}



//dodata funkcija za dugme koje zapocinje igru
startGame.onclick = () => {
    if(startGame.textContent === "play again"){
        gridContainer.classList.replace("endscreen","grid-container");
    }
    abortEvent = false;
    gridContainer.innerHTML = " ";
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

        board[0][0].appendChild(halil);


        board[9][9].appendChild(jojo);

        //deklaracija funkcije za provjeru halila i joje te win/lose screena
        const controller = new AbortController();

        function winscreen() {
            //destruktor ploce
            gameStartedStatus = false;
            gridContainer.innerHTML = " ";
            controller.abort()
            abortEvent = true;

            gridContainer.classList.replace("grid-container","endscreen");
            startGame.textContent = "play again";

            const winText = document.createElement("h1");
            gridContainer.appendChild(winText);
            winText.id = "wintext";
            winText.textContent = "cestitamo pobjedili ste vas score je " + halilPablos;

            const usersName = document.createElement("input");
            usersName.id = "usersname";
            gridContainer.appendChild(usersName);

            const submitScore = document.createElement("button");
            submitScore.textContent = "sacuvajte rezultat";
            submitScore.id = "submitscore";
            gridContainer.appendChild(submitScore);

            async function sendScore(data) {
                try{
                    const response =  await fetch("./api/save_score", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(data),
                    });

                    if(!response.ok){
                        console.log("server error ", response.status);
                    }
                } catch (error){
                    console.log(error);
                }
            

            }

            //funkcija za submit score 
            submitScore.onclick = () => {
                gridContainer.innerHTML = " ";
                const Data = {
                    name: usersName.value,
                    score: halilPablos
                }
                resetUi();
                sendScore(Data);

            }

            
        }

        function losescreen(){
            //destruktor ploce
            gridContainer.innerHTML = " ";
            resetUi();
            controller.abort();
            abortEvent = true;
            const loseText = document.createElement("h1");
            loseText.textContent = "izgubili ste";
            loseText.id = "loseText";
            gridContainer.appendChild(loseText);
            gridContainer.classList.replace("grid-container","endscreen");
            startGame.textContent = "play again";

        }


        function halilJoeCheck(){
            if(currentX === joeX && currentY === joeY){
                if(halilPablos >= 5) {
                    winscreen();
                } else {
                    losescreen();
                }
            }
        }

        //deklaracija funkcija za evente
        function onW(){
            if(currentX > 0){
                currentX--;
                halilJoeCheck();
                checkPablo();
                board[currentX][currentY].appendChild(halil);
            }
        }
        function onA(){
            if(currentY > 0){
                currentY--;
                halilJoeCheck();
                checkPablo();
                board[currentX][currentY].appendChild(halil);
            }
        }
        function onS(){
            if(currentX < 9){
                currentX++;
                halilJoeCheck();
                checkPablo();
                board[currentX][currentY].appendChild(halil);
            }
        }
        function onD(){
            if(currentY < 9){
                currentY++;
                halilJoeCheck();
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
        },{signal: controller.signal});
        //funkcije za joe pokrete
        function joeUp(){
            if(joeX > 0){
                joeX--;
                halilJoeCheck();
                checkPabloJoe();
                board[joeX][joeY].appendChild(jojo);
            }            
        }

        function joeDown(){
            if(joeX < 9){
                joeX++;
                halilJoeCheck();
                checkPabloJoe();
                board[joeX][joeY].appendChild(jojo);
            }
        }

        function joeLeft(){
            if(joeY > 0){
                joeY--;
                halilJoeCheck();
                checkPabloJoe();
                board[joeX][joeY].appendChild(jojo);
            }
        }

        function joeRight(){
            if(joeY < 9){
                joeY++;
                halilJoeCheck();
                checkPabloJoe();
                board[joeX][joeY].appendChild(jojo);
            }
        }
        //joe pokreti
        const joeInterval = setInterval(() => {
            if(gameStartedStatus === true){
                function halilDirection(jojox,jojoy,halilx,halily){
                    let halilD = 0;
                    let temp1 = (jojox-halilx)**2;
                    let temp2 = (jojoy-halily)**2;
                    let temp3 = temp1 + temp2;
                    halilD = Math.sqrt(temp3);

                    return halilD;
                }
                function pabloDirection(jojox,jojoy,pablox,pabloy) {
                    let pabloD = 0;
                    let temp1 = (jojox-pablox)**2;
                    let temp2 = (jojoy-pabloy)**2;
                    let temp3 = temp1 + temp2;
                    pabloD = Math.sqrt(temp3);
                    return pabloD;
                }
                let pabD = 1000;
                let halD = halilDirection(joeX,joeY,currentX,currentY);
                if(pabloIsPlaced === true){
                    pabD = pabloDirection(joeX,joeY,pabloX,pabloY);
                }
                let dumbModeCheck = 0;
                if(halD < pabD){
                    dumbModeCheck = Math.floor(Math.random()*4);
                    
                    if(dumbModeCheck === 3){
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
                    }else{
                        if(currentX >=0 && joeX !=0 && halilDirection(joeX,joeY,currentX,currentY) > halilDirection(joeX-1,joeY,currentX,currentY)){
                            joeUp();
                        }else if(currentX <=9 && joeX !=9 && halilDirection(joeX,joeY,currentX,currentY) > halilDirection(joeX+1,joeY,currentX,currentY)){
                            joeDown();
                        }else if(currentY >=0 && joeX !=0 && halilDirection(joeX,joeY,currentX,currentY)> halilDirection(joeX,joeY-1,currentX,currentY)){
                            joeLeft();
                        }else if(currentY <=9 && joeY !=9 && halilDirection(joeX,joeY,currentX,currentY) > halilDirection(joeX,joeY+1,currentX,currentY)) {
                            joeRight();
                        }
                    }
                }else{
                    dumbModeCheck = Math.floor(Math.random()*4);
                    
                    if(dumbModeCheck === 3){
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
                    }else{
                        if(pabloX >=0 && joeX !=0 && pabloDirection(joeX,joeY,pabloX,pabloY) > pabloDirection(joeX-1,joeY,pabloX,pabloY)){
                            joeUp();
                        }else if(pabloX <=9 && joeX !=9 && pabloDirection(joeX,joeY,pabloX,pabloY) > pabloDirection(joeX+1,joeY,pabloX,pabloY)){
                            joeDown();
                        }else if(pabloY >=0 && joeX !=0 && pabloDirection(joeX,joeY,pabloX,pabloY)> pabloDirection(joeX,joeY-1,pabloX,pabloY)){
                            joeLeft();
                        }else if(pabloY <=9 && joeY !=9 && pabloDirection(joeX,joeY,pabloX,pabloY) > pabloDirection(joeX,joeY+1,pabloX,pabloY)) {
                            joeRight();
                        }
                    }
                }

                
            }
            if(abortEvent === true){
                clearInterval(joeInterval);
                return;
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

//leaderboard button
const leaderboard = document.getElementById("leaderboard");

leaderboard.onclick = () => {
    window.location.href = "/leaderboard";
};
