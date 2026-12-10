import { useState } from 'react';
const priorityClasses = {
  '1': 'priority-high list-group-item-danger',
  '2': 'priority-medium list-group-item-warning',
  '3': 'priority-low list-group-item-success',
};

function TodoItem({ todo, updateTodo, deleteTodo }) {
  const [editing, setEditing] = useState(false);
  const [draftText, setDraftText] = useState('');
  const [draftPriority, setDraftPriority] = useState('2');

  function startEditing(event) {
    event.preventDefault();
    setDraftText(todo.text);
    setDraftPriority(todo.priority);
    setEditing(true);
  }

  function handleSave(event) {
    event.preventDefault();

    const text = draftText.trim();
    if (!text) return;

    updateTodo(todo.id, { text, priority: draftPriority });
    setEditing(false);
  }
  if (editing) {
  return (
    <li
      data-testid="todo-item"
      className={`list-group-item ${priorityClasses[draftPriority]}`}
    >
      <form onSubmit={handleSave}>
        <label className="d-block mb-2">
          Description
          <textarea
            className="form-control"
            data-testid="update-todo-text"
            value={draftText}
            onChange={event => setDraftText(event.target.value)}
            required
          />
        </label>

        <label className="d-block mb-2">
          Priority
          <select
            className="form-select"
            data-testid="update-todo-priority"
            value={draftPriority}
            onChange={event => setDraftPriority(event.target.value)}
          >
            <option value="1">High</option>
            <option value="2">Medium</option>
            <option value="3">Low</option>
          </select>
        </label>

        <button type="submit" className="btn btn-success" data-testid="update-todo">
          Save
        </button>
      </form>
    </li>
  );
}
  return (
    <li
      data-testid="todo-item"
      className={`list-group-item d-flex align-items-center gap-3 ${priorityClasses[todo.priority]}`}
    >
      <label className="me-auto">
  <input
    type="checkbox"
    className="form-check-input me-2"
    checked={todo.completed}
    onChange={event => updateTodo(todo.id, { completed: event.target.checked })}
  />

  <span className={todo.completed ? 'text-decoration-line-through' : ''}>
    {todo.text}
  </span>
</label>

<a href="#" data-testid="edit-todo" onClick={startEditing}>
  Edit
</a>
      <a
      href="#"
      className="link-danger float-end"
      data-testid="delete-todo"
      onClick={event => {
        event.preventDefault();
        deleteTodo(todo.id);
      }}
      >
        Delete
      </a>
    </li>
  );
}

export default TodoItem;