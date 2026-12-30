import { MemoryRouter, Routes, Route } from "react-router-dom";
import { test, expect, vi } from 'vitest'
import Recipedetail from "../Pages/Recipedetail";
import {render, screen} from '@testing-library/react'


test('displays correct recipe details', async() => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [
            {
                "id": 1,
                "description": "A delicious homemade pizza made simply",
                "difficulty": "easy",
                "cookingtime": "1 hour",
                "title": "Pizza",
                "image": "/imgs/Pizza.webp"
            }
        ]
    }))

    render(
        <MemoryRouter initialEntries={['/recipes/1']}>
            <Routes>
                <Route path="/Recipes/:id" element={<Recipedetail />} />
            </Routes>
        </MemoryRouter>
    )

    expect(await screen.findByText('Pizza')).toBeInTheDocument()
    vi.unstubAllGlobals()
})
