import "./index.css";

const TodoStats = (props) => {
  const { activeCount, completedCount, clearCompletedTodos } = props;

  return (
    <div className="stats-container">
      <div className="stats-group">
        <p className="stat-text">
          <span className="stat-count">{activeCount}</span> active
        </p>
        <p className="stat-text">
          <span className="stat-count">{completedCount}</span> completed
        </p>
      </div>
      {completedCount > 0 && (
        <button
          className="clear-button"
          type="button"
          onClick={clearCompletedTodos}
        >
          Clear Completed
        </button>
      )}
    </div>
  );
};

export default TodoStats;
