import React, { useMemo } from 'react'

const DOT_SIZE = 12
const GAP = 50 // Pixels between dots

const GameBoard = ({ gridSize, lines, boxes, currentPlayer, onLineDraw, movesLeft }) => {
    // Generate dot coordinates
    const dots = useMemo(() => {
        const d = []
        for (let r = 0; r < gridSize; r++) {
            for (let c = 0; c < gridSize; c++) {
                d.push({ r, c })
            }
        }
        return d
    }, [gridSize])

    const isLineDrawn = (r1, c1, r2, c2) => {
        const s = `${r1},${c1}`
        const e = `${r2},${c2}`
        // Normalize string
        const lineStr = s < e ? `${s}-${e}` : `${e}-${s}`
        return lines.includes(lineStr)
    }

    const handleLineClick = (r1, c1, r2, c2) => {
        onLineDraw({ r: r1, c: c1 }, { r: r2, c: c2 })
    }

    // Calculate board dimensions
    const boardSize = (gridSize - 1) * GAP + DOT_SIZE + 40 // + padding

    return (
        <div
            className="relative bg-white rounded-lg shadow-lg p-8 mx-auto select-none"
            style={{ width: boardSize, height: boardSize }}
        >
            {/* Render Boxes (Backgrounds) */}
            {Object.entries(boxes).map(([key, owner]) => {
                const [r, c] = key.split(',').map(Number)
                return (
                    <div
                        key={key}
                        className={`absolute flex items-center justify-center text-2xl font-bold opacity-50 transition-all duration-300 ${owner === 1 ? 'bg-blue-200 text-blue-800' : 'bg-red-200 text-red-800'
                            }`}
                        style={{
                            top: r * GAP + DOT_SIZE / 2,
                            left: c * GAP + DOT_SIZE / 2,
                            width: GAP,
                            height: GAP,
                        }}
                    >
                        {/* Optional: Add owner icon/letter */}
                    </div>
                )
            })}

            {/* Render Horizontal Lines (Clickable areas) */}
            {dots.map(({ r, c }) => {
                if (c === gridSize - 1) return null
                const drawn = isLineDrawn(r, c, r, c + 1)
                return (
                    <div
                        key={`h-${r}-${c}`}
                        onClick={() => !drawn && handleLineClick(r, c, r, c + 1)}
                        className="absolute cursor-pointer flex items-center justify-center group"
                        style={{
                            top: r * GAP + DOT_SIZE / 2 - 12,
                            left: c * GAP + DOT_SIZE / 2,
                            width: GAP,
                            height: 24, // High hit area
                            zIndex: 20
                        }}
                    >
                        <div className={`h-1.5 w-full rounded-full transition-colors duration-200
                            ${drawn ? 'bg-gray-800' : 'bg-gray-100 group-hover:bg-yellow-300'}
                        `} />
                    </div>
                )
            })}

            {/* Render Vertical Lines (Clickable areas) */}
            {dots.map(({ r, c }) => {
                if (r === gridSize - 1) return null
                const drawn = isLineDrawn(r, c, r + 1, c)
                return (
                    <div
                        key={`v-${r}-${c}`}
                        onClick={() => !drawn && handleLineClick(r, c, r + 1, c)}
                        className="absolute cursor-pointer flex items-center justify-center group"
                        style={{
                            top: r * GAP + DOT_SIZE / 2,
                            left: c * GAP + DOT_SIZE / 2 - 12,
                            width: 24, // High hit area
                            height: GAP,
                            zIndex: 20
                        }}
                    >
                        <div className={`w-1.5 h-full rounded-full transition-colors duration-200
                            ${drawn ? 'bg-gray-800' : 'bg-gray-100 group-hover:bg-yellow-300'}
                        `} />
                    </div>
                )
            })}

            {/* Render Dots */}
            {dots.map(({ r, c }) => (
                <div
                    key={`dot-${r}-${c}`}
                    className="absolute bg-gray-900 rounded-full z-10"
                    style={{
                        top: r * GAP,
                        left: c * GAP,
                        width: DOT_SIZE,
                        height: DOT_SIZE,
                    }}
                />
            ))}
        </div>
    )
}

export default GameBoard
