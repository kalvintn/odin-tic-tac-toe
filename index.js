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

    const initialize = (players) => {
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
                GameController.makeMove(i);
            });

            displayBoard.appendChild(cell);
        }

        updatePlayerLabels(players);
    }

    const updatePlayerLabels = (players) => {
        document.querySelector(".p1-name").innerHTML = "Player 1 Name: " + players.player1.name;
        document.querySelector(".p1-mark").innerHTML = "Mark: " + players.player1.marker;   
        document.querySelector(".p2-name").innerHTML = "Player 2 Name: " + players.player2.name;
        document.querySelector(".p2-mark").innerHTML = "Mark: " + players.player2.marker;
        console.log(players);
    }

    const updateBoard = () => {
        let gameBoard = GameBoard.getBoard();
        let cells = document.querySelectorAll(".cell");

        // Render display board from game board
        for(let i = 0; i < cells.length; i++){
            cells[i].innerHTML = gameBoard[i];
        }
    }

    return { initialize, updateBoard, updatePlayerLabels };
})();





// Control game logic, win condition, etc.
const GameController = (function (){
    let currentPlayer;
    let players = {};

    const initialize = (playerConfig) => {
        players = playerConfig;
        currentPlayer = players.player1;
    }

    const switchPlayer = () => {
        (currentPlayer == players.player1) ? currentPlayer = players.player2 : currentPlayer = players.player1;
    }

    const makeMove = (index) => {
        // Check for valid move
        if(!isGameOver()){
            // Player Move
            if(currentPlayer == players.player1){
                if(GameBoard.getCell(index) === ""){
                    GameBoard.setCell(index, currentPlayer.marker);
                }
                DisplayController.updateBoard();
                GameController.switchPlayer();
                if(players.player2.type == "computer"){
                    makeComputerMove(players);
                }
            }
            else {
                // Determine if player2 is human or computer
                if(players.player2.type == "human"){
                    if(GameBoard.getCell(index) === ""){
                        GameBoard.setCell(index, currentPlayer.marker);
                    }
                    DisplayController.updateBoard();
                    GameController.switchPlayer();
                } else if (players.player2.type == "computer"){
                    makeComputerMove(players);
                }
            }
        }

        if(isGameOver()){
            console.log("GAMEOVER");
        }
    }

    const makeComputerMove = (players) => {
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
                GameBoard.setCell(randomIndex, players.player2.marker);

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
const player1 = Player("Kalvin", "X", "human");
const player2 = Player("Computer", "🤖", "computer");
const players = {player1, player2};
GameController.initialize(players);
DisplayController.initialize(players);
DisplayController.updatePlayerLabels(players);


// Reset Game Button
let restartGameButton = document.querySelector(".restartGameButton");
restartGameButton.addEventListener("click", function() {
    GameBoard.resetBoard();
    const player1 = Player("Kalvin", "X", "human");
    const player2 = Player("Computer", "🤖", "computer");
    const players = {player1, player2};
    GameController.initialize(players);
    DisplayController.updateBoard();
    DisplayController.updatePlayerLabels(players);
});







/* Modal Controls */
var modal = document.querySelector("#myModal");
var openModalBtn = document.querySelector("#openModalButton");
var closeModalBtn = document.getElementsByClassName("close")[0];
var computerCheck = document.querySelector("#computerCheck");
var submit = document.querySelector(".submit");

// Modal interact buttons
openModalBtn.addEventListener("click", function() { modal.style.display = "block"; });
closeModalBtn.addEventListener("click", function() { modal.style.display = "none"; });
window.addEventListener("click", function(event) { if (event.target == modal) { modal.style.display = "none"; } });

// Submit handler, identify game type
submit.addEventListener("click", function(event) {
    event.preventDefault();
    let [ valid, gameType, inputs ] = handleSubmit();

    // Setup game based on game type
    if(valid){
        modal.style.display = "none";   // clear modal
        GameBoard.resetBoard();         // reset board
       
        // Prep players object for initialization
        let players = {};

        if(gameType == "computer"){
            let player1 = Player(inputs.name1, inputs.mark1, "human");
            let player2 = Player("Computer", "🤖", "computer");
            players = {player1, player2};
        } else if(gameType == "human"){
            let player1 = Player(inputs.name1, inputs.mark1, "human");
            let player2 = Player(inputs.name2, inputs.mark2, "human");
            players = {player1, player2};
        }

        DisplayController.updateBoard();
        GameController.initialize(players);
        DisplayController.updatePlayerLabels(players);
    }
})

// If computer opponent chosen, toggle Player 2 options
computerCheck.onclick = function() {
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



function handleSubmit(){
    // Validate Players and Marks
    let name1 = document.querySelector("#name1");
    let mark1 = document.querySelector("#mark1");
    let name2 = document.querySelector("#name2");
    let mark2 = document.querySelector("#mark2");
    let inputs = {name1:name1.value, mark1:mark1.value, name2:name2.value, mark2:mark2.value};
    let valid = false;
    let gameType = ""; // empty = invalid game setup

    // Two Humans Case
    if(name1.value && mark1.value && name2.value && mark2.value) {
        valid = true;
        gameType = "human";
    } 

    // Human-Computer Case
    if(name1.value && mark1.value && computerCheck.checked){
        valid = true;
        gameType = "computer";
    }

    return [ valid, gameType, inputs ];
}