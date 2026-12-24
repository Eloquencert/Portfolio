import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { ChevronDown, ChevronUp, GripVertical, RotateCcw } from 'lucide-react'
import type { PortfolioContent } from '../../data/portfolioContent'
import { useReorderDemo, type DemoStatus } from '../../hooks/useReorderDemo'

type DemoContent = PortfolioContent['lab']['demo']

interface DragState {
  taskId: number
  from: number
  over: number
  offset: number
  startY: number
  /** Distance between the tops of two neighbouring cards. */
  step: number
}

function describe(status: DemoStatus, content: DemoContent) {
  switch (status.kind) {
    case 'idle':
      return content.idle
    case 'pending':
      return content.pending
    case 'failed':
      return content.failed
    case 'saved':
      return content.saved
        .replace('{task}', `TEST-${status.request.taskId}`)
        .replace('{key}', status.key)
        .replace('{rows}', String(status.request.integerRows))
  }
}

export function ReorderDemo({ content }: { content: DemoContent }) {
  const listRef = useRef<HTMLUListElement>(null)
  const previousTops = useRef<Map<string, number> | null>(null)
  const [drag, setDrag] = useState<DragState | null>(null)

  const cards = () => Array.from(listRef.current?.children ?? []) as HTMLElement[]
  const rememberTops = () => {
    previousTops.current = new Map(cards().map((card) => [card.dataset.id ?? '', card.getBoundingClientRect().top]))
  }

  const { order, positions, status, shouldFail, setShouldFail, move, reset } = useReorderDemo(rememberTops)
  const isPending = status.kind === 'pending'
  const isDragging = drag !== null

  // Cards slide from where they were on screen to where the new order puts them.
  useLayoutEffect(() => {
    const tops = previousTops.current
    previousTops.current = null
    if (!tops || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    cards().forEach((card) => {
      const shift = (tops.get(card.dataset.id ?? '') ?? 0) - card.getBoundingClientRect().top
      if (Math.abs(shift) < 1) return
      card.animate([{ transform: `translateY(${shift}px)` }, { transform: 'none' }], {
        duration: 260,
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      })
    })
  }, [order, isDragging])

  const startDrag = (event: PointerEvent<HTMLLIElement>, taskId: number, index: number) => {
    // Touch keeps scrolling the page; the arrow buttons cover it.
    if (event.pointerType === 'touch' || event.button !== 0 || isPending) return
    if ((event.target as Element).closest('button')) return
    const [first, second] = cards()
    const step = second.getBoundingClientRect().top - first.getBoundingClientRect().top
    event.currentTarget.setPointerCapture(event.pointerId)
    setDrag({ taskId, from: index, over: index, offset: 0, startY: event.clientY, step })
  }

  const updateDrag = (event: PointerEvent) => {
    if (!drag) return
    const offset = event.clientY - drag.startY
    const over = Math.round(drag.from + offset / drag.step)
    setDrag({ ...drag, offset, over: Math.max(0, Math.min(order.length - 1, over)) })
  }

  const endDrag = (shouldMove: boolean) => {
    if (!drag) return
    rememberTops()
    setDrag(null)
    if (shouldMove) move(drag.taskId, drag.over)
  }

  const cardShift = (taskId: number, index: number) => {
    if (!drag) return undefined
    if (taskId === drag.taskId) return `translateY(${drag.offset}px)`
    if (index > drag.from && index <= drag.over) return `translateY(${-drag.step}px)`
    if (index < drag.from && index >= drag.over) return `translateY(${drag.step}px)`
    return undefined
  }

  const request = status.kind === 'idle' ? null : status.request
  const body = request && {
    column_id: 1,
    prev_id: request.previousId,
    next_id: request.nextId,
  }

  return (
    <div className="reorder-demo" data-reveal>
      <div className="demo-board">
        <div className="demo-heading">
          <h3>{content.boardTitle}</h3>
          <span className="demo-hint">{content.dragHint}</span>
        </div>
        <ul className={`demo-cards${drag ? ' is-dragging' : ''}`} ref={listRef}>
          {order.map((taskId, index) => {
            const title = content.tasks[taskId - 1]
            const isMoved = request?.taskId === taskId
            return (
              <li
                key={taskId}
                data-id={taskId}
                className={`demo-card${drag?.taskId === taskId ? ' is-lifted' : ''}${isMoved ? ` is-${status.kind}` : ''}`}
                style={{ transform: cardShift(taskId, index) }}
                onPointerDown={(event) => startDrag(event, taskId, index)}
                onPointerMove={updateDrag}
                onPointerUp={() => endDrag(true)}
                onPointerCancel={() => endDrag(false)}
              >
                <GripVertical className="demo-grip" size={16} aria-hidden="true" />
                <span className="demo-card-text">
                  <span>TEST-{taskId}</span>
                  {title}
                </span>
                <span className="demo-card-actions">
                  <button
                    type="button"
                    aria-label={`${content.moveUp}: ${title}`}
                    aria-disabled={isPending || index === 0}
                    onClick={() => move(taskId, index - 1)}
                  >
                    <ChevronUp size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={`${content.moveDown}: ${title}`}
                    aria-disabled={isPending || index === order.length - 1}
                    onClick={() => move(taskId, index + 1)}
                  >
                    <ChevronDown size={18} aria-hidden="true" />
                  </button>
                </span>
              </li>
            )
          })}
        </ul>
        <div className="demo-controls">
          <button
            className="demo-switch"
            type="button"
            role="switch"
            aria-checked={shouldFail}
            onClick={() => setShouldFail(!shouldFail)}
          >
            <i aria-hidden="true" />{content.failLabel}
          </button>
          <button className="demo-reset" type="button" onClick={reset}>
            <RotateCcw size={15} aria-hidden="true" />{content.resetLabel}
          </button>
        </div>
      </div>

      <div className="demo-server">
        <div className="demo-heading">
          <h3>{content.requestTitle}</h3>
        </div>
        <pre className="demo-request" aria-hidden={!request}>
          {request ? `PATCH /tasks/${request.taskId}/move\n${JSON.stringify(body, null, 2)}` : 'PATCH /tasks/{id}/move'}
        </pre>
        <p className={`demo-status is-${status.kind}`} role="status">{describe(status, content)}</p>
        <table className="demo-table">
          <caption>{content.tableTitle}</caption>
          <thead>
            <tr><th scope="col">id</th><th scope="col">title</th><th scope="col">position</th></tr>
          </thead>
          <tbody>
            {content.tasks.map((title, index) => {
              const taskId = index + 1
              const isWritten = status.kind === 'saved' && status.request.taskId === taskId
              return (
                <tr className={isWritten ? 'is-written' : undefined} key={taskId}>
                  <td>{taskId}</td>
                  <td>{title}</td>
                  <td><code>{positions[taskId]}</code></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
