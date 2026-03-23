import React, { useMemo, useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [darkTheme, setDarkTheme] = useState(false);

  const addTask = (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const newTask = {
      id: Date.now(),
      title: trimmedTitle,
      priority,
      completed: false,
    };

    setTasks((prevTasks) => [newTask, ...prevTasks]);
    setTitle("");
    setPriority("Medium");
  };

  const toggleTaskStatus = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) =>
        task.title.toLowerCase().includes(search.toLowerCase())
      )
      .filter((task) => {
        if (filter === "Completed") return task.completed;
        if (filter === "Pending") return !task.completed;
        return true;
      });
  }, [tasks, search, filter]);

  return (
    <div className={darkTheme ? "app dark" : "app light"}>
      <div className="container">
        <div className="header">
          <h1>Smart Task Manager</h1>
          <button
            className="theme-btn"
            onClick={() => setDarkTheme((prev) => !prev)}
          >
            {darkTheme ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        <form className="card" onSubmit={addTask}>
          <h2>Add Task</h2>
          <div className="form-row">
            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <button type="submit" className="add-btn">
            Add Task
          </button>
        </form>

        <div className="card">
          <h2>Search & Filter</h2>
          <div className="form-row">
            <input
              type="text"
              placeholder="Search tasks by title"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="All">All</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>

        <div className="card">
          <h2>Task List</h2>

          {filteredTasks.length === 0 ? (
            <p className="empty-text">No tasks found</p>
          ) : (
            <ul className="task-list">
              {filteredTasks.map((task) => (
                <li key={task.id} className="task-item">
                  <div className="task-left">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTaskStatus(task.id)}
                    />

                    <div className="task-info">
                      <h3 className={task.completed ? "completed-text" : ""}>
                        {task.title}
                      </h3>
                      <p>
                        Priority: <span>{task.priority}</span> | Status:{" "}
                        <span>{task.completed ? "Completed" : "Pending"}</span>
                      </p>
                    </div>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;