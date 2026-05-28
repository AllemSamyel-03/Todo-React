import "./index.css";

const FilterTabs = (props) => {
  const { eachOption, activeFilterId, updateActiveFilterId } = props;
  const { id, displayText } = eachOption;

  const activeTabClassName = activeFilterId === id ? "active-tab-btn" : "";

  const onClickFilter = () => {
    updateActiveFilterId(id);
  };

  return (
    <li className="tab-item">
      <button
        className={`tab-button ${activeTabClassName}`}
        type="button"
        onClick={onClickFilter}
      >
        {displayText}
      </button>
    </li>
  );
};

export default FilterTabs;
