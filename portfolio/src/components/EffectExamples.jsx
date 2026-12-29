import React, { Suspense, useState } from 'react'
import { effectExamples } from '../files'
import PreviewBoundary from './PreviewBoundary'

const effectConsoleLines = []

function formatConsoleValue(value) {
  if (value instanceof Error) return value.stack || value.message
  if (typeof value === 'object' && value !== null) {
    try { return JSON.stringify(value) } catch { return String(value) }
  }
  return String(value)
}

export function captureEffectConsole() {
  const push = (prefix, orig, values) => {
    orig(...values)
    const line = (prefix ? prefix + ' ' : '') + values.map(formatConsoleValue).join(' ')
    effectConsoleLines.push(line)
    if (effectConsoleLines.length > 100) effectConsoleLines.shift()
    window.dispatchEvent(new Event('effect-console-update'))
  }
  const origLog = console.log.bind(console)
  const origWarn = console.warn.bind(console)
  const origError = console.error.bind(console)
  console.log = (...values) => push('', origLog, values)
  console.warn = (...values) => push('[warn]', origWarn, values)
  console.error = (...values) => push('[error]', origError, values)
}

export default function EffectExamples() {
  const [selected, setSelected] = useState(0)
  const [lines, setLines] = useState([...effectConsoleLines])
  const example = effectExamples[selected]
  const Exercise = React.useMemo(() => example.load ? React.memo(React.lazy(example.load)) : null, [example])
  React.useLayoutEffect(() => {
    const update = () => setLines([...effectConsoleLines])
    window.addEventListener('effect-console-update', update)
    update()
    return () => window.removeEventListener('effect-console-update', update)
  }, [])
  function changeExample(event) {
    effectConsoleLines.length = 0
    setLines([])
    setSelected(Number(event.target.value))
  }
  return <div className="embedded-preview">
    <label className="effect-picker">Exercise
      <select value={selected} onChange={changeExample}>
        {effectExamples.map((item, index) => <option key={item.name} value={index}>{item.label}</option>)}
      </select>
    </label>
    <div className="effect-output">
      <PreviewBoundary key={selected}>
        {Exercise ? <Suspense fallback={<p>Loading exercise…</p>}><Exercise/></Suspense> : <p>Exercise unavailable.</p>}
      </PreviewBoundary>
    </div>
    <div className="effect-console">
      <div>Console output</div>
      <pre>{lines.length ? lines.join('\n') : 'Console is empty.'}</pre>
    </div>
  </div>
}

