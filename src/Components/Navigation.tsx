import {Link, Outlet} from 'react-router-dom'

function Navigation(){
    return(
        <>
        <header className='Header'>
            <Link to="/" className='Logo'>Collection</Link>
            <nav aria-label='Main-NAV'>
                <Link to="/">Home</Link>
                <Link to="/Favourites">Favourites</Link>
                <Link to="/Login">Login</Link>
                <Link to="/Recipes/New">Add Recipes</Link>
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