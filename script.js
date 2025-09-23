let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.getElementById("msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const resetBtn = document.querySelector("#reset-btn");

resetBtn.addEventListener("click", () => {
    const confirmReset = confirm("Are you sure you want to reset the scores?");
    if (confirmReset) {
        userScore = 0;
        compScore = 0;
        userScorePara.innerText = userScore;
        compScorePara.innerText = compScore;
        msg.innerText = "Scores have been reset. Play again!";
        msg.style.backgroundColor = "#1e293b";
    } else {
        return;
    }
});



userScorePara.innerText = `${userScore}`;
compScorePara.innerText = `${compScore}`;

const drawGame = () => {
    console.log("It is a draw.");
    msg.innerText = "It is a draw.";
    msg.style.backgroundColor = "#64748b";
}

const showWinner = (userWin, userChoice, CompChoice) => {
    if (userWin) {
        console.log("Congrats! You win!");
        if ( userChoice === "scissors" ){
            msg.innerText = `You have won! Your ${userChoice} beat ${CompChoice}.`;
            msg.style.backgroundColor = "#16a34a";
            userScore++;
            userScorePara.innerText = `${userScore}`;
        }
        else {
            msg.innerText = `You have won! Your ${userChoice} beats ${CompChoice}.`;
            msg.style.backgroundColor = "#16a34a";
            userScore++;
            userScorePara.innerText = `${userScore}`;
        }
    }

    else {
        console.log("Oh! You have lost!");
        if ( CompChoice === "scissors" ){
            msg.innerText = `You have lost. Computer's ${CompChoice} beat ${userChoice} .`;
            msg.style.backgroundColor = "#dc2626";
            compScore++;
            compScorePara.innerText = `${compScore}`;
        }
        else {
            msg.innerText = `You have lost. Computer's ${CompChoice} beats ${userChoice}.`;
            msg.style.backgroundColor = "#dc2626";
            compScore++;
            compScorePara.innerText = `${compScore}`;
        }
    }
}


const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3); 
    return options[randIdx];
}

const playGame = (userChoice) => {
    console.log("user choice = ", userChoice);
    // Generate computer choice
    const CompChoice = genCompChoice();
    console.log("comp choice = ", CompChoice);
    
    if ( CompChoice === userChoice ){
        drawGame();
    }

    else {
        let userWin = true;
        if ( userChoice === "rock" )
        {
            userWin = CompChoice === "paper" ? false : true;
        }

        else if ( userChoice === "scissors" )
        {
            userWin = CompChoice === "rock" ? false : true;
        }

        else
        {
            userWin = CompChoice === "scissors" ? false : true;
        }
        showWinner(userWin, userChoice, CompChoice);
    }
}

choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})