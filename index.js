// Set up board, board state, etc.
const GameBoard = (function (){
    let board = [];

    const initialize = () => {
        // Use 2D array structure for labeling
        
    }

    // Control of exposure (i.e. public/private methods)
    return { board, initialize };
})();







// Control game logic, win condition, etc.
const GameController = (function (){

})();







// Player factory
const Player = (name, marker) => {
    return { name, marker };
}



// All facets related to visual display, updating, etc.
const DisplayController = (function (){
    let board = document.querySelector(".board");



})();





// Function calls
// Calling a function:     Object.functionName(args);
GameBoard.initialize();
