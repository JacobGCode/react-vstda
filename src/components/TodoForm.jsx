import { useState } from 'react';

function TodoForm({ addTodo }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('2');

  function handleSubmit(event) {
    event.preventDefault();

    const description = text.trim();
    if (description.length === 0) return;

    addTodo(description, priority);
    setText('');
    setPriority('2');
  }
  return (
    <form onSubmit={handleSubmit}>
  <div className="mb-3">
    <label htmlFor="todo-text" className="form-label">
      I want to...
    </label>
    <textarea
      id="todo-text"
      className="form-control"
      data-testid="create-todo-text"
      rows={3}
      value={text}
      onChange={event => setText(event.target.value)}
    />
  </div>

  <div className="mb-3">
    <label htmlFor="todo-priority" className="form-label">
      How much of a priority is this?
    </label>
    <select
      id="todo-priority"
      className="form-select"
      data-testid="create-todo-priority"
      value={priority}
      onChange={event => setPriority(event.target.value)}
    >
      <option value="1">High</option>
      <option value="2">Medium</option>
      <option value="3">Low</option>
    </select>
  </div>

  <button
    type="submit"
    className="btn btn-success w-100"
    data-testid="create-todo"
  >
    Add
  </button>
</form>
  );
}

export default TodoForm;
