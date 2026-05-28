import "./index.css";

const emptyContent = {
  ALL: "No tasks yet. Add your first task above.",
  ACTIVE: "No active tasks. Nice work.",
  COMPLETED: "No completed tasks yet.",
};

const EmptyView = (props) => {
  const { activeFilterId } = props;

  return (
    <div className="empty-view-container">
      <p className="empty-view-text">{emptyContent[activeFilterId]}</p>
    </div>
  );
};

export default EmptyView;
