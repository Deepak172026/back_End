import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { label, taskUrl } from '../data'
import { filesFor, commentedExamples, javascriptPreview } from '../files'
import Icon from './Icon'
import TaskTags from './TaskTags'

export default function SelectedTask({ task, onClose, panelRef }) {
  const files = filesFor(task)
  const examples = task.type === 'javascript' ? commentedExamples(task.day, files[0]?.code ?? '') : []
  const [example, setExample] = useState(examples.length ? 1 : 0)
  const [revision, setRevision] = useState(0)
  const [shareState, setShareState] = useState('idle')
  const location = useLocation()
  const shareUrl = window.location.origin + location.pathname + location.search
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setShareState('copied')
    } catch {
      setShareState('manual')
    }
  }
  React.useEffect(() => {
    const onKeyDown = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])
  return <section className="selected-task" ref={panelRef} tabIndex={-1} aria-label="Selected task">
    <div className="selected-heading">
      <div><div className="eyebrow">DAY {task.day} · {label(task.type)}</div>
        <h2>{task.title}</h2><p>{task.description}</p><TaskTags tags={task.tags}/></div>
      <button className="close-task" onClick={onClose} aria-label="Close task card">×</button>
    </div>
    <div className="selected-toolbar">
      <span><Icon name="play" size={16}/> Live output</span>
      <div className="toolbar-actions">
        <button className="refresh-button" onClick={copyLink}><Icon name={shareState === 'copied' ? 'check' : 'copy'} size={16}/> {shareState === 'copied' ? 'Link copied' : 'Copy link'}</button>
        <button className="refresh-button" onClick={() => setRevision(v => v + 1)}><Icon name="refresh" size={16}/> Restart</button>
      </div>
    </div>
    {shareState === 'manual' && <label className="share-fallback">Copy this task link
      <input readOnly value={shareUrl} onFocus={event => event.target.select()} onClick={event => event.target.select()}/>
    </label>}
    <span className="sr-only" role="status">{shareState === 'copied' ? 'Task link copied.' : shareState === 'manual' ? 'Select the link to copy it.' : ''}</span>
    {examples.length > 0 && <div className="example-picker"><label>Run example
      <select value={example} onChange={e => setExample(Number(e.target.value))}>
        <option value={0}>Original file</option>
        {examples.map((item, i) => <option value={i + 1} key={item.name}>{item.name}</option>)}
      </select>
    </label></div>}
    {task.type === 'react' && task.day === 11 && <p className="preview-note">Use fictional details for this local practice demo.</p>}
    <div className="preview-area">
      {task.type === 'javascript'
        ? <iframe key={revision + '-' + example} title={'JavaScript day ' + task.day + ' output'} sandbox="allow-scripts" srcDoc={javascriptPreview(example ? examples[example - 1].source : files[0]?.code ?? '')}/>
        : <iframe key={revision} className={'react-frame' + (task.day === 12 ? ' effect-frame' : '')} title={'React day ' + task.day + ' output'} src={'/embed/react/' + task.day}/>}
    </div>
    <Link className="task-page-link" to={taskUrl(task)}><Icon name="code" size={17}/> Open source and task page <Icon name="arrow" size={16}/></Link>
  </section>
}

