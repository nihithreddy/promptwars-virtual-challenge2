import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';
import React from 'react';

describe('App Component', () => {
  it('renders the main heading', () => {
    render(<App />);
    expect(screen.getByText(/Election Assistant/i)).toBeDefined();
  });

  it('renders the chat input', () => {
    render(<App />);
    expect(screen.getByPlaceholderText(/Ask about voter registration/i)).toBeDefined();
  });

  it('renders the send button', () => {
    render(<App />);
    expect(screen.getByText(/Send/i)).toBeDefined();
  });
});
