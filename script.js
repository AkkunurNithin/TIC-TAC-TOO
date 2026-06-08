const form = document.getElementById("form");
const gameContainer = document.getElementById("game-container");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    const player1 =
        document.getElementById("player1-name").value;

    const player2 =
        document.getElementById("player2-name").value;

    document.getElementById("start-screen").style.display="none";

    gameContainer.innerHTML = `
        <h1>TIC TAC TOE</h1>

        <h2 id="status"></h2>

        <div class="board">
            <div class="cell"></div>
            <div class="cell"></div>
            <div class="cell"></div>
            <div class="cell"></div>
            <div class="cell"></div>
            <div class="cell"></div>
            <div class="cell"></div>
            <div class="cell"></div>
            <div class="cell"></div>
        </div>

        <button id="restart">
            Restart Game
        </button>
    `;

    const cells = document.querySelectorAll(".cell");
    const status = document.getElementById("status");
    const restartBtn = document.getElementById("restart");

    let currentPlayer = "X";
    let gameOver = false;

    status.textContent =
        `${player1}'s Turn (X)`;

    const winPatterns = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ];

    function checkWinner(){

        for(let pattern of winPatterns){

            const [a,b,c] = pattern;

            if(
                cells[a].textContent &&
                cells[a].textContent === cells[b].textContent &&
                cells[b].textContent === cells[c].textContent
            ){

                cells[a].classList.add("winner");
                cells[b].classList.add("winner");
                cells[c].classList.add("winner");

                return true;
            }
        }

        return false;
    }

    cells.forEach(cell=>{

        cell.addEventListener("click",()=>{

            if(gameOver || cell.textContent){
                return;
            }

            cell.textContent = currentPlayer;

            if(checkWinner()){

                const winnerName =
                    currentPlayer === "X"
                    ? player1
                    : player2;

                status.textContent =
                    `🎉 ${winnerName} Wins!`;

                gameOver = true;
                return;
            }

            const draw = [...cells].every(
                cell => cell.textContent !== ""
            );

            if(draw){
                status.textContent =
                    "🤝 Match Draw!";
                gameOver = true;
                return;
            }

            currentPlayer =
                currentPlayer === "X"
                ? "O"
                : "X";

            status.textContent =
                currentPlayer === "X"
                ? `${player1}'s Turn (X)`
                : `${player2}'s Turn (O)`;
        });

    });

    restartBtn.addEventListener("click",()=>{

        cells.forEach(cell=>{
            cell.textContent = "";
            cell.classList.remove("winner");
        });

        currentPlayer = "X";
        gameOver = false;

        status.textContent =
            `${player1}'s Turn (X)`;
    });

});