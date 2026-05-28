import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import FilterTabs from "./components/FilterTabs";
import TodoStats from "./components/TodoStats";
import TodoItem from "./components/TodoItem";
import EmptyView from "./components/EmptyView";
import "./App.css";

const storageKey = "reactTodoTasks";

const initialTodosList = [
  {
    id: uuidv4(),
    title: "Revise React components",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "Practice state and props",
    isCompleted: true,
  },
  {
    id: uuidv4(),
    title: "Build a clean to-do app",
    isCompleted: false,
  },
];

const filterOptions = [
  { id: "ALL", displayText: "All" },
  { id: "ACTIVE", displayText: "Active" },
  { id: "COMPLETED", displayText: "Completed" },
];

const getStoredTodos = () => {
  const storedTodos = JSON.parse(localStorage.getItem(storageKey));
  return storedTodos !== null ? storedTodos : initialTodosList;
};

const App = () => {
  const [todosList, setTodosList] = useState(getStoredTodos());
  const [activeFilterId, setActiveFilterId] = useState(filterOptions[0].id);

  useEffect(() => {
    document.title = `Tasks: ${todosList.length}`;
  }, [todosList]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(todosList));
  }, [todosList]);

  const addTodo = (title) => {
    const newTodo = {
      id: uuidv4(),
      title,
      isCompleted: false,
    };

    setTodosList((prevTodosList) => [...prevTodosList, newTodo]);
  };

  const toggleTodoStatus = (id) => {
    setTodosList((prevTodosList) =>
      prevTodosList.map((eachTodo) => {
        if (eachTodo.id === id) {
          return { ...eachTodo, isCompleted: !eachTodo.isCompleted };
        }

        return eachTodo;
      }),
    );
  };

  const deleteTodo = (id) => {
    setTodosList((prevTodosList) =>
      prevTodosList.filter((eachTodo) => eachTodo.id !== id),
    );
  };

  const clearCompletedTodos = () => {
    setTodosList((prevTodosList) =>
      prevTodosList.filter((eachTodo) => !eachTodo.isCompleted),
    );
  };

  const getFilteredTodos = () => {
    switch (activeFilterId) {
      case "ACTIVE":
        return todosList.filter((eachTodo) => !eachTodo.isCompleted);
      case "COMPLETED":
        return todosList.filter((eachTodo) => eachTodo.isCompleted);
      default:
        return todosList;
    }
  };

  const updateActiveFilterId = (id) => {
    setActiveFilterId(id);
  };

  const filteredTodosList = getFilteredTodos();
  const completedCount = todosList.filter(
    (eachTodo) => eachTodo.isCompleted,
  ).length;
  const activeCount = todosList.length - completedCount;

  return (
    <div className="app-bg-container">
      <div className="todo-app-container">
        <Header />
        <TodoForm addTodo={addTodo} />
        <TodoStats
          activeCount={activeCount}
          completedCount={completedCount}
          clearCompletedTodos={clearCompletedTodos}
        />

        <ul className="tabs-list">
          {filterOptions.map((eachOption) => (
            <FilterTabs
              key={eachOption.id}
              eachOption={eachOption}
              activeFilterId={activeFilterId}
              updateActiveFilterId={updateActiveFilterId}
            />
          ))}
        </ul>

        {filteredTodosList.length === 0 ? (
          <EmptyView activeFilterId={activeFilterId} />
        ) : (
          <ul className="todos-list">
            {filteredTodosList.map((eachTodo) => (
              <TodoItem
                key={eachTodo.id}
                todoDetails={eachTodo}
                toggleTodoStatus={toggleTodoStatus}
                deleteTodo={deleteTodo}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default App;
