import {Link, Outlet} from 'react-router-dom'

function Navigation(){
    return(
        <>
        <header className='Header'>
            
            <nav aria-label='Main-NAV'>
                <Link to="/Collection" className='Logo'>Collection</Link>
                <Link to="/">Home</Link>
                <Link to="/Favourites">Favourites</Link>
                <Link to="/Login">Login</Link>
                <Link to="/Recipes">Add Recipes</Link>
            </nav>
        </header>

        <main className='Main-Site'>
            <Outlet />
        </main>
        
        <footer className="Footer">
            <p>FOOTER TEMP INFO</p>
        </footer>

      </>
    )
}

export default Navigation