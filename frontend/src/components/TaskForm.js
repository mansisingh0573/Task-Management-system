import React, { useState } from "react";
import API from "../services/api";

function TaskForm({ fetchTasks }) {
  const [task, setTask] = useState({ title: "", description: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/", task);
    setTask({ title: "", description: "" });
    fetchTasks();
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel form-panel">
      <input
        className="input-field"
        placeholder="Task Title"
        value={task.title}
        onChange={(e) => setTask({ ...task, title: e.target.value })}
        required
      />
      <input
        className="input-field"
        placeholder="Task Description"
        value={task.description}
        onChange={(e) => setTask({ ...task, description: e.target.value })}
      />
      <button className="btn btn-primary">➕ Add Task</button>
    </form>
  );
}

export default TaskForm;