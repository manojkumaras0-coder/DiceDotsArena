import React from 'react'

const Dice = ({ value, onRoll, disabled, movesLeft, currentPlayer }) => {
    return (
        <div className="flex flex-col items-center gap-4 p-4">
            <div className={`text-xl font-bold ${currentPlayer === 1 ? 'text-blue-600' : 'text-red-600'}`}>
                {currentPlayer === 1 ? 'Manoj' : 'Kirthi'}'s Turn
            </div>

            <div className="w-24 h-24 bg-white rounded-xl shadow-md flex items-center justify-center border-4 border-gray-100">
                {value ? (
                    <span className="text-6xl font-bold">{value}</span>
                ) : (
                    <span className="text-gray-300 text-4xl">?</span>
                )}
            </div>

            <div className="text-center">
                {movesLeft > 0 ? (
                    <p className="text-lg">Moves left: <span className="font-bold">{movesLeft}</span></p>
                ) : (
                    <button
                        onClick={onRoll}
                        disabled={disabled}
                        className={`px-6 py-2 rounded-full font-bold text-white transition-colors
                    ${disabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'}
                `}
                    >
                        {currentPlayer === 1 ? 'Manoj' : 'Kirthi'}: Roll Dice
                    </button>
                )}
            </div>
        </div>
    )
}

export default Dice
