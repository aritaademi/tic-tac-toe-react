export default function Log({turns}){
    return (
        <ol id="log">
            {turns.map((turn) => <li key={`${turn.square.row} ${turn.square.col}`}>{turn.player} selected {turn.square.row},{turn.square.col}</li>)}
        </ol>
    );

    // return (
    //     <ol id="log">
    //       {turns.map((turn, index) => (
    //         <li key={index}>
    //           {turn.player} selected {turn.square.row},{turn.square.col}
    //         </li>
    //       ))}
    //     </ol>
    // );
}