

// const initialGameBoard = [
//     [null, null,null],
//     [null,null,null],
//     [null,null,null]
// ];

// export default function GameBoard({onSelectSquare, turns}){

//      // Create a new game board from turns, ensuring no mutation of initialGameBoard
//     let gameBoard = initialGameBoard.map(row => row.slice()); // Deep copy of the initial board

//     // Update the gameBoard based on the turns
//     for (const turn of turns) {
//         const { square, player } = turn;
//         const { row, col } = square;
//         gameBoard[row][col] = player;
//     }

//     // const [gameBoard, setGameBoard] = useState(initialGameBoard);

//     // function handleSelectSquare(rowIndex, colIndex){
//     //     setGameBoard((prevGameBoard) => {
//     //         const updatedBoard = [...prevGameBoard.map((innerArray) => [...innerArray])];
//     //         updatedBoard[rowIndex][colIndex] = activePlayerSymbol;
//     //         return updatedBoard;
//     //     });

//     //     onSelectSquare();
//     // }

//     return(
//         <ol id="game-board">
//             {gameBoard.map((row, rowIndex) => <li key={rowIndex}>
//                 <ol>
//                     {row.map((playerSymbol, colIndex) =>
//                          <li key={colIndex}>
//                             <button onClick={() => onSelectSquare(rowIndex,colIndex)}>{playerSymbol}</button></li>)}
//                 </ol>
//             </li>)}

//         </ol>
//     );
// }


// We need to dynamically calculate the game board based on `turns`

  
export default function GameBoard({ onSelectSquare, board }) {

  
    return (
      <ol id="game-board">
        {board.map((row, rowIndex) => (
          <li key={rowIndex}>
            <ol>
              {row.map((playerSymbol, colIndex) => (
                <li key={colIndex}>
                  <button onClick={() => onSelectSquare(rowIndex, colIndex)} disabled={playerSymbol !== null}>
                    {playerSymbol || ""}
                  </button>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    );
  }
  