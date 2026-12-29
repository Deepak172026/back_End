import React from 'react'
import { tasks, label } from '../data'
import Icon from './Icon'
import GrowingTree from './GrowingTree'

const treeCategories = [
  { key: 'javascript', short: 'JS', label: 'JavaScript', color: '#FBBF24', count: tasks.filter(t => t.type === 'javascript').length },
  { key: 'react', short: 'React', label: 'React', color: '#A78BFA', count: tasks.filter(t => t.type === 'react').length },
]

export default function Hero({ category, selected, onSelectCategory, onSelectTask }) {
  const mode = category === 'all' ? 'categories' : category
  const fruits = category === 'all' ? [] : tasks.filter(t => t.type === category)
  return <section className="tree-hero" aria-label="Growing Tree backend portfolio">
    <div className="tree-intro">
      <div className="eyebrow"><Icon name="leaf" size={16}/> BACKEND PORTFOLIO</div>
      <h1>Deepak<span>.</span></h1>
      <p>Building strong JavaScript &amp; React foundations on the path to scalable backend systems.</p>
      <div className="hero-stack" aria-label="Focus areas">
        <span>JavaScript</span>
        <span>React</span>
        <span>Node &amp; MERN</span>
      </div>
    </div>
    <div className="tree-stage">
      <GrowingTree key={mode} mode={mode} categories={treeCategories} fruits={fruits} selected={selected} onSelectCategory={onSelectCategory} onSelectTask={onSelectTask}/>
      <div className="tree-caption">
        {category !== 'all' && <button type="button" className="tree-back-btn" onClick={() => onSelectCategory('all')}><Icon name="back" size={14}/> JS &amp; React</button>}
        <span className="status-dot"/>
        {category === 'all' ? 'Select JS or React to see all days' : `Showing ${label(category)} days · Select a day to explore`}
      </div>
    </div>
  </section>
}

