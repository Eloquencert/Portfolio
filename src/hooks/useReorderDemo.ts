import { useEffect, useRef, useState } from 'react'
import { generateKeyBetween } from '../lib/fractionalIndex'

const RESPONSE_DELAY = 800
const INITIAL_ORDER = [1, 2, 3, 4, 5]
const INITIAL_POSITIONS: Record<number, string> = { 1: 'a0', 2: 'a1', 3: 'a2', 4: 'a3', 5: 'a4' }

export interface MoveRequest {
  taskId: number
  previousId: number | null
  nextId: number | null
  /** Rows a dense integer order would have to renumber for the same move. */
  integerRows: number
}

export type DemoStatus =
  | { kind: 'idle' }
  | { kind: 'pending' | 'failed'; request: MoveRequest }
  | { kind: 'saved'; request: MoveRequest; key: string }

/** Follows the Delox board store: move at once, send neighbour IDs, restore the snapshot on failure. */
export function useReorderDemo(onBeforeOrderChange: () => void) {
  const [order, setOrder] = useState(INITIAL_ORDER)
  const [positions, setPositions] = useState(INITIAL_POSITIONS)
  const [status, setStatus] = useState<DemoStatus>({ kind: 'idle' })
  const [shouldFail, setShouldFail] = useState(false)
  const timerRef = useRef(0)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const move = (taskId: number, targetIndex: number) => {
    const currentIndex = order.indexOf(taskId)
    if (status.kind === 'pending' || targetIndex === currentIndex) return
    if (targetIndex < 0 || targetIndex >= order.length) return

    const snapshot = order
    const nextOrder = order.filter((id) => id !== taskId)
    nextOrder.splice(targetIndex, 0, taskId)
    const request: MoveRequest = {
      taskId,
      previousId: nextOrder[targetIndex - 1] ?? null,
      nextId: nextOrder[targetIndex + 1] ?? null,
      integerRows: Math.abs(targetIndex - currentIndex) + 1,
    }

    onBeforeOrderChange()
    setOrder(nextOrder)
    setStatus({ kind: 'pending', request })

    timerRef.current = window.setTimeout(() => {
      if (shouldFail) {
        onBeforeOrderChange()
        setOrder(snapshot)
        setStatus({ kind: 'failed', request })
        return
      }
      const { previousId, nextId } = request
      const key = generateKeyBetween(
        previousId === null ? null : positions[previousId],
        nextId === null ? null : positions[nextId],
      )
      setPositions({ ...positions, [taskId]: key })
      setStatus({ kind: 'saved', request, key })
    }, RESPONSE_DELAY)
  }

  const reset = () => {
    window.clearTimeout(timerRef.current)
    onBeforeOrderChange()
    setOrder(INITIAL_ORDER)
    setPositions(INITIAL_POSITIONS)
    setStatus({ kind: 'idle' })
  }

  return { order, positions, status, shouldFail, setShouldFail, move, reset }
}
