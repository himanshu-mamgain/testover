import type { PlannedDay } from '../data/types'
import type { Attempt } from '../progress'

const W = 400
const H = 210
const PAD = { top: 18, right: 8, bottom: 36, left: 38 }
const innerW = W - PAD.left - PAD.right
const innerH = H - PAD.top - PAD.bottom
const y = (pct: number) => PAD.top + innerH - (pct / 100) * innerH
const pct = (a: Attempt) => (a.total ? Math.round((a.score / a.total) * 100) : 0)

function Grid() {
  return (
    <g className="grid">
      {[0, 25, 50, 75, 100].map((v) => (
        <g key={v}>
          <line x1={PAD.left} x2={W - PAD.right} y1={y(v)} y2={y(v)} />
          <text x={PAD.left - 6} y={y(v) + 4} textAnchor="end">
            {v}%
          </text>
        </g>
      ))}
    </g>
  )
}

/** Best score for each day of the plan: a bar per day, empty for days not taken yet. */
export function BestByDayChart({ plan, best, ready }: { plan: PlannedDay[]; best: Map<number, number>; ready: Set<number> }) {
  const slot = innerW / plan.length
  const bar = Math.min(22, slot * 0.66)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Best score for each day">
      <Grid />
      {plan.map((d, i) => {
        const x = PAD.left + i * slot + (slot - bar) / 2
        const v = best.get(d.day)
        return (
          <g key={d.day}>
            {v !== undefined ? (
              <>
                <rect className={v >= 80 ? 'bar good' : v >= 50 ? 'bar ok' : 'bar low'} x={x} y={y(v)} width={bar} height={Math.max(2, y(0) - y(v))} rx={3}>
                  <title>{`Day ${d.day}: best ${v}%`}</title>
                </rect>
                <text className="bar-label" x={x + bar / 2} y={y(v) - 5} textAnchor="middle">
                  {v}
                </text>
              </>
            ) : (
              <rect className={ready.has(d.day) ? 'bar todo' : 'bar planned'} x={x} y={y(100)} width={bar} height={innerH} rx={3}>
                <title>{ready.has(d.day) ? `Day ${d.day}: not taken yet` : `Day ${d.day}: coming soon`}</title>
              </rect>
            )}
            <text className="axis" x={x + bar / 2} y={H - PAD.bottom + 16} textAnchor="middle">
              {d.day}
            </text>
          </g>
        )
      })}
      <text className="axis" x={PAD.left + innerW / 2} y={H - 4} textAnchor="middle">
        Day
      </text>
    </svg>
  )
}

/** Every attempt in order, so you can see the trend; one line per day. */
export function AttemptsChart({ attempts }: { attempts: Attempt[] }) {
  if (attempts.length < 2) return null
  const shown = attempts.slice(-30)
  const step = innerW / Math.max(1, shown.length - 1)
  const days = [...new Set(shown.map((a) => a.day))].sort((a, b) => a - b)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Score of each attempt">
      <Grid />
      {days.map((day) => {
        const pts = shown.map((a, i) => ({ a, i })).filter((p) => p.a.day === day)
        const d = pts.map((p, k) => `${k ? 'L' : 'M'}${PAD.left + p.i * step},${y(pct(p.a))}`).join(' ')
        return (
          <g key={day} className={`series s${(day - 1) % 6}`}>
            {pts.length > 1 && <path d={d} />}
            {pts.map((p) => (
              <circle key={p.a.id} cx={PAD.left + p.i * step} cy={y(pct(p.a))} r={4}>
                <title>{`Day ${day}, ${new Date(p.a.at).toLocaleDateString()}: ${p.a.score}/${p.a.total} (${pct(p.a)}%)`}</title>
              </circle>
            ))}
          </g>
        )
      })}
      <g className="legend">
        {days.map((day, k) => (
          <g key={day} className={`series s${(day - 1) % 6}`} transform={`translate(${PAD.left + k * 64}, ${H - 6})`}>
            <circle cx={0} cy={-4} r={4} />
            <text x={8} y={0}>
              Day {day}
            </text>
          </g>
        ))}
      </g>
    </svg>
  )
}

/** Right answers per topic for one attempt: horizontal bars. */
export function TopicChart({ byTopic }: { byTopic: Record<string, [number, number]> }) {
  const rows = Object.entries(byTopic)
  return (
    <div className="topics">
      {rows.map(([topic, [right, total]]) => {
        const p = total ? Math.round((right / total) * 100) : 0
        return (
          <div key={topic} className="topic-row">
            <span className="topic-name">{topic}</span>
            <span className="topic-track" aria-hidden>
              <span className={p >= 80 ? 'topic-fill good' : p >= 50 ? 'topic-fill ok' : 'topic-fill low'} style={{ width: `${p}%` }} />
            </span>
            <span className="topic-num">
              {right}/{total}
            </span>
          </div>
        )
      })}
    </div>
  )
}
