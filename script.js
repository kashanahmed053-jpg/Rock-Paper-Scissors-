let currentPlayer = 1;

let player1Choice = "";
let player2Choice = "";

function playGame(choice){

    if(currentPlayer === 1){

        player1Choice = choice;

        document.getElementById("result").innerHTML =
        "Player 1 selected. Now Player 2 turn.";

        currentPlayer = 2;
    }

    else{

        player2Choice = choice;

        document.getElementById("playerChoice").innerHTML =
        "Player 1: " + player1Choice;

        document.getElementById("computerChoice").innerHTML =
        "Player 2: " + player2Choice;

        let result = "";

        if(player1Choice === player2Choice){
            result = "Match Draw!";
        }

        else if(
            (player1Choice === "Rock" && player2Choice === "Scissors") ||
            (player1Choice === "Paper" && player2Choice === "Rock") ||
            (player1Choice === "Scissors" && player2Choice === "Paper")
        ){
            result = "Player 1 Wins!";
        }

        else{
            result = "Player 2 Wins!";
        }

        document.getElementById("result").innerHTML = result;

        currentPlayer = 1;
    }
}