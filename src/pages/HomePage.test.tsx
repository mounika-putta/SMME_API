import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import HomePage from '@/pages/HomePage'

describe('HomePage', () => {
  it('renders the Hello World heading', () => {
    render(<HomePage />)

    expect(screen.getByRole('heading', { level: 1, name: 'Hello World' })).toBeInTheDocument()
  })
})
