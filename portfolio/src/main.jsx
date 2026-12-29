import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import EmbeddedExercise from './components/EmbeddedExercise'
import { captureEffectConsole } from './components/EffectExamples'
import './style.css'

// Each exercise frame has its own router and document.
const embedMatch = window.location.pathname.match(/^\/embed\/react\/(\d+)\/?$/)
if (embedMatch && Number(embedMatch[1]) === 12) captureEffectConsole()

createRoot(document.getElementById('root')).render(
  embedMatch ? <EmbeddedExercise day={Number(embedMatch[1])}/> : <App/>
)
