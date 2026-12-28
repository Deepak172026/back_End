import React, { Component, Suspense, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter, Routes, Route, Link, useParams, useSearchParams } from 'react-router-dom'
import { tasks, label, taskUrl } from './data'
import { appFor, filesFor, javascriptPreview, commentedExamples } from './files'
import './style.css'

function Icon({ name, size = 20, className = '' }) {
  const paths = {
    code: <><path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 3l-4 18" /></>,
    arrow: <><path d="M5 12h14m-6-6 6 6-6 6" /></>,
    back: <><path d="M19 12H5m6-6-6 6 6 6" /></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></>,
    play: <path d="m8 5 11 7-11 7z"/>,
    file: <><path d="M6 3h8l5 5v13H6zM14 3v6h5M9 13h7M9 17h7"/></>,
    refresh: <><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5 10a7 7 0 0 1 12-5l3 7M4 12l3 7a7 7 0 0 0 12-5"/></>,
    spark: <><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/></>,
    react: <><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/></>,
  }
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function Header({ category = 'all' }) {
  return <header className="site-header">
    <div className="shell header-inner">
      <Link to="/" className="brand" aria-label="Code portfolio home">
        <span className="brand-mark"><Icon name="code" size={23}/></span>
        <span>Code<span className="brand-light">folio</span></span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        {[['all','Overview'],['javascript','JavaScript'],['react','React']].map(([key, text]) =>
          <Link key={key} to={key === 'all' ? '/' : '/?category=' + key} className={category === key ? 'nav-active' : ''}>{text}</Link>)}
      </nav>
      <div className="header-badge"><span className="status-dot"/> Practice journal</div>
    </div>
  </header>
}

function HeroArt() {
  return <div className="hero-art" aria-hidden="true">
    <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
    <span className="art-spark spark-one"><Icon name="spark" size={23}/></span>
    <span className="art-spark spark-two">✦</span>
    <div className="editor-window">
      <div className="editor-bar"><i/><i/><i/><span>portfolio.jsx</span></div>
      <div className="editor-body">
        <div><b>01</b><span className="syntax-purple">const</span> portfolio = {'{'}</div>
        <div><b>02</b><em>  skills</em>: [<span className="syntax-green">'JavaScript'</span>,</div>
        <div><b>03</b>          <span className="syntax-green">'React'</span>],</div>
        <div><b>04</b><em>  passion</em>: <span className="syntax-green">'building'</span></div>
        <div><b>05</b>{'}'};</div>
      </div>
    </div>
    <span className="art-tag tag-js">JS</span>
    <span className="art-tag tag-react"><Icon name="react" size={25}/></span>
  </div>
}

function Hero() {
  return <section className="hero">
    <div className="hero-copy">
      <div className="eyebrow"><Icon name="spark" size={15}/> DEVELOPER PORTFOLIO</div>
      <h1>Daily coding <span>portfolio.</span></h1>
      <p>Hi, I’m Deepak. Explore my JavaScript and React practice, one day at a time. View the code and try each task’s output.</p>
      <div className="hero-stats">
        <span><strong>{tasks.length}</strong> daily tasks</span><i/>
        <span><strong>2</strong> technologies</span>
      </div>
    </div>
    <HeroArt/>
  </section>
}

function TechIcon({ type }) {
  return <span className={'tech-icon ' + type}>{type === 'javascript' ? 'JS' : <Icon name="react" size={25}/>}</span>
}

function TaskCard({ task }) {
  return <Link to={taskUrl(task)} className="task-card group">
    <div className="flex items-center justify-between gap-3">
      <TechIcon type={task.type}/>
      <span className="day-badge">Day {String(task.day).padStart(2, '0')}</span>
    </div>
    <div className="card-category">{label(task.type)}</div>
    <h3>{task.title}</h3>
    <p>{task.description}</p>
    <div className="card-bottom">
      <div className="flex flex-wrap gap-1.5">{task.tags.map(tag => <span className="topic" key={tag}>{tag}</span>)}</div>
      <span className="card-arrow"><Icon name="arrow" size={18}/></span>
    </div>
  </Link>
}

function Home() {
  const [params, setParams] = useSearchParams()
  const category = ['javascript','react'].includes(params.get('category')) ? params.get('category') : 'all'
  const [query, setQuery] = useState('')
  const filtered = tasks.filter(t => (category === 'all' || t.type === category) &&
    [t.title, t.description, t.day, label(t.type), ...t.tags].join(' ').toLowerCase().includes(query.toLowerCase().trim()))
  function filter(key) { setParams(key === 'all' ? {} : { category: key }) }
  return <>
    <Header category={category}/>
    <main className="shell">
      <Hero/>
      <section className="work-section" aria-labelledby="work-heading">
        <div className="section-heading">
          <div><div className="eyebrow"><Icon name="layers" size={15}/> TASK LIBRARY</div>
            <h2 id="work-heading">Explore the work</h2>
            <p>Select a day to view its source code and output.</p>
          </div>
          <label className="search-box"><Icon name="search" size={19}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search tasks..." aria-label="Search tasks"/></label>
        </div>
        <div className="filter-row">
          <div className="filters" aria-label="Filter tasks">
            {[['all','All tasks'],['javascript','JavaScript'],['react','React']].map(([key,text]) =>
              <button key={key} type="button" aria-pressed={category === key} onClick={() => filter(key)} className={category === key ? 'selected' : ''}>{text}</button>)}
          </div>
          <span className="result-count">{filtered.length} {filtered.length === 1 ? 'task' : 'tasks'}</span>
        </div>
        {filtered.length ? <div className="task-grid">{filtered.map(task => <TaskCard key={task.type + task.day} task={task}/>)}</div>
          : <div className="empty-state">No tasks match your search. Try another keyword or filter.</div>}
      </section>
    </main>
    <Footer/>
  </>
}

function Footer() {
  return <footer className="site-footer shell"><span>Codefolio · Deepak</span><span>JavaScript & React practice</span></footer>
}

class PreviewBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  render() {
    return this.state.error ? <div className="preview-error">This exercise could not render: {this.state.error.message}</div> : this.props.children
  }
}

function ReactPreview({ day }) {
  const loader = appFor(day)
  const App = React.useMemo(() => loader ? React.lazy(loader) : null, [loader])
  return <div className="embedded-preview">
    <PreviewBoundary key={day}>
      {App ? <Suspense fallback={<p>Loading exercise…</p>}><MemoryRouter initialEntries={['/']}><App/></MemoryRouter></Suspense> : <p>Preview unavailable.</p>}
    </PreviewBoundary>
  </div>
}

function EmbeddedExercise({ day }) {
  const task = tasks.find(t => t.type === 'react' && t.day === day)
  return <main className="embed-page">
    {task ? <ReactPreview day={day}/> : <p>Exercise not found.</p>}
  </main>
}

function TaskDetail() {
  const { type, day } = useParams()
  const task = tasks.find(t => t.type === type && t.day === Number(day))
  if (!task) return <NotFound/>
  return <Detail key={type + day} task={task}/>
}

function Detail({ task }) {
  const files = filesFor(task)
  const examples = task.type === 'javascript' ? commentedExamples(task.day, files[0]?.code ?? '') : []
  const [example, setExample] = useState(examples.length ? 1 : 0)
  const [tab, setTab] = useState('output')
  const [fileIndex, setFileIndex] = useState(0)
  const [revision, setRevision] = useState(0)
  const related = tasks.filter(t => t.type === task.type)
  const index = related.indexOf(task)
  return <>
    <Header category={task.type}/>
    <main className="shell detail-shell">
      <Link className="back-link" to={'/?category=' + task.type}><Icon name="back" size={17}/> Back to tasks</Link>
      <div className="detail-heading">
        <TechIcon type={task.type}/>
        <div><div className="eyebrow">{label(task.type)} · DAY {String(task.day).padStart(2,'0')}</div>
          <h1>{task.title}</h1><p>{task.description}</p></div>
      </div>
      <div className="detail-panel">
        <div className="panel-toolbar">
          <div className="panel-tabs">
            <button onClick={() => setTab('output')} className={tab === 'output' ? 'active' : ''}><Icon name="play" size={16}/> Output</button>
            <button onClick={() => setTab('source')} className={tab === 'source' ? 'active' : ''}><Icon name="code" size={17}/> Source code</button>
          </div>
          {tab === 'output' && <button className="refresh-button" onClick={() => setRevision(v => v + 1)}><Icon name="refresh" size={16}/> Restart</button>}
        </div>
        {tab === 'output' ? <div className="preview-area">
          {examples.length > 0 && <div className="example-picker">
            <label>Run example <select value={example} onChange={e => setExample(Number(e.target.value))}>
              <option value={0}>Original file</option>
              {examples.map((item, i) => <option key={item.name} value={i + 1}>{item.name} (uncommented)</option>)}
            </select></label>
          </div>}
          {task.type === 'react' && task.day === 11 && <p className="preview-note">Use fictional details for this local practice demo.</p>}
          {task.type === 'javascript'
            ? <iframe key={revision + '-' + example} title={'JavaScript day ' + task.day + ' console output'} sandbox="allow-scripts" srcDoc={javascriptPreview(example ? examples[example - 1].source : files[0]?.code ?? '')}/>
            : <iframe key={revision} className="react-frame" title={'React day ' + task.day + ' interactive output'} src={'/embed/react/' + task.day}/>}
        </div> : <div className="source-area">
          <div className="file-picker"><Icon name="file" size={16}/>
            <select aria-label="Select source file" value={fileIndex} onChange={e => setFileIndex(Number(e.target.value))}>
              {files.map((file, i) => <option value={i} key={file.name}>{file.name}</option>)}
            </select>
          </div>
          <pre><code>{files[fileIndex]?.code || 'No source file found.'}</code></pre>
        </div>}
      </div>
      <div className="detail-pagination">
        {index > 0 ? <Link to={taskUrl(related[index - 1])}><Icon name="back" size={17}/> Previous day</Link> : <span/>}
        {index < related.length - 1 && <Link to={taskUrl(related[index + 1])}>Next day <Icon name="arrow" size={17}/></Link>}
      </div>
    </main>
    <Footer/>
  </>
}

function NotFound() {
  return <main className="shell detail-shell"><h1>Page not found</h1><Link className="back-link" to="/">Back to portfolio</Link></main>
}

function App() {
  return <BrowserRouter><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/task/:type/:day" element={<TaskDetail/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes></BrowserRouter>
}

// The embedded document has its own router context.
const embedMatch = window.location.pathname.match(/^\/embed\/react\/(\d+)\/?$/)
createRoot(document.getElementById('root')).render(
  embedMatch ? <EmbeddedExercise day={Number(embedMatch[1])}/> : <App/>
)
