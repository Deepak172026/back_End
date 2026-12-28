const jsFiles = import.meta.glob('../../js/Day*/index.html', { query: '?raw', import: 'default', eager: true })
const reactFiles = import.meta.glob('../../react/Day*/**/src/**/*.{jsx,js}', { query: '?raw', import: 'default', eager: true })
export const apps = import.meta.glob('../../react/Day*/**/src/App.jsx')

function dayFromPath(path) {
  return Number(path.match(/\/Day(\d+)\//)?.[1])
}
export function filesFor(task) {
  const files = task.type === 'javascript' ? jsFiles : reactFiles
  return Object.entries(files)
    .filter(([path]) => dayFromPath(path) === task.day)
    .filter(([path]) => !path.endsWith('/main.jsx'))
    .map(([path, code]) => ({
      name: task.type === 'javascript' ? 'index.html' : path.split('/src/').at(-1),
      code,
    }))
    .sort((a, b) => a.name === 'App.jsx' ? -1 : b.name === 'App.jsx' ? 1 : a.name.localeCompare(b.name))
}
export function appFor(day) {
  return Object.entries(apps).find(([path]) => dayFromPath(path) === day)?.[1]
}

// Run a selected exercise from the commented examples without changing the original file.
export function commentedExamples(day, source) {
  const ranges = day === 7
    ? [['Map and forEach', '// const marks =', '</script>']]
    : day === 8
      ? [['Closure counter', '// const first =', '// const ticketBooking'],
         ['Booking promise', '// const ticketBooking', '// const promise1']]
      : []
  return ranges.flatMap(([name, start, end]) => {
    const from = source.indexOf(start)
    if (from < 0) return []
    const to = source.indexOf(end, from)
    const excerpt = source.slice(from, to < 0 ? undefined : to)
      .split(/\r?\n/).filter(line => /^\s*\/\//.test(line))
      .map(line => line.replace(/^\s*\/\/ ?/, '')).join('\n')
    return [{ name, source: '<script>' + excerpt + '</script>' }]
  })
}

export function javascriptPreview(source) {
  const capture = `<script>
    const lines = [];
    function render() {
      const out = document.getElementById('output');
      if (out) out.textContent = lines.length ? lines.join('\\n') : 'No console output. The examples in this file are commented out.';
    }
    function format(value) {
      if (typeof value === 'object') { try { return JSON.stringify(value); } catch {} }
      return String(value);
    }
    console.log = (...args) => { lines.push(args.map(format).join(' ')); render(); };
    window.addEventListener('error', e => { lines.push('Error: ' + e.message); render(); });
    document.addEventListener('DOMContentLoaded', render);
  </script>`
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    body{margin:0;padding:24px;background:#faf8ff;color:#2E1F47;font:14px system-ui}
    small{color:#6B617D;letter-spacing:.12em;font-weight:700}
    pre{padding:20px;background:white;border:1px solid #DDD6FE;border-radius:12px;line-height:1.8;white-space:pre-wrap}
  </style></head><body><small>CONSOLE OUTPUT</small><pre id="output"></pre>${capture}${source}</body></html>`
}
