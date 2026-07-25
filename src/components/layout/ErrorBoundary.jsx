import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Portfolio crashed:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-6 bg-base">
          <h1 className="font-display text-2xl font-semibold gradient-text">Something went wrong</h1>
          <p className="text-white/60 max-w-md">
            The page hit an unexpected error. Try refreshing — if it keeps happening, please let me know.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-2 bg-gradient-to-r from-primary to-secondary px-6 py-3 rounded-full text-sm font-medium shadow-glow"
          >
            Reload Page
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
