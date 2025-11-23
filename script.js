let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let vsAI = false;

const statusText = document.getElementById("status");
const cells = document.querySelectorAll(".cell");
const restartBtn = document.getElementById("restart");
const aiBtn = document.getElementById("aiBtn");

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function handleCellClick(e){
    const index = e.target.getAttribute("data-index");
    if(board[index] !== "" || !gameActive) return;

    makeMove(index, currentPlayer);

    if(vsAI && gameActive){
        setTimeout(computerMove, 500);
    }
}

function makeMove(index, player){
    board[index] = player;
    cells[index].textContent = player;

    if(checkWinner()){
        statusText.textContent = `Player ${player} Wins!`;
        gameActive = false;
        return;
    }

    if(board.every(cell => cell !== "")){
        statusText.textContent = "It's a Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    if(!vsAI || currentPlayer === "X"){
        statusText.textContent = `Player ${currentPlayer}'s Turn`;
    }
}

function checkWinner(){
    return winPatterns.some(pattern => {
        const [a,b,c] = pattern;
        return board[a] && board[a] === board[b] && board[a] === board[c];
    });
}

function computerMove(){
    if(!gameActive) return;

    let emptyCells = board.map((val, i) => val === "" ? i : null).filter(i => i !== null);
    let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];

    makeMove(randomIndex, "O");
}

function restartGame(){
    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    currentPlayer = "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
    cells.forEach(cell => cell.textContent = "");
    vsAI = false;
}

function enableAI(){
    restartGame();
    vsAI = true;
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

// Event listeners
cells.forEach(cell => cell.addEventListener("click", handleCellClick));
restartBtn.addEventListener("click", restartGame);
aiBtn.addEventListener("click", enableAI);

// Initialize
statusText.textContent = `Player ${currentPlayer}'s Turn`;
