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
    let gameOver = false;

    const initialize = () => {
        players = [humanPlayer, computerPlayer];
        currentPlayer = players[0];
    }

    const switchPlayer = () => {
        (currentPlayer == players[0]) ? currentPlayer = players[1] : currentPlayer = players[0];
    }

    const makeMove = (index, marker) => {
        // Check for valid move
        if(!gameOver && GameBoard.getCell(index) === ""){
            // Player Move
            if(currentPlayer == players[0]){
                GameBoard.setCell(index, marker);
                
                // Control flow, update, checkwin
                GameController.switchPlayer();
                DisplayController.updateBoard();
                if(GameController.checkWin()){
                    gameOver = true;
                }
            }
            // Computer Move 
            if(currentPlayer == players[1]) {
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

                    // Control flow, update, checkwin
                    GameController.switchPlayer();
                    DisplayController.updateBoard();
                    if(GameController.checkWin()){
                        gameOver = true;
                    }
                }, 750);
            }

         
        }
    }


    const checkWin = () => {
        let winPatterns = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
        let board = GameBoard.getBoard();

        for(let i = 0; i < winPatterns.length; i++){
            let [a, b, c] = winPatterns[i]; // useful subarray for each row
            if(board[a] !== '' && board[a] == board[b] && board[b] == board[c]){
                console.log("WIN");
            }
        }
    }

    return { initialize, switchPlayer, makeMove, checkWin };
})();





// Player factory
const Player = (name, marker) => {
    return { name, marker };
}












// Function calls
// Calling a function:     Object.functionName(args);

GameBoard.initialize();

const humanPlayer = Player("Human", "X");
const computerPlayer = Player("Computer", "O");

GameController.initialize();
DisplayController.initialize();



// Simulate Moves

