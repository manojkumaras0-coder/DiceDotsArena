import React from 'react'
import GameBoard from './components/GameBoard'
import Dice from './components/Dice'
import useGameLogic from './hooks/useGameLogic'

function App() {
  const {
    gridSize,
    lines,
    boxes,
    currentPlayer,
    scores,
    diceValue,
    movesLeft,
    winner,
    rollDice,
    drawLine
  } = useGameLogic(6) // Default 6x6

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white shadow-sm p-4 text-center">
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
          Dice Dots Arena
        </h1>
        <p className="text-gray-500 text-sm mt-1">Roll the dice, connect the dots, claim the boxes!</p>
      </header>

      <main className="max-w-6xl mx-auto p-4 flex flex-col md:flex-row gap-8 items-start justify-center mt-8">

        {/* Left Panel: Game Info & Controls */}
        <div className="flex-1 w-full md:max-w-xs flex flex-col gap-6">

          {/* Scoreboard */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-4 border-b pb-2">Scoreboard</h2>
            <div className="flex flex-col gap-3">
              <div className={`flex justify-between items-center p-3 rounded-lg ${currentPlayer === 1 ? 'bg-blue-50 border border-blue-200' : ''}`}>
                <span className="font-semibold text-blue-700">Manoj (P1)</span>
                <span className="text-2xl font-bold">{scores[1]}</span>
              </div>
              <div className={`flex justify-between items-center p-3 rounded-lg ${currentPlayer === 2 ? 'bg-red-50 border border-red-200' : ''}`}>
                <span className="font-semibold text-red-700">Kirthi (P2)</span>
                <span className="text-2xl font-bold">{scores[2]}</span>
              </div>
            </div>
          </div>

          {/* Dice Control */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <Dice
              value={diceValue}
              onRoll={rollDice}
              disabled={movesLeft > 0 || winner !== null}
              movesLeft={movesLeft}
              currentPlayer={currentPlayer}
            />
          </div>

          <div className="text-xs text-gray-400 text-center">
            {winner && (
              <div className="mt-4 p-4 bg-yellow-100 text-yellow-800 rounded-lg animate-bounce font-bold text-xl">
                {winner === 'Draw' ? "It's a Draw!" : `${winner === 1 ? 'Manoj' : 'Kirthi'} Wins!`}
              </div>
            )}
          </div>

        </div>

        {/* Right Panel: Game Board */}
        <div className="flex-1 flex justify-center bg-gray-100 p-8 rounded-2xl shadow-inner overflow-auto">
          <GameBoard
            gridSize={gridSize}
            lines={lines}
            boxes={boxes}
            currentPlayer={currentPlayer}
            onLineDraw={drawLine}
            movesLeft={movesLeft}
          />
        </div>

      </main>

      {/* Game Over Modal (Simple implementation) */}
      {winner && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl shadow-2xl text-center max-w-sm w-full mx-4">
            <h2 className="text-3xl font-bold mb-2">Game Over!</h2>
            <p className="text-xl mb-6">{winner === 'Draw' ? "It's a tie!" : `${winner === 1 ? 'Manoj' : 'Kirthi'} takes the crown! 👑`}</p>
            <div className="text-lg mb-6">
              Final Score: <br />
              <span className="text-blue-600 font-bold">Manoj: {scores[1]}</span> - <span className="text-red-600 font-bold">Kirthi: {scores[2]}</span>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold hover:shadow-lg transition-all"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
