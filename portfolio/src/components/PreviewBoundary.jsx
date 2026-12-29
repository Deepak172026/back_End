import React, { Component } from 'react'

export default class PreviewBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  render() {
    return this.state.error ? <div className="preview-error">This exercise could not render: {this.state.error.message}</div> : this.props.children
  }
}

