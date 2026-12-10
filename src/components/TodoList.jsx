import TodoItem from './TodoItem';

function TodoList({ todos, updateTodo, deleteTodo }) {
  if (todos.length === 0) {
    return <p className="alert alert-info">Add your first todo to get started.</p>
  }
  return (
    <ul className="list-group">

      {todos.map(todo => (
        <TodoItem key={todos.id} todo={todo} updateTodo={updateTodo} deleteTodo={deleteTodo} />
      ))}
      
    </ul>
  );
}

export default TodoList;
