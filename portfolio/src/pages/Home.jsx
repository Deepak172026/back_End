import React from 'react'
import { useSearchParams } from 'react-router-dom'
import { tasks } from '../data'
import Header from '../components/Header'
import Hero from '../components/Hero'
import SelectedTask from '../components/SelectedTask'
import Footer from '../components/Footer'

export default function Home() {
  const [params, setParams] = useSearchParams()
  const category = ['javascript','react'].includes(params.get('category')) ? params.get('category') : 'all'
  const selected = tasks.find(task => task.type + '-' + task.day === params.get('task')) ?? null
  const panelRef = React.useRef(null)
  const triggerRef = React.useRef(null)
  React.useLayoutEffect(() => {
    if (!selected) return
    const frame = requestAnimationFrame(() => {
      const panel = panelRef.current
      if (!panel) return
      panel.focus({ preventScroll: true })
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      panel.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [selected])
  function selectTask(task) {
    triggerRef.current = document.activeElement
    if (selected === task) {
      panelRef.current?.focus({ preventScroll: true })
      panelRef.current?.scrollIntoView({ block: 'start' })
      return
    }
    const next = new URLSearchParams(params)
    next.set('task', task.type + '-' + task.day)
    setParams(next)
  }
  function closeTask() {
    const next = new URLSearchParams(params)
    next.delete('task')
    setParams(next, { replace: true })
    requestAnimationFrame(() => {
      if (triggerRef.current?.isConnected) triggerRef.current.focus()
    })
  }
  function filter(key) {
    setParams(key === 'all' ? {} : { category: key })
  }
  return <>
    <Header category={category}/>
    <main className="shell">
      <Hero category={category} selected={selected} onSelectCategory={filter} onSelectTask={selectTask}/>
      {selected && <SelectedTask key={selected.type + selected.day} task={selected} onClose={closeTask} panelRef={panelRef}/>}
      <section className="focus-strip" aria-label="Portfolio highlights">
        <article className="focus-card">
          <div className="eyebrow">01 · CORE LOGIC</div>
          <h3>JavaScript &amp; Async</h3>
          <p>Closures, array transformations, promises, and error handling that power server-side code.</p>
        </article>
        <article className="focus-card">
          <div className="eyebrow">02 · CLIENT INTERFACES</div>
          <h3>React &amp; Routing</h3>
          <p>Reusable components, state management, CRUD flows, and effect lifecycles.</p>
        </article>
        <article className="focus-card">
          <div className="eyebrow">03 · NEXT MILESTONE</div>
          <h3>MERN Backend</h3>
          <p>Applying these daily fundamentals to REST APIs, Node.js, Express, and MongoDB.</p>
        </article>
      </section>
    </main>
    <Footer/>
  </>
}

