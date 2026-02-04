import { useState } from 'react'
import TodoList from './TodoList.jsx'

// The part of the app that shows after login:
// it owns the todo state and renders the header + list.
function TodoApp({ user, onLogout }) {
  const [newTodo, setNewTodo] = useState('')
  const [todos, setTodos] = useState([])

  function handleAddTodo(event) {
    event.preventDefault()

    if (!newTodo.trim()) {
      return
    }

    const todo = {
      id: Date.now(),
      text: newTodo.trim(),
      completed: false,
    }

    setTodos((prevTodos) => [...prevTodos, todo])
    setNewTodo('')
  }

  function toggleTodo(id) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  function deleteTodo(id) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id))
  }

  return (
    <div className="app">
      <header className="header">
        <h1 className="app-title">Simple Todo</h1>
        <div className="user-info">
          <span className="username">Hi, {user.name}!</span>
          <button onClick={onLogout} className="secondary-button">
            Log out
          </button>
        </div>
      </header>

      <main>
        <section className="card todo-card">
          <h2>Your todos</h2>

          <form onSubmit={handleAddTodo} className="form todo-form">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="Add a new todo..."
            />
            <button type="submit" className="primary-button">
              Add
            </button>
          </form>

          <TodoList
            todos={todos}
            onToggleTodo={toggleTodo}
            onDeleteTodo={deleteTodo}
          />
        </section>
      </main>
    </div>
  )
}

export default TodoApp

