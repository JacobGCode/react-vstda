import { useState } from 'react';
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import './App.css'

function App() {
  const [todos, setTodos] = useState([]);

  function addTodo(text, priority) {
    const newTodo = {
      id: crypto.randomUUID(),
      text,
      priority,
      completed: false,
    };

    setTodos(currentTodos => [...currentTodos, newTodo]);
  }
  
  function deleteTodo(idToDelete) {
  setTodos(currentTodos =>
    currentTodos.filter(todo => todo.id !== idToDelete)
  );
}

  function updateTodo(idToUpdate, changes) {
  setTodos(currentTodos =>
    currentTodos.map(todo =>
      todo.id === idToUpdate ? { ...todo, ...changes } : todo
    )
  );
}
  return (
    <main className="container py-4">
  <h1>Very Simple Todo App</h1>
  <p>Track all of the things.</p>

  <div className="row g-3">

    <section className="col-md-4">
      <h2>Add New Todo</h2>
      <TodoForm addTodo={addTodo} />
    </section>

    <section className="col-md-8">
      <h2>View Todos</h2>
      <TodoList todos={todos} updateTodo={updateTodo} deleteTodo={deleteTodo} />
    </section>

  </div>
</main>
  )
}

export default App
