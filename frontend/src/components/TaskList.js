import React from "react";
import API from "../services/api";

function TaskList({ tasks, fetchTasks }) {

  const deleteTask = async (id) => {
    await API.delete(`/${id}`);
    fetchTasks();
  };

  const toggleStatus = async (task) => {
    await API.put(`/${task._id}`, {
      status: task.status === "Pending" ? "Completed" : "Pending"
    });
    fetchTasks();
  };

  return (
    <div className="task-grid">
      {tasks.map((task) => (
        <div key={task._id} className="glass-panel task-card">
          <div className="task-content">
            <h5 className="task-title">{task.title}</h5>
            <p className="task-desc">{task.description}</p>
            <span className={`status-badge ${task.status === 'Completed' ? 'status-completed' : 'status-pending'}`}>
              {task.status}
            </span>
          </div>

          <div className="task-actions">
            <button onClick={() => toggleStatus(task)} className="btn btn-success">
              {task.status === 'Pending' ? '✅ Complete' : '↩️ Revert'}
            </button>

            <button onClick={() => deleteTask(task._id)} className="btn btn-danger">
              🗑️ Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;