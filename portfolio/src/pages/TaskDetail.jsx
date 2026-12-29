import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { tasks, label, taskUrl } from '../data'
import { filesFor, commentedExamples, javascriptPreview } from '../files'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Icon from '../components/Icon'
import TechIcon from '../components/TechIcon'
import TaskTags from '../components/TaskTags'
import NotFound from './NotFound'

export default function TaskDetail() {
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
  const [copied, setCopied] = useState(false)
  const related = tasks.filter(t => t.type === task.type)
  const index = related.indexOf(task)
  async function copyCode() {
    const code = files[fileIndex]?.code
    if (!code) return
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }
  return <>
    <Header category={task.type}/>
    <main className="shell detail-shell">
      <Link className="back-link" to={'/?category=' + task.type}><Icon name="back" size={17}/> Back to tasks</Link>
      <div className="detail-heading">
        <TechIcon type={task.type}/>
        <div><div className="eyebrow">{label(task.type)} · DAY {String(task.day).padStart(2,'0')}</div>
          <h1>{task.title}</h1><p>{task.description}</p><TaskTags tags={task.tags}/></div>
      </div>
      <div className="detail-panel">
        <div className="panel-toolbar">
          <div className="panel-tabs">
            <button onClick={() => setTab('output')} className={tab === 'output' ? 'active' : ''}><Icon name="play" size={16}/> Output</button>
            <button onClick={() => setTab('source')} className={tab === 'source' ? 'active' : ''}><Icon name="code" size={17}/> Source code</button>
          </div>
          {tab === 'output'
            ? <button className="refresh-button" onClick={() => setRevision(v => v + 1)}><Icon name="refresh" size={16}/> Restart</button>
            : <button className="refresh-button" onClick={copyCode} disabled={!files[fileIndex]?.code}><Icon name={copied ? 'check' : 'copy'} size={15}/> {copied ? 'Copied' : 'Copy'}</button>}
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
            : <iframe key={revision} className={task.day === 12 ? 'react-frame effect-frame' : 'react-frame'} title={'React day ' + task.day + ' interactive output'} src={'/embed/react/' + task.day}/>}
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

