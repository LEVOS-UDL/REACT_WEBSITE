import { render, screen } from '@testing-library/react'
import { test, expect, vi } from 'vitest'
import Recipegrid from '../Components/Recipegrid'

test('recipe render', async() => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
        ok: true,
        json: async() => []
    }))
    render(<Recipegrid />)
    expect(await screen.findByText('no recipes')).toBeInTheDocument()
    vi.unstubAllGlobals()
})