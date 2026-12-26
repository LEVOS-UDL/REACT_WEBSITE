import { useStore } from "../Zustand/Store"
import { useNavigate } from "react-router-dom"


function Login(){

  const login = useStore((state) => state.login)
  const loggedin = useStore((state) => state.loggedin)
  const logout = useStore((state) => state.logout)
  const Navigate = useNavigate()

    return(
      <div className="login-wrapper">
        {loggedin && (<button onClick={() => {logout()
          Navigate("/")
        }}>Logout</button>)}
        <form onSubmit={(event) =>{ event.preventDefault()
          login()
        }}>
          {loggedin && <p>Signing in...</p>}
          <h1>Login</h1>
          <div className="input-box">
            <input type="text" placeholder="Username" required></input>
            <input type="password" placeholder="Password" required></input>
            <div className="forgot">
              <label><input type="checkbox" />remember me</label>
              <a href="#">forgot passowrd?</a>
            </div>
            <button type="submit" className="loginbtn">Login</button>
            <div className="register">
              <p>No account?<a href="#">register</a></p>
            </div>
          </div>
        </form>
      </div>
    )
}

export default Login