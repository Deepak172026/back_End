import React from 'react'
import { Link } from 'react-router-dom'
import { tasks } from '../data'
import Icon from './Icon'

const navCounts = {
  all: tasks.length,
  javascript: tasks.filter(t => t.type === 'javascript').length,
  react: tasks.filter(t => t.type === 'react').length,
}

export default function Header({ category = 'all' }) {
  return <header className="site-header">
    <div className="shell header-inner">
      <Link to="/" className="brand" aria-label="Code portfolio home">
        <span className="brand-mark"><Icon name="leaf" size={20}/></span>
        <span className="brand-text">Growing <span className="brand-light">Tree</span></span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        {[['all','Overview'],['javascript','JavaScript'],['react','React']].map(([key, text]) =>
          <Link key={key} to={key === 'all' ? '/' : '/?category=' + key} className={category === key ? 'nav-active' : ''}>
            <span>{text}</span>
            <span className="nav-count">{navCounts[key]}</span>
          </Link>)}
      </nav>
      <div className="header-badge"><span className="status-dot"/> Backend Portfolio</div>
    </div>
  </header>
}

