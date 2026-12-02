
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import './Register.css'

function Register() {
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  function handleRegister(e) {
    e.preventDefault()

    const name = e.target.fullname.value
    const email = e.target.email.value
    const password = e.target.password.value
    const confirmPassword = e.target.confirmPassword.value

    if (password !== confirmPassword) {
      setMessage('Passwords do not match!')
      return
    }

    localStorage.setItem('name', name)
    localStorage.setItem('email', email)
    localStorage.setItem('password', password)

    setMessage('Account created successfully!')

    setTimeout(() => {
      navigate('/')
    }, 1500)
  }

  return (
    <div className="register-page">
      <div className="register-card">
        <h1>IntellMeet <span>AI</span></h1>
        <h2>Create Account</h2>

        <p className="register-description">
          Join IntellMeet AI and make your meetings smarter.
        </p>

        <form onSubmit={handleRegister}>
          <label>Full Name</label>
          <input type="text" name="fullname" placeholder="Enter your full name" required />

          <label>Email Address</label>
          <input type="email" name="email" placeholder="Enter your email" required />

          <label>Password</label>
          <input type="password" name="password" placeholder="Create password" required />

          <label>Confirm Password</label>
          <input type="password" name="confirmPassword" placeholder="Confirm password" required />

          <button type="submit">Create Account</button>
        </form>

        {message && <p>{message}</p>}

        <p className="register-login">
          Already have an account?
          <Link to="/"> Login</Link>
        </p>

        <p className="register-footer">© 2026 IntellMeet AI</p>
      </div>
    </div>
  )
}

export default Register
