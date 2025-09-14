import { useState } from "react"



export function GameBoard({onSelectSquare , board}){
    


    // const [gameBoard , setGameBoard] = useState(initialGameBoard);

    // function handleClick(rowIndex , colIndex){

    //     setGameBoard((previousGameBoard)=>{
    //         const updatedGameBoard = [...previousGameBoard.map((innerArray)=>[...innerArray])];
    //         updatedGameBoard[rowIndex][colIndex] =symbolePlayer
    //         return updatedGameBoard
    //     })

    //     onSelect();
    // }




    return (
        <ol id="game-board">
            {board.map((row,rowIndex)=>(
                <li key={rowIndex}>
                    <ol>
                        {row.map((playerSymbol , colIndex)=>(
                            <li key={colIndex}>
                                <button onClick={()=>onSelectSquare(rowIndex , colIndex)} disabled={playerSymbol!==null} >{playerSymbol}</button>
                            </li>
                        ))}
                    </ol>
                </li>
            ))}
        </ol>

    )
}