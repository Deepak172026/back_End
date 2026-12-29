import React from 'react'
import { label } from '../data'
import Icon from './Icon'
import TechIcon from './TechIcon'
import TaskTags from './TaskTags'

export default function TaskRow({ task, selected, onSelect }) {
  return <button type="button" className={'task-row' + (selected ? ' current' : '')}
    aria-pressed={selected} onClick={() => onSelect(task)}>
    <TechIcon type={task.type}/>
    <span className="row-copy"><span className="row-meta">Day {task.day} · {label(task.type)}</span>
      <strong>{task.title}</strong></span>
    <TaskTags tags={task.tags}/>
    <span className="row-arrow"><Icon name="arrow" size={19}/></span>
  </button>
}

