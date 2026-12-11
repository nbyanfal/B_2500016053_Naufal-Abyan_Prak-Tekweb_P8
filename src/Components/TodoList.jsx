import TodoItem from './TodoItem';

function TodoList({ todos, onToggleTodo, onDeleteTodo }) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-orbit" aria-hidden="true">
          <span>✦</span>
        </span>
        <p className="empty-title">
          Belum ada tugas
        </p>
        <p className="empty-description">
          Tambahkan tugas baru di atas untuk mulai mencatat aktivitasmu.
        </p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleTodo={onToggleTodo}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;