function TodoItem({ todo, onToggleTodo, onDeleteTodo }) {
  return (
    <li
      className={`todo-item-row${todo.completed ? ' is-completed' : ''}`}
    >
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => onToggleTodo(todo.id)}
        aria-label={`Tandai selesai: ${todo.text}`}
      />
      <span className="todo-text">
        {todo.text}
      </span>
      <button
        type="button"
        onClick={() => onDeleteTodo(todo.id)}
        className="btn-delete"
        aria-label={`Hapus tugas: ${todo.text}`}
      >
        Hapus
      </button>
    </li>
  );
}

export default TodoItem;