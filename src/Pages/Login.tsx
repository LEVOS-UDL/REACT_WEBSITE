function Login(){
    return(
      <div className="wrapper">
        <form action="">
          <h1>Login</h1>
          <div className="input-box">
            <input type="text" placeholder="Username" required></input>
            <input type="password" placeholder="Password" required></input>
            <div className="forgot"></div>
          </div>
        </form>
      </div>
    )
}

export default Login