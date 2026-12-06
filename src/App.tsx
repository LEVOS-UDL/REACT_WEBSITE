import { HashRouter} from 'react-router-dom';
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
