import { useState, useCallback, useEffect } from 'react'

const useGameLogic = (gridSize = 6) => {
    // Lines stored as array of strings "r1,c1-r2,c2" where p1 < p2
    const [lines, setLines] = useState([])
    const [boxes, setBoxes] = useState({})
    const [currentPlayer, setCurrentPlayer] = useState(1)
    const [scores, setScores] = useState({ 1: 0, 2: 0 })
    const [diceValue, setDiceValue] = useState(null)
    const [movesLeft, setMovesLeft] = useState(0)
    const [winner, setWinner] = useState(null)

    const rollDice = useCallback(() => {
        if (movesLeft > 0 || winner) return

        const val = Math.floor(Math.random() * 6) + 1
        setDiceValue(val)
        // Set moves to dice value to allow multiple moves per turn
        setMovesLeft(val)
    }, [movesLeft, winner])

    const normalizeLine = (start, end) => {
        const s = `${start.r},${start.c}`
        const e = `${end.r},${end.c}`
        return s < e ? `${s}-${e}` : `${e}-${s}`
    }

    const checkCompletedBoxes = (newLineStr, currentLines) => {
        const [p1, p2] = newLineStr.split('-')
        const [r1, c1] = p1.split(',').map(Number)
        const [r2, c2] = p2.split(',').map(Number)

        const newBoxes = []
        const isHorizontal = r1 === r2

        const isBoxComplete = (tr, tc) => {
            const top = `${tr},${tc}-${tr},${tc + 1}`
            const bottom = `${tr + 1},${tc}-${tr + 1},${tc + 1}`
            const left = `${tr},${tc}-${tr + 1},${tc}`
            const right = `${tr},${tc + 1}-${tr + 1},${tc + 1}`

            const hasLine = (l) => l === newLineStr || currentLines.includes(l)
            return hasLine(top) && hasLine(bottom) && hasLine(left) && hasLine(right)
        }

        if (isHorizontal) {
            if (r1 > 0 && isBoxComplete(r1 - 1, c1)) newBoxes.push(`${r1 - 1},${c1}`)
            if (r1 < gridSize - 1 && isBoxComplete(r1, c1)) newBoxes.push(`${r1},${c1}`)
        } else {
            if (c1 > 0 && isBoxComplete(r1, c1 - 1)) newBoxes.push(`${r1},${c1 - 1}`)
            if (c1 < gridSize - 1 && isBoxComplete(r1, c1)) newBoxes.push(`${r1},${c1}`)
        }
        return newBoxes
    }

    const drawLine = useCallback((start, end) => {
        if (movesLeft <= 0 || winner) return false

        // Adjacency Validation
        const dr = Math.abs(start.r - end.r)
        const dc = Math.abs(start.c - end.c)
        if (dr + dc !== 1) return false

        const lineStr = normalizeLine(start, end)
        if (lines.includes(lineStr)) return false

        // Execute Move
        const activePlayer = currentPlayer
        const completedBoxIds = checkCompletedBoxes(lineStr, lines)

        setLines(prev => [...prev, lineStr])

        if (completedBoxIds.length > 0) {
            setBoxes(prev => {
                const next = { ...prev }
                completedBoxIds.forEach(id => { next[id] = activePlayer })
                return next
            })

            setScores(prev => ({
                ...prev,
                [activePlayer]: prev[activePlayer] + completedBoxIds.length
            }))
        }

        setMovesLeft(prev => prev - 1)
        return true
    }, [movesLeft, lines, currentPlayer, gridSize]) // Removed scores and winner dependency to avoid stale closure issues

    // Winner Calculation Effect
    useEffect(() => {
        const totalBoxes = (gridSize - 1) * (gridSize - 1)
        const filledBoxes = Object.keys(boxes).length

        if (filledBoxes === totalBoxes && totalBoxes > 0) {
            console.log(`[GameLogic] Game Over. Final Scores: Manoj ${scores[1]}, Kirthi ${scores[2]}`)
            if (scores[1] > scores[2]) setWinner(1)
            else if (scores[2] > scores[1]) setWinner(2)
            else setWinner('Draw')
        }
    }, [boxes, scores, gridSize])

    // Turn Swapping Effect
    useEffect(() => {
        if (movesLeft === 0 && diceValue !== null && !winner) {
            console.log(`[GameLogic] Turn switching. Previous player: ${currentPlayer}`)
            setCurrentPlayer(curr => curr === 1 ? 2 : 1)
            setDiceValue(null)
        }
    }, [movesLeft, diceValue, winner, currentPlayer])

    return {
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
    }
}

export default useGameLogic
