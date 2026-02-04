import { useState } from 'react'
import './App.css'
import Login from './components/Login.jsx'
import TodoApp from './components/TodoApp.jsx'

// Very small App component.
// It only decides:
// - Is the user logged in?
// - If not, show <Login />
// - If yes, show <TodoApp />
function App() {
  const [user, setUser] = useState(null)

  function handleLogin(username) {
    setUser({ name: username })
  }

  function handleLogout() {
    setUser(null)
  }

  if (!user) {
    return <Login onLogin={handleLogin} />
  }

  return <TodoApp user={user} onLogout={handleLogout} />
}

export default App
