import { useState } from 'react'

// A small, reusable login form component.
// It does NOT decide what "logged in" means.
// Instead, it calls onLogin(username) when the form is valid.
function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!username.trim() || !password.trim()) {
      alert('Please enter a username and password.')
      return
    }

    onLogin(username.trim())

    setUsername('')
    setPassword('')
  }

  return (
    <div className="app">
      <h1 className="app-title">Simple Login + Todo</h1>

      <div className="card login-card">
        <h2>Log in</h2>

        <form onSubmit={handleSubmit} className="form">
          <label className="field">
            <span>Username</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter any name"
            />
          </label>

          <label className="field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter any password"
            />
          </label>

          <button type="submit" className="primary-button">
            Log in
          </button>
        </form>

        <p className="hint">
          This is a demo. Any username and password will log you in.
        </p>
      </div>
    </div>
  )
}

export default Login

