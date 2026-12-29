import React, { Suspense } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { appFor } from '../files'
import PreviewBoundary from './PreviewBoundary'

export default function ReactPreview({ day }) {
  const loader = appFor(day)
  const App = React.useMemo(() => loader ? React.lazy(loader) : null, [loader])
  return <div className="embedded-preview">
    <PreviewBoundary key={day}>
      {App ? <Suspense fallback={<p>Loading exercise…</p>}><MemoryRouter initialEntries={['/']}><App/></MemoryRouter></Suspense> : <p>Preview unavailable.</p>}
    </PreviewBoundary>
  </div>
}

