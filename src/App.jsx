import { Player } from "./components/Player"
import { GameBoard } from "./components/GameBoard"
import { Log } from "./components/Log";
import { GameOver } from "./components/GameOver";
import { WINNING_COMBINATIONS } from "./winning_combinations";
import { useState } from "react"


const PLAYERS = {
    X : "Player 1",
    O : "Player 2"
  };

const INITIAL_GAME_BOARD=[
    [null , null , null],
    [null ,null,null],
    [null,null,null]
]


function setActivePlayer(gameTurns){
   let playerSymbol = "X";
      if(gameTurns.length > 0 && gameTurns[0].player ==="X"){
        playerSymbol="O" ;
      }
    
    
      return playerSymbol;
}

function deriveGameBoard(gameTurns){
      let gameBoard = [...INITIAL_GAME_BOARD.map((innerArray=>[...innerArray]))]
    for(const turn of gameTurns){
        gameBoard[turn.square.row][turn.square.col] = turn.player;
        
    }
    return gameBoard;
}

function deriveWinner(gameBoard , players){
      let winner = null

    for(const combination of WINNING_COMBINATIONS){
      let firstSquare = gameBoard[combination[0].row][combination[0].column]
      let secondSquare = gameBoard[combination[1].row][combination[1].column]
      let thirdSquare = gameBoard[combination[2].row][combination[2].column]

    if(firstSquare && firstSquare === secondSquare && firstSquare === thirdSquare){
        winner = players[firstSquare];
    }
      
    }
    return winner;

}


function App() {
  
  const [gameTurns , setGameTurns] = useState([]);
  const[players , setPlayers] = useState(PLAYERS);


    const gameBoard = deriveGameBoard(gameTurns);

    const winner = deriveWinner(gameBoard,players);

    const hasDraw = gameTurns.length ===9 && !winner;

    const activePlayer = setActivePlayer(gameTurns);


  function handleSelectSquare(rowIndex , colIndex){
    setGameTurns((prevTurns)=>{
      const playerSymbol = setActivePlayer(prevTurns)
      
      const updatedTurns=[
        {square : {row : rowIndex , col : colIndex} , player : playerSymbol }, ...prevTurns 
      ];
      return updatedTurns;
    })
  }

  function handleRematch(){
    setGameTurns([])
  }

  function handleChangePlayerName(symbol , name){
    setPlayers(prevValue=>{
      return {...prevValue , [symbol] : name};
    })
  }
  
  console.log(players)
  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player name = {PLAYERS.X} symbol="X" isActive = {activePlayer==="X"} onChangeName={handleChangePlayerName}/>
          <Player name = {PLAYERS.O} symbol="O" isActive = {activePlayer==="O"} onChangeName={handleChangePlayerName}/>
        </ol>
        {(winner || hasDraw ) && <GameOver winner={winner} onRematch={handleRematch}/>}
        <GameBoard onSelectSquare={handleSelectSquare} board={gameBoard}/>
      </div>
      <Log turns={gameTurns}/>
    </main>
    
  )
}

export default App
