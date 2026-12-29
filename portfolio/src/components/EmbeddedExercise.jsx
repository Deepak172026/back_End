import React from 'react'
import { tasks } from '../data'
import ReactPreview from './ReactPreview'
import EffectExamples from './EffectExamples'

export default function EmbeddedExercise({ day }) {
  const task = tasks.find(t => t.type === 'react' && t.day === day)
  return <main className="embed-page">
    {task ? day === 12 ? <EffectExamples/> : <ReactPreview day={day}/> : <p>Exercise not found.</p>}
  </main>
}

