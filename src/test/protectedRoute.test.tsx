import {render, screen} from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { test, expect, beforeEach} from 'vitest'
import { useStore } from '../Zustand/Store'
import ProtectedRoute from '../Components/protectedroute'

beforeEach(() => {
    useStore.setState({loggedin: false})
})

test('redirects users who are logged out to login', () => {
    render(
        <MemoryRouter initialEntries={['/Collection']}>
            <Routes>
                <Route path='/Collection' element={<ProtectedRoute>
                    <p>Collection page</p>
                </ProtectedRoute>} />
                <Route path='/Login' element={<p>Login page</p>}></Route>
            </Routes>
        </MemoryRouter>
    )
    expect(screen.getByText('Login page')).toBeInTheDocument()
})