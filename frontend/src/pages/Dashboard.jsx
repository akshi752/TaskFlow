import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
  updateTaskStatus,
} from "../services/taskService";

const emptyTask = {
  title: "",
  description: "",
  status: "Pending",
};

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [tasks, setTasks] = useState([]);
  const [taskData, setTaskData] = useState(emptyTask);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data.tasks || []);
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to load tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleChange = (e) => {
    setTaskData({ ...taskData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      if (editingId) {
        await updateTask(editingId, taskData);
        setMessage("Task updated successfully");
      } else {
        await createTask(taskData);
        setMessage("Task added successfully");
      }

      setTaskData(emptyTask);
      setEditingId(null);
      fetchTasks();
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (task) => {
    setEditingId(task._id);
    setTaskData({
      title: task.title,
      description: task.description,
      status: task.status,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateTaskStatus(id, status);
      fetchTasks();
    } catch (error) {
      setMessage(error.response?.data?.message || "Status update failed");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this task?");
    if (!confirmDelete) return;

    try {
      await deleteTask(id);
      setMessage("Task deleted successfully");
      fetchTasks();
    } catch (error) {
      setMessage(error.response?.data?.message || "Delete failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTaskData(emptyTask);
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.status === "Completed").length;
  const pendingTasks = tasks.filter((task) => task.status === "Pending").length;
  const inProgressTasks = tasks.filter((task) => task.status === "In Progress").length;

  return (
    <div className="dashboard-page">
      <nav className="navbar">
        <div>
          <h2>TaskFlow</h2>
          <p>Organize. Track. Complete.</p>
        </div>
        <button className="outline-btn" onClick={handleLogout}>
          Logout
        </button>
      </nav>

      <main className="dashboard-container">
        <section className="welcome-section">
          <div>
            <h1>Welcome, {user?.name || "User"} 👋</h1>
            <p>Manage your daily tasks in one secure place.</p>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <span>Total</span>
            <h3>{totalTasks}</h3>
          </div>
          <div className="stat-card">
            <span>Pending</span>
            <h3>{pendingTasks}</h3>
          </div>
          <div className="stat-card">
            <span>In Progress</span>
            <h3>{inProgressTasks}</h3>
          </div>
          <div className="stat-card">
            <span>Completed</span>
            <h3>{completedTasks}</h3>
          </div>
        </section>

        <section className="content-grid">
          <div className="task-form-card">
            <h2>{editingId ? "Update Task" : "Add New Task"}</h2>
            <p>{editingId ? "Edit the selected task details." : "Create a task and track its status."}</p>

            {message && <div className="alert-box dashboard-alert">{message}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  name="title"
                  value={taskData.title}
                  onChange={handleChange}
                  placeholder="Example: Complete React UI"
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={taskData.description}
                  onChange={handleChange}
                  placeholder="Write task details"
                  rows="4"
                  required
                ></textarea>
              </div>

              <div className="form-group">
                <label>Status</label>
                <select name="status" value={taskData.status} onChange={handleChange}>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div className="button-row">
                <button className="primary-btn" type="submit" disabled={loading}>
                  {loading ? "Saving..." : editingId ? "Update Task" : "Add Task"}
                </button>
                {editingId && (
                  <button className="secondary-btn" type="button" onClick={cancelEdit}>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="task-list-card">
            <div className="task-list-header">
              <h2>Your Tasks</h2>
              <button className="secondary-btn small-btn" onClick={fetchTasks}>
                Refresh
              </button>
            </div>

            {tasks.length === 0 ? (
              <div className="empty-box">
                <h3>No tasks yet</h3>
                <p>Add your first task using the form.</p>
              </div>
            ) : (
              <div className="task-list">
                {tasks.map((task) => (
                  <div className="task-card" key={task._id}>
                    <div className="task-card-top">
                      <h3>{task.title}</h3>
                      <span className={`status-badge ${task.status.replaceAll(" ", "-").toLowerCase()}`}>
                        {task.status}
                      </span>
                    </div>

                    <p>{task.description}</p>

                    <div className="task-actions">
                      <select
                        value={task.status}
                        onChange={(e) => handleStatusChange(task._id, e.target.value)}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>

                      <button className="edit-btn" onClick={() => handleEdit(task)}>
                        Edit
                      </button>
                      <button className="delete-btn" onClick={() => handleDelete(task._id)}>
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
