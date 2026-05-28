import "./index.css";

const TodoItem = (props) => {
  const { todoDetails, toggleTodoStatus, deleteTodo } = props;
  const { id, title, isCompleted } = todoDetails;
  const completedClassName = isCompleted ? "completed-title" : "";

  const onChangeStatus = () => {
    toggleTodoStatus(id);
  };

  const onDeleteTodo = () => {
    deleteTodo(id);
  };

  return (
    <li className="todo-item">
      <label className="todo-check-container">
        <input
          className="todo-checkbox"
          type="checkbox"
          checked={isCompleted}
          onChange={onChangeStatus}
        />
        <span className={`todo-title ${completedClassName}`}>{title}</span>
      </label>
      <button className="delete-button" type="button" onClick={onDeleteTodo}>
        Delete
      </button>
    </li>
  );
};

export default TodoItem;
