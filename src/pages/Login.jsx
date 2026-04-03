import { useNavigate } from "react-router-dom"
import { useState } from "react"
import AuthLayout from "../components/AuthLayout"
import api from "../services/api"

function Login() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: "",
    password: "",
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      const res = await api.post("/login", form)

      alert("Login Successful")
      navigate("/dashboard")

    } catch (err) {
      alert(err.response?.data?.message || "Login failed")
    }
  }

  return (
    <AuthLayout>
      <div className="form-box">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />

          <button type="submit">Login</button>
        </form>
      </div>
    </AuthLayout>
  )
}

export default Login