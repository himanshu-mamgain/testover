import type { ReactNode } from 'react'

// A small Markdown reader for practice-bank answers: paragraphs, lists, tables, code blocks,
// `code`, **bold** and *italics*. It builds React elements, never raw HTML, so text from the
// dataset can't inject anything into the page.

function inline(text: string, key = 0): ReactNode[] {
  const out: ReactNode[] = []
  const re = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g
  let last = 0
  let m: RegExpExecArray | null
  let k = key
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const t = m[0]
    if (t.startsWith('`')) out.push(<code key={k++}>{t.slice(1, -1)}</code>)
    else if (t.startsWith('**')) out.push(<strong key={k++}>{inline(t.slice(2, -2), k * 100)}</strong>)
    else out.push(<em key={k++}>{t.slice(1, -1)}</em>)
    last = m.index + t.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

const LIST = /^\s*(?:[-*]|\d+\.)\s+/
const cells = (row: string) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())

export function Markdown({ text }: { text: string }) {
  const lines = text.split('\n')
  const blocks: ReactNode[] = []
  let i = 0
  let k = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i++
      continue
    }
    if (line.trim().startsWith('```')) {
      const body: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith('```')) body.push(lines[i++])
      i++
      blocks.push(
        <pre key={k++} className="code">
          <code>{body.join('\n')}</code>
        </pre>,
      )
      continue
    }
    if (line.trim().startsWith('|') && lines[i + 1]?.trim().match(/^\|?\s*:?-{2,}/)) {
      const head = cells(line)
      i += 2
      const rows: string[][] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(cells(lines[i++]))
      blocks.push(
        <div key={k++} className="table-wrap">
          <table>
            <thead>
              <tr>{head.map((h, j) => <th key={j}>{inline(h)}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r, n) => (
                <tr key={n}>{r.map((c, j) => <td key={j}>{inline(c)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>,
      )
      continue
    }
    if (LIST.test(line)) {
      const ordered = /^\s*\d+\./.test(line)
      const items: string[] = []
      while (i < lines.length && (LIST.test(lines[i]) || (lines[i].startsWith('  ') && lines[i].trim() && items.length))) {
        if (LIST.test(lines[i])) items.push(lines[i].replace(LIST, ''))
        else items[items.length - 1] += ' ' + lines[i].trim()
        i++
      }
      const Tag = ordered ? 'ol' : 'ul'
      blocks.push(
        <Tag key={k++}>
          {items.map((it, n) => (
            <li key={n}>{inline(it)}</li>
          ))}
        </Tag>,
      )
      continue
    }
    const para: string[] = []
    while (i < lines.length && lines[i].trim() && !LIST.test(lines[i]) && !lines[i].trim().startsWith('```') && !lines[i].trim().startsWith('|')) para.push(lines[i++].trim())
    if (!para.length) {
      blocks.push(<p key={k++}>{inline(lines[i++])}</p>)
      continue
    }
    blocks.push(<p key={k++}>{inline(para.join(' ').replace(/^#+\s*/, ''))}</p>)
  }
  return <div className="md">{blocks}</div>
}
