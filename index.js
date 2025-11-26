// Initialize, manage board[] state
const GameBoard = (function (){
    let board = [];

    // Initialize, Reset
    const initialize = () => {
        board = Array(9).fill('');
    }
    const resetBoard = () => {
        board = Array(9).fill('');
    }

    // Getters
    const getCell = (index) => {
        return board[index];
    }
    const getBoard = () => {
        return [...board];
    }

    // Setters
    const setCell = (index, marker) => {
        board[index] = marker;
    }

    // Control of exposure (i.e. public/private methods)
    // Careful not to expose [board] directly
    return { initialize, resetBoard, getCell, getBoard, setCell };
})();





// All facets related to visual display, updating, etc.
const DisplayController = (function (){

    const initialize = () => {
        let displayBoard = document.querySelector(".board");
        let gameBoard = GameBoard.getBoard();

        // Render display board from game board
        for(let i = 0; i < gameBoard.length; i++){
            let cell = document.createElement("div");
            cell.className = "cell";
            cell.dataset.index = i;
            cell.innerHTML = gameBoard[i];

            // User click event handler
            cell.addEventListener("click", () => {
                GameController.makeMove(i, humanPlayer.marker);
            });

            displayBoard.appendChild(cell);
        }
    }

    const updateBoard = () => {
        let gameBoard = GameBoard.getBoard();
        let cells = document.querySelectorAll(".cell");

        // Render display board from game board
        for(let i = 0; i < cells.length; i++){
            cells[i].innerHTML = gameBoard[i];
        }
    }

    return { initialize, updateBoard };
})();





// Control game logic, win condition, etc.
const GameController = (function (){
    let currentPlayer;
    let players = [];

    const initialize = () => {
        players = [humanPlayer, computerPlayer];
        currentPlayer = players[0];
    }

    const switchPlayer = () => {
        (currentPlayer == players[0]) ? currentPlayer = players[1] : currentPlayer = players[0];
    }

    const makeMove = (index, marker) => {
        // Check for valid move
        if(!isGameOver()){
            // Player Move
            if(currentPlayer == players[0]){
                if(GameBoard.getCell(index) === ""){
                    GameBoard.setCell(index, marker);
                }
                DisplayController.updateBoard();
                GameController.switchPlayer();
                makeComputerMove();
            }
            else {
                makeComputerMove();
            }
        }

        if(isGameOver()){
            console.log("GAMEOVER");
        }
    }

    const makeComputerMove = () => {
        if(!isGameOver()) {
            setTimeout(() => { // delay
                // Generate a random available index
                let gameBoard = GameBoard.getBoard();
                let emptyCells = [];
                for(let i = 0; i < gameBoard.length; i++){
                    if(gameBoard[i] === ""){
                        emptyCells.push(i);
                    }
                }
                // Assign computer marker
                let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
                GameBoard.setCell(randomIndex, computerPlayer.marker);

                DisplayController.updateBoard();
                GameController.switchPlayer();
            }, 750);
        }
    }

    const isGameOver = () => {
        let winPatterns = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
        let board = GameBoard.getBoard();

        // Check for a winning pattern
        for(let i = 0; i < winPatterns.length; i++){
            let [a, b, c] = winPatterns[i]; // useful subarray for each row
            if(board[a] !== '' && board[a] == board[b] && board[b] == board[c]){
                return true;
            }
        }

        // Check for all squares filled (no winning pattern)
        for(let i = 0; i < board.length; i++){
            if(board[i] === ''){
                return false;
            }
        }

        // Case: No winning pattern, all squares filled, thus game over in draw
        return true;
    }

    return { initialize, switchPlayer, makeMove, isGameOver };
})();





// Player factory
const Player = (name, marker, type) => {
    return { name, marker, type };
}












// Function calls
// Calling a function:     Object.functionName(args);

GameBoard.initialize();

const humanPlayer = Player("Kalvin", "X", "human");
const computerPlayer = Player("Computer", "O", "computer");

GameController.initialize();
DisplayController.initialize();



/* Modal Controls */
var modal = document.querySelector("#myModal");
var btn = document.querySelector("#openModalButton");
var span = document.getElementsByClassName("close")[0];
var computerCheck = document.querySelector("#computerCheck");
var submit = document.querySelector(".submit");

btn.onclick = function() {
  modal.style.display = "block";
}
span.onclick = function() {
  modal.style.display = "none";
}
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}
submit.addEventListener("click", function(event) {
    event.preventDefault();

    // Validate Players and Marks
    let name1 = document.querySelector("#name1");
    let mark1 = document.querySelector("#mark1");
    let name2 = document.querySelector("#name2");
    let mark2 = document.querySelector("#mark2");
    let valid = false;

    if((name1.value && mark1.value) && ((name2.value && mark2.value) || (computerCheck.checked))) {
        valid = true;
    } 

    console.log(valid);
    
})
computerCheck.onclick = function() {
    // If computer opponent chosen, disable Player 2 options
    if(computerCheck.checked){
        document.querySelector("#name2").disabled = true;
        document.querySelector("#name2").value = "";
        document.querySelector("#mark2").disabled = true;
        document.querySelector("#mark2").value = "";
    } else {
        document.querySelector("#name2").disabled = false;
        document.querySelector("#mark2").disabled = false;
    }
}