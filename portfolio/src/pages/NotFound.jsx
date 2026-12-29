import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return <main className="shell detail-shell"><h1>Page not found</h1><Link className="back-link" to="/">Back to portfolio</Link></main>
}

