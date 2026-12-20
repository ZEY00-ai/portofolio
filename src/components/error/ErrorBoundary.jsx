import { Component } from 'react'
import ErrorScreen from './ErrorScreen.jsx'

export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error(error, info.componentStack)
  }

  reset = () => this.setState({ error: null })

  render() {
    const { error } = this.state
    if (!error) return this.props.children

    const { fallback } = this.props
    if (fallback) return fallback({ error, reset: this.reset })

    return <ErrorScreen variant="error" message={error.message} onReset={this.reset} />
  }
}