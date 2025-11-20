import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import EditTodoForm from "./EditTodoForm";
import TodoForm from "./TodoForm";
import Todo from "./Todo";
import SearchButtons from "./SearchButtons";

const TodoWrapper = () => {
  const [todos, setTodos] = useState([]);
  const [all, setAll] = useState(true);
  const [done, setDone] = useState({ isDone: false, arr: [] });
  const [undone, setUnDone] = useState({ isUnDone: false, arr: [] });

  const serch = () => {
    if (done.isDone) {
      return done.arr;
    }
    if (undone.isUnDone) {
      return undone.arr;
    }
    if (all) {
      return todos;
    }
  };

  const addTodo = (todo) => {
    setTodos([
      ...todos,
      { id: uuidv4(), task: todo, completed: false, isEditing: false },
    ]);
  };
  const deleteTodo = (id) => {
    setTodos(serch().filter((todo) => todo.id !== id));
  };
  const toggleCompleted = (id) => {
    setTodos(
      serch().map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };
  const editTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isEditing: !todo.isEditing } : todo
      )
    );
  };
  const editTask = (task, id) => {
    setTodos(
      serch().map((todo) =>
        todo.id === id ? { ...todo, task, isEditing: !todo.isEditing } : todo
      )
    );
  };
  return (
    <div className="TodoWrapper">
      <h1>Get Things Done!</h1>
      <TodoForm addTodo={addTodo} />
      <SearchButtons
        todos={todos}
        setAll={setAll}
        setDone={setDone}
        setUnDone={setUnDone}
      />
      {serch().map((todo) =>
        todo.isEditing ? (
          <EditTodoForm editTodo={editTask} task={todo} />
        ) : (
          <Todo
            key={todo.id}
            task={todo}
            deleteTodo={deleteTodo}
            editTodo={editTodo}
            toggleCompleted={toggleCompleted}
          />
        )
      )}
    </div>
  );
};

export default TodoWrapper;
