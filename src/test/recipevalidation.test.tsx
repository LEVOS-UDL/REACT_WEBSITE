import { render, screen, fireEvent} from '@testing-library/react'
import {test, expect, beforeEach, vi} from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import {useStore} from '../Zustand/Store'
import Recipeeditor from '../Pages/Recipeeditor'

beforeEach(() => {
    useStore.setState({ recipes: [] })
})
test('rejects recipe with fewer characters then requested', () => {
    vi.spyOn(window, 'alert').mockImplementation(() => {})
    render(
        <MemoryRouter>
            <Recipeeditor />
        </MemoryRouter>
    )
    fireEvent.change(screen.getByLabelText('RECIPE TITLE'),{
        target: {value: 'Pie'}
    })
    fireEvent.change(screen.getByLabelText('DESCRIPTION'),{
        target: {value: 'A simple pie with simply cheap ingredients'}
    })
    fireEvent.change(screen.getByLabelText('COOKING TIME'),{
        target: {value: '2 hours'}
    })
    fireEvent.click(screen.getByText('ADD Recipe'))
    expect(window.alert).toHaveBeenCalledWith('must be longer than 5 characters')
    
    expect(useStore.getState().recipes).toHaveLength(0)
})