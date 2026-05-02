import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import App from '../App'

describe('App Component', () => {
  it('renders the header and welcome message', () => {
    render(<App />)
    expect(screen.getByText(/Election Assistant/i)).toBeInTheDocument()
    expect(screen.getByText(/Hello! I am your Election Process Assistant/i)).toBeInTheDocument()
  })

  it('updates input field when typing', () => {
    render(<App />)
    const input = screen.getByPlaceholderText(/Ask about voter registration/i)
    fireEvent.change(input, { target: { value: 'How to register?' } })
    expect(input.value).toBe('How to register?')
  })

  it('shows interactive timeline', () => {
    render(<App />)
    expect(screen.getByText(/Election Roadmap/i)).toBeInTheDocument()
    expect(screen.getByText(/Registration/i)).toBeInTheDocument()
  })
})
