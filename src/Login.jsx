
import { Link } from 'react-router-dom'
import { useState } from 'react'
import './Login.css'

function Login() {
  const [message, setMessage] = useState('')

  function handleLogin(e) {
    e.preventDefault()

    const email = e.target.email.value
    const password = e.target.password.value

    const savedEmail = localStorage.getItem('email')
    const savedPassword = localStorage.getItem('password')

    if (email === savedEmail && password === savedPassword) {
      setMessage('Login successful!')
    } else {
      setMessage('Invalid email or password!')
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>IntellMeet <span>AI</span></h1>

        <p className="login-subtitle">Welcome Back!</p>

        <p className="login-description">
          Login to continue your smart meetings.
        </p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input type="email" name="email" placeholder="Enter your email" required />

          <label>Password</label>
          <input type="password" name="password" placeholder="Enter your password" required />

          <button type="submit" className="signin-btn">
            Sign In
          </button>
        </form>

        {message && <p>{message}</p>}

        <p className="signup-text">
          Don't have an account?
          <Link to="/register"> Sign Up</Link>
        </p>

        <p className="login-footer">© 2026 IntellMeet AI</p>
      </div>
    </div>
  )
}

export default Login
