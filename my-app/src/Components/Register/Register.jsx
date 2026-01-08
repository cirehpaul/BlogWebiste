import React, { useState } from 'react'
import './RegisterSignup.css'


const Register = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const isGmail = email.endsWith('@gmail.com')
  const isPasswordMatch = password === confirmPassword && password !== ''

  const isDisabled = !isGmail || !isPasswordMatch

  return (
    <div className="register-container">
        <h2 className="register-title">Create Account</h2>
       
       <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {!isGmail && email && (
        <p className="error">Email must be a Gmail address</p>
      )}

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <input
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />

      {!isPasswordMatch && confirmPassword && (
        <p className="error">Passwords do not match</p>
      )}

      <button disabled={isDisabled}>
        Register
      </button>
    </div>
  )
}


export default Register
