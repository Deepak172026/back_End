import React from 'react'

export default function TaskTags({ tags }) {
  if (!tags?.length) return null
  return <span className="tag-list">{tags.map(tag => <span key={tag} className="tag-pill">{tag}</span>)}</span>
}

