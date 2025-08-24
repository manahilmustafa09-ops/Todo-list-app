import TodoItem from "./TodoItem";
import "./TodoList.css";

function TodoList({ todos, deleteTodo, toggleTodo, updateTodo }) {
  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <p className="msg">No todos yet!</p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleTodo={toggleTodo}
            updateTodo={updateTodo}
          />
        ))
      )}
    </div>
  );
}

export default TodoList;
