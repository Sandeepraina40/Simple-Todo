// A small component for a single todo row.
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="todo-item">
      <label className="todo-main">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span
          className={
            todo.completed ? 'todo-text todo-text-completed' : 'todo-text'
          }
        >
          {todo.text}
        </span>
      </label>

      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        className="danger-button"
      >
        Delete
      </button>
    </li>
  )
}

export default TodoItem

