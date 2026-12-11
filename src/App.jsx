import { useState } from 'react';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('semua');

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'aktif') return !todo.completed;
    if (filter === 'selesai') return todo.completed;
    return true;
  });

  const totalTodos = todos.length;
  const completedTodos = todos.filter((todo) => todo.completed).length;
  const progressPercent = totalTodos === 0 ? 0 : Math.round((completedTodos / totalTodos) * 100);

  return (
    <main className="app-shell">
      <section className="app-card" aria-labelledby="app-title">
        <header className="app-header">
          <h2 id="app-title">
            Aplikasi To-Do List
          </h2>
          <p>
            Kelola dan pantau progres tugas harianmu dengan rapi.
          </p>
        </header>

        <section className="progress-card" aria-label="Ringkasan progres tugas">
          <div className="progress-meta">
            <span>
              <span className="stat-label">Total tugas</span>
              <strong className="stat-total">{totalTodos}</strong>
              <span className="stat-divider" aria-hidden="true">/</span>
              <span className="stat-label">Selesai</span>
              <strong className="stat-completed">{completedTodos}</strong>
            </span>
            <span className="progress-percent">{progressPercent}%</span>
          </div>

          <div
            className="progress-track"
            role="progressbar"
            aria-label="Progres penyelesaian tugas"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={progressPercent}
          >
            <div
              className={`progress-fill${progressPercent === 100 && totalTodos > 0 ? ' is-complete' : ''}`}
              style={{
                width: `${progressPercent}%`,
              }}
            />
          </div>
          <span className="progress-caption">
            {totalTodos === 0 ? 'Satu langkah kecil bisa memulai hari.' : `${totalTodos - completedTodos} tugas lagi menuju target.`}
          </span>
        </section>

        {totalTodos > 0 && completedTodos === totalTodos && (
          <div className="completion-banner" role="status">
            <span className="completion-sparkle" aria-hidden="true">✦</span>
            Semua tugas telah selesai! Kerja bagus!
          </div>
        )}

        <TodoForm onAddTodo={addTodo} />

        <div className="filter-tabs" role="group" aria-label="Filter tugas">
          <button
            type="button"
            className={`filter-pill${filter === 'semua' ? ' is-active' : ''}`}
            aria-pressed={filter === 'semua'}
            onClick={() => setFilter('semua')}
          >
            Semua ({totalTodos})
          </button>
          <button
            type="button"
            className={`filter-pill${filter === 'aktif' ? ' is-active' : ''}`}
            aria-pressed={filter === 'aktif'}
            onClick={() => setFilter('aktif')}
          >
            Aktif ({totalTodos - completedTodos})
          </button>
          <button
            type="button"
            className={`filter-pill${filter === 'selesai' ? ' is-active' : ''}`}
            aria-pressed={filter === 'selesai'}
            onClick={() => setFilter('selesai')}
          >
            Selesai ({completedTodos})
          </button>
        </div>

        <TodoList
          todos={filteredTodos}
          onToggleTodo={toggleTodo}
          onDeleteTodo={deleteTodo}
        />
      </section>
    </main>
  );
}

export default App;