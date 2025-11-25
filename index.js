// Initialize, manage board state
const GameBoard = (function (){
    let board = [];

    // Initialize, Reset
    const initialize = () => {
        board = Array(9).fill('q');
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
    const makeMove = (index, marker) => {
        board[index] = marker;
    }

    // Control of exposure (i.e. public/private methods)
    // Careful not to expose [board] directly
    return { initialize, resetBoard, getCell, getBoard, makeMove };
})();





// All facets related to visual display, updating, etc.
const DisplayController = (function (){
    let displayBoard = document.querySelector(".board");

    const renderBoard = () => {
        // Render display board from game board
        let gameBoard = GameBoard.getBoard();
        for(let i = 0; i < gameBoard.length; i++){
            let cell = document.createElement("div");
            cell.className = "cell";
            cell.innerHTML = gameBoard[i];
            displayBoard.appendChild(cell);
        }
    }

    return { renderBoard };
})();





// Control game logic, win condition, etc.
const GameController = (function (){

})();





// Player factory
const Player = (name, marker) => {
    return { name, marker };
}












// Function calls
// Calling a function:     Object.functionName(args);
GameBoard.initialize();
DisplayController.renderBoard();

Player("Human", "x");
Player("Computer", "o");