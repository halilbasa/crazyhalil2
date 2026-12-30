const boardContainer = document.getElementById("boardContainer");

async function getData(){
    
    const response = await fetch("./api/get_score");

    if(!response.ok){
        console.log(response.status);
    }else{
        const info = await response.json()
        for(const i of info){
            const name = i[0];
            const score = i[1];

            const scoreContainer = document.createElement("div");
            scoreContainer.classList.add("score-container");

            boardContainer.appendChild(scoreContainer);

            const username = document.createElement("h4");
            username.classList.add("username");
            username.textContent = name;


            const finalScore = document.createElement("h4");
            finalScore.classList.add("final-score");
            finalScore.textContent = score;

            scoreContainer.appendChild(username);
            scoreContainer.appendChild(finalScore);
        }
         
    }

}

getData();