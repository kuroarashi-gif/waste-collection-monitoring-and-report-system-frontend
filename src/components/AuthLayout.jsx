import logo from "../assets/logo.png"

function AuthLayout({ children }) {
  return (
    <div className="auth-container">
      <div className="left-side">
        <img src={logo} alt="Waste Collection Logo" className="logo" />
        <h1>Waste Collection System</h1>
      </div>

      <div className="right-side">
        {children}
      </div>
    </div>
  )
}

export default AuthLayout