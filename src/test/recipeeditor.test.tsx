import {render, screen, fireEvent} from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { test, expect, beforeEach } from 'vitest'
import Recipeeditor from '../Pages/Recipeeditor'
import { useStore } from '../Zustand/Store'

beforeEach(() => {
    useStore.setState({
        recipes:[],
    })
})

test('adds recipe', () => {
    render(
        <MemoryRouter>
            <Recipeeditor />
        </MemoryRouter>
    )

    fireEvent.change(screen.getByLabelText('RECIPE TITLE'), {
        target: {value: 'Pizza'}
    })
    fireEvent.change(screen.getByLabelText('DESCRIPTION'), {
        target: {value: "A delicious homemade pizza made simply"}
    })
    fireEvent.change(screen.getByLabelText('COOKING TIME'), {
        target: {value: "1 hour"}
    })

    fireEvent.click(screen.getByText('ADD Recipe'))
    expect(useStore.getState().recipes).toHaveLength(1)
    expect(useStore.getState().recipes[0].title).toBe('Pizza')
})