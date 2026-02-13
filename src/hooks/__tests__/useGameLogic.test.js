import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import useGameLogic from '../useGameLogic'

describe('useGameLogic', () => {
    it('should initialize with correct default state', () => {
        const { result } = renderHook(() => useGameLogic(4))

        expect(result.current.gridSize).toBe(4)
        expect(result.current.currentPlayer).toBe(1)
        expect(result.current.scores).toEqual({ 1: 0, 2: 0 })
        expect(result.current.lines).toEqual([])
        expect(result.current.boxes).toEqual({})
        expect(result.current.diceValue).toBeNull()
        expect(result.current.movesLeft).toBe(0)
        expect(result.current.winner).toBeNull()
    })

    it('should roll dice and set movesLeft to dice value', () => {
        const { result } = renderHook(() => useGameLogic(4))

        act(() => {
            result.current.rollDice()
        })

        expect(result.current.diceValue).toBeGreaterThanOrEqual(1)
        expect(result.current.diceValue).toBeLessThanOrEqual(6)
        expect(result.current.movesLeft).toBe(result.current.diceValue)
    })

    it('should draw multiple lines if rolled > 1', () => {
        const { result } = renderHook(() => useGameLogic(4))

        // Force a 2
        const spy = vi.spyOn(Math, 'random').mockReturnValue(0.2) // (0.2 * 6) + 1 = 1.2 + 1 = 2

        act(() => {
            result.current.rollDice()
        })
        expect(result.current.movesLeft).toBe(2)

        const line1 = { start: { r: 0, c: 0 }, end: { r: 0, c: 1 } }
        act(() => {
            result.current.drawLine(line1.start, line1.end)
        })

        expect(result.current.lines).toHaveLength(1)
        expect(result.current.movesLeft).toBe(1)
        expect(result.current.currentPlayer).toBe(1) // Still Manoj

        const line2 = { start: { r: 1, c: 0 }, end: { r: 1, c: 1 } }
        act(() => {
            result.current.drawLine(line2.start, line2.end)
        })

        expect(result.current.lines).toHaveLength(2)
        expect(result.current.movesLeft).toBe(0)
        expect(result.current.currentPlayer).toBe(2) // Now Kirthi

        spy.mockRestore()
    })

    it('should complete a box and update score correctly', () => {
        const { result } = renderHook(() => useGameLogic(4))

        const spy = vi.spyOn(Math, 'random').mockReturnValue(0.5) // (0.5 * 6) + 1 = 4

        act(() => { result.current.rollDice() })

        // Manoj (P1) draws a box
        act(() => result.current.drawLine({ r: 0, c: 0 }, { r: 0, c: 1 }))
        act(() => result.current.drawLine({ r: 0, c: 1 }, { r: 1, c: 1 }))
        act(() => result.current.drawLine({ r: 1, c: 1 }, { r: 1, c: 0 }))

        const p1ScoreBefore = result.current.scores[1]
        act(() => result.current.drawLine({ r: 1, c: 0 }, { r: 0, c: 0 }))

        expect(Object.keys(result.current.boxes)).toHaveLength(1)
        expect(result.current.boxes['0,0']).toBe(1)
        expect(result.current.scores[1]).toBe(p1ScoreBefore + 1)
        expect(result.current.currentPlayer).toBe(2) // Switch after 4 moves

        spy.mockRestore()
    })
})
