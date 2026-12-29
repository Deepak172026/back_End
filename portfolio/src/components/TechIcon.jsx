import React from 'react'
import Icon from './Icon'

export default function TechIcon({ type }) {
  return <span className={'tech-icon ' + type}>{type === 'javascript' ? 'JS' : <Icon name="react" size={25}/>}</span>
}

