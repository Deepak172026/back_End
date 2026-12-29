const jsFiles = import.meta.glob('../../js/Day*/index.html', { query: '?raw', import: 'default', eager: true })
const reactFiles = import.meta.glob('../../react/Day*/**/src/**/*.{jsx,js}', { query: '?raw', import: 'default', eager: true })
export const apps = import.meta.glob('../../react/Day*/**/src/App.jsx')
const effectFiles = import.meta.glob('../../react/Day12/useeffect/src/Components/{ProcessEffect,Task2,Task3,Task4}.jsx')

export const effectExamples = [
  ['Task4', 'Timeout cleanup'],
  ['ProcessEffect', 'Counter with dependencies'],
  ['Task2', 'Effect on each render'],
  ['Task3', 'Interval cleanup'],
].map(([name, label]) => ({
  name,
  label,
  load: Object.entries(effectFiles).find(([path]) => path.endsWith('/' + name + '.jsx'))?.[1],
}))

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
      if (!out) return;
      out.replaceChildren();
      if (!lines.length) {
        out.textContent = 'No console messages yet.';
        return;
      }
      for (const line of lines) {
        const row = document.createElement('div');
        row.className = 'console-line ' + line.level;
        row.textContent = line.text;
        out.appendChild(row);
      }
    }
    function format(value) {
      if (value instanceof Error) return value.stack || value.message;
      if (typeof value === 'object' && value !== null) { try { return JSON.stringify(value); } catch {} }
      try { return String(value); } catch { return '[unavailable]'; }
    }
    const push = (level, args) => {
      const prefix = level === 'error' ? '[error] ' : level === 'warn' ? '[warn] ' : level === 'rejection' ? '[unhandled rejection] ' : '';
      lines.push({ level, text: prefix + args.map(format).join(' ') });
      render();
    };
    console.log = (...args) => push('', args);
    console.info = (...args) => push('', args);
    console.warn = (...args) => push('warn', args);
    console.error = (...args) => push('error', args);
    window.addEventListener('error', e => {
      const message = e.error || e.message || 'An error occurred while loading a resource.';
      push('error', [message]);
    }, true);
    window.addEventListener('unhandledrejection', e => push('rejection', [e.reason]));
    document.addEventListener('DOMContentLoaded', render);
  </script>`
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    body{margin:0;padding:24px;background:#FAF3E8;color:#241D17;font:14px Inter,system-ui,sans-serif}
    small{color:#7C52B8;letter-spacing:.12em;font-weight:700}
    #output{margin-top:12px;padding:20px;background:#FFFDF8;border:1px solid #E2D5C1;border-radius:12px;line-height:1.8;white-space:pre-wrap;overflow-wrap:anywhere;font-family:ui-monospace,Consolas,monospace}
    .console-line.error,.console-line.rejection{color:#A12639}
    .console-line.warn{color:#805500}
  </style></head><body><small>CONSOLE OUTPUT</small><div id="output" role="log" aria-live="polite"></div>${capture}${source}</body></html>`
}
