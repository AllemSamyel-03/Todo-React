import { useState } from "react";
import "./index.css";

const TodoForm = (props) => {
  const { addTodo } = props;
  const [todoTitle, setTodoTitle] = useState("");
  const [showError, setShowError] = useState(false);

  const onChangeTodoTitle = (event) => {
    setTodoTitle(event.target.value);
    setShowError(false);
  };

  const onSubmitTodo = (event) => {
    event.preventDefault();

    if (todoTitle.trim() === "") {
      setShowError(true);
    } else {
      addTodo(todoTitle.trim());
      setTodoTitle("");
    }
  };

  return (
    <form className="todo-form" onSubmit={onSubmitTodo}>
      <div className="input-container">
        <label className="input-label" htmlFor="todoInput">
          Task
        </label>
        <input
          id="todoInput"
          className="todo-input"
          type="text"
          value={todoTitle}
          onChange={onChangeTodoTitle}
          placeholder="Enter a task"
        />
      </div>
      <button className="add-button" type="submit">
        Add Task
      </button>
      {showError && <p className="error-message">Please enter a task.</p>}
    </form>
  );
};

export default TodoForm;
