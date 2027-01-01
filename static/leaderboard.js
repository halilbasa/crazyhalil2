const boardContainer = document.getElementById("boardContainer");

async function getData(){
    
    const response = await fetch("./api/get_score");

    if(!response.ok){
        console.log(response.status);
    }else{
        const info = await response.json();
        let incroment = 0;
        let scores = Array.from({ length: info.length }, () => Array(2).fill(null));
        for(const row of info){
            scores[incroment][0] = row[0];
            scores[incroment][1] = row[1];

            //debug print
            console.log(scores[incroment][0]);
            console.log(scores[incroment][1]);
            
            incroment++;
            
        }
        for(let i = 0; i < scores.length-1; i++){
            for(let j = 0; j < scores.length-i-1; j++){
                if(scores[j][1] < scores[j+1][1]){
                    let temp1 = scores[j];
                    scores[j] = scores[j+1];
                    scores[j+1] = temp1;

                }
            }
        }

        for(let i = 0; i < scores.length; i++){

        
            const scoreContainer = document.createElement("div");
            scoreContainer.classList.add("score-container");

            boardContainer.appendChild(scoreContainer);

            const username = document.createElement("h4");
            username.classList.add("username");
            username.textContent = scores[i][0];


            const finalScore = document.createElement("h4");
            finalScore.classList.add("final-score");
            finalScore.textContent = scores[i][1];

            scoreContainer.appendChild(username);
            scoreContainer.appendChild(finalScore);
            boardContainer.appendChild(scoreContainer);
        }
        
    }

}

getData();
