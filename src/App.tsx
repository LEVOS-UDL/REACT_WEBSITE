import { HashRouter, Routes, Route} from 'react-router-dom';
import './App.css'
import Navigation from './Components/Navigation'
import Homepage from './Pages/Homepage'
import Favourites from './Pages/Favourites'
import Login from './Pages/Login'
import Missing from './Pages/Missing'
import Recipedetail from './Pages/Recipedetail'
import Recipeeditor from './Pages/Recipeeditor'



function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path='/Recipes/:id' element={<Recipedetail />} />
        <Route path='/Recipes/:id' element={<Navigation />} />
        <Route path='/Recipes/:id' element={<Homepage />} />
        <Route path='/Recipes/:id' element={<Favourites />} />
        <Route path='/Recipes/:id' element={<Missing />} />
        <Route path='/Recipes/:id' element={<Login />} />
        <Route path='/Recipes/:id' element={<Recipeeditor />} />
      </Routes>
      <Navigation />
      <Homepage />
      <Favourites />
      <Login />
      <Missing />
      <Recipedetail />
      <Recipeeditor />
    </HashRouter>

  )
}

export default App
