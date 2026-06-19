import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Todo.css";

function Todo() {
  const navigate = useNavigate();
  const [task, setTask] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      text: task,
      dueDate,
      completed: false,
      pinned: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
    setDueDate("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed }
          : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const pinTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id
          ? { ...t, pinned: !t.pinned }
          : t
      )
    );
  };

  const pinnedTasks = tasks.filter((task) => task.pinned);
  const normalTasks = tasks.filter((task) => !task.pinned);

  return (
    <div className="todo-page">
<button
  className="back-btn"
  onClick={() => navigate("/home")}
>
  ← Back
</button>
      <div className="quote-banner">
        "Success is the sum of small efforts repeated day in and day out."
      </div>

      <h1>To-Do List</h1>

      <div className="add-task">
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button onClick={addTask}>
          Add
        </button>
      </div>

      <div className="tasks">

        {pinnedTasks.length > 0 && (
          <>
            <h2 className="section-title">
              📌 Pinned Tasks
            </h2>

            {pinnedTasks.map((t) => (
              <div
                key={t.id}
                className={`task-card ${
                  t.completed ? "completed" : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => toggleTask(t.id)}
                />

                <div className="task-info">
                  <h3>{t.text}</h3>
                  <p>{t.dueDate}</p>
                </div>

                <button onClick={() => pinTask(t.id)}>
                  📌
                </button>

                <button onClick={() => deleteTask(t.id)}>
                  ❌
                </button>
              </div>
            ))}
          </>
        )}

        <h2 className="section-title">
          📝 Other Tasks
        </h2>

        {normalTasks.map((t) => (
          <div
            key={t.id}
            className={`task-card ${
              t.completed ? "completed" : ""
            }`}
          >
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggleTask(t.id)}
            />

            <div className="task-info">
              <h3>{t.text}</h3>
              <p>{t.dueDate}</p>
            </div>

            <button onClick={() => pinTask(t.id)}>
              📍
            </button>

            <button onClick={() => deleteTask(t.id)}>
              ❌
            </button>
          </div>
        ))}

      </div>

    </div>
  );
}

export default Todo;