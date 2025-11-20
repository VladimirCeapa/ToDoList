import { useState } from "react";

const EditTodoForm = ({ task, editTodo }) => {
  const [value, setValue] = useState(task.task);
  const handleSubmit = (e) => {
    e.preventDefault();
    editTodo(value, task.id);
  };
  return (
    <form onSubmit={handleSubmit} className="TodoForm">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="todo-input"
      />
      <button onSubmit="submit" className="todo-btn">
        add task
      </button>
    </form>
  );
};

export default EditTodoForm;
