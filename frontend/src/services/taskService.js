import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

const getResponseData = (response) => response.data?.data || response.data;

const getErrorMessage = (error) => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  return error.message || "Server error.";
};

const getTasks = async () => {
  try {
    const response = await api.get("/tasks");
    return getResponseData(response);
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

const getTaskById = async (id) => {
  try {
    const response = await api.get(`/tasks/${id}`);
    return getResponseData(response);
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

const createTask = async (task) => {
  try {
    const response = await api.post("/tasks", task);
    return getResponseData(response);
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

const updateTask = async (id, task) => {
  try {
    const response = await api.put(`/tasks/${id}`, task);
    return getResponseData(response);
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

const deleteTask = async (id) => {
  try {
    const response = await api.delete(`/tasks/${id}`);
    return getResponseData(response);
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export default {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
