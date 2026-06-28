import { useEffect, useState } from "react";
import taskService from "../services/taskService";

const initialForm = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  dueDate: "",
};

function TaskForm({ task, onSave, setMessage, saving }) {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title,
        description: task.description || "",
        priority: task.priority,
        status: task.status,
        dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
      });
    } else {
      setForm(initialForm);
    }
  }, [task]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.title.trim()) {
      setMessage("Title is required.");
      return;
    }

    try {
      setSubmitting(true);
      if (task) {
        await taskService.updateTask(task._id, form);
        setMessage("Task updated successfully.");
      } else {
        await taskService.createTask(form);
        setMessage("Task created successfully.");
      }

      setForm(initialForm);
      await onSave();
    } catch (error) {
      setMessage(error.message || "Unable to save task.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="task-form">
      <h2>{task ? "Edit Task" : "New Task"}</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Title
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            maxLength={100}
            placeholder="Task title"
            className="input-field"
          />
        </label>

        <label>
          Description
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            maxLength={500}
            placeholder="Task details"
            className="textarea-field"
          />
        </label>

        <div className="form-row">
          <label>
            Priority
            <select name="priority" value={form.priority} onChange={handleChange} className="select-field">
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </label>

          <label>
            Status
            <select name="status" value={form.status} onChange={handleChange} className="select-field">
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </label>
        </div>

        <label>
          Due Date
          <input
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
            className="input-field"
          />
        </label>

        <button type="submit" className="btn btn-primary" disabled={submitting || saving}>
          {submitting || saving ? "Saving..." : task ? "Update Task" : "Create Task"}
        </button>
      </form>
    </section>
  );
}

export default TaskForm;
