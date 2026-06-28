import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import taskService from "../services/taskService";

function Home() {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterPriority, setFilterPriority] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortKey, setSortKey] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadTasks = async () => {
    setLoading(true);
    setMessage("");

    try {
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (error) {
      setMessage(error.message || "Unable to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const refreshTasks = async () => {
    setSaving(true);
    await loadTasks();
    setSelectedTask(null);
    setSaving(false);
  };

  const handleEdit = (task) => {
    setSelectedTask(task);
  };

  const handleDelete = async (id) => {
    try {
      await taskService.deleteTask(id);
      setMessage("Task deleted successfully.");
      await refreshTasks();
    } catch (error) {
      setMessage(error.message || "Unable to delete task.");
    }
  };

  const filteredTasks = tasks
    .filter((task) => {
      if (filterStatus !== "All" && task.status !== filterStatus) {
        return false;
      }
      if (filterPriority !== "All" && task.priority !== filterPriority) {
        return false;
      }
      if (searchQuery.trim() !== "") {
        return task.title.toLowerCase().includes(searchQuery.toLowerCase());
      }
      return true;
    })
    .sort((a, b) => {
      const valueA = a[sortKey] || "";
      const valueB = b[sortKey] || "";

      if (sortOrder === "asc") {
        return valueA > valueB ? 1 : -1;
      }
      return valueA < valueB ? 1 : -1;
    });

  return (
    <div className="app-container">
      <Navbar />
      <div className="content-wrapper">
        <TaskForm key={selectedTask?._id || "new-task"} task={selectedTask} onSave={refreshTasks} setMessage={setMessage} saving={saving} />

        <div className="task-panel">
          <div className="task-panel__top">
            <div className="task-panel__controls">
              <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search tasks..." className="input-field" />
              <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="select-field">
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
              <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} className="select-field">
                <option value="All">All Priority</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
              <select value={sortKey} onChange={(e) => setSortKey(e.target.value)} className="select-field">
                <option value="createdAt">Newest</option>
                <option value="title">Title</option>
                <option value="priority">Priority</option>
                <option value="status">Status</option>
              </select>
              <button className="btn btn-secondary" type="button" onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}>Sort {sortOrder === "asc" ? "▲" : "▼"}</button>
            </div>
            {message && <div className="message-box">{message}</div>}
          </div>

          {loading ? <div className="message-box">Loading tasks...</div> : <TaskList tasks={filteredTasks} onEdit={handleEdit} onDelete={handleDelete} />}
        </div>
      </div>
    </div>
  );
}

export default Home;
