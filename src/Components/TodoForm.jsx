import { useState } from 'react';

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === '') {
      alert('Tugas tidak boleh kosong!');
      return;
    }
    onAddTodo(text.trim());
    setText('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Apa rencana tugasmu hari ini?"
        aria-label="Tugas baru"
      />
      <button type="submit" className="btn-primary">
        <span className="add-icon" aria-hidden="true">+</span>
        <span>Tambah tugas</span>
      </button>
    </form>
  );
}

export default TodoForm;