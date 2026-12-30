import { HashRouter, Routes, Route} from 'react-router-dom';
import './App.css'
import Navigation from './Components/Navigation'
import Homepage from './Pages/Homepage'
import Favourites from './Pages/Favourites'
import Login from './Pages/Login'
import Missing from './Pages/Missing'
import Recipedetail from './Pages/Recipedetail'
import Recipeeditor from './Pages/Recipeeditor'
import Collection from './Pages/Collection'
import ProtectedRoute from './Components/protectedroute';



function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path='/Recipes/:id' element={<Recipedetail />} />
        <Route path='/Recipes/:id' element={<Navigation />} />
        <Route path='/' element={<Homepage />} />
        <Route path='/Favourites' element={<Favourites />} />
        <Route path='*' element={<Missing />} />
        <Route path='/Login' element={<Login />} />
        <Route path='/Recipes' element={<ProtectedRoute><Recipeeditor /></ProtectedRoute>} />
        <Route path='/Recipes/edit/:id' element={<Recipeeditor />} />
        <Route path='/Collection' element={<ProtectedRoute><Collection /></ProtectedRoute>} />
      </Routes>
      <Navigation />
    </HashRouter>

  )
}

export default App
