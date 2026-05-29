import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Auth ───────────────────────────────────────────────────────
export const login = (data) => api.post("/auth/login", data);
export const register = (data) => api.post("/auth/register", data);

// ─── Projects ───────────────────────────────────────────────────
export const getProjects = () => api.get("/projects");
export const getProject = (id) => api.get(`/projects/${id}`);
export const addProject = (data) => api.post("/projects", data);
export const updateProject = (id, data) => api.put(`/projects/${id}`, data);
export const deleteProject = (id) => api.delete(`/projects/${id}`);

// ─── Blogs ──────────────────────────────────────────────────────
export const getBlogs = () => api.get("/blogs");
export const getBlog = (id) => api.get(`/blogs/${id}`);
export const addBlog = (data) => api.post("/blogs", data);
export const updateBlog = (id, data) => api.put(`/blogs/${id}`, data);
export const deleteBlog = (id) => api.delete(`/blogs/${id}`);

// ─── Messages ───────────────────────────────────────────────────
export const sendMessage = (data) => api.post("/messages", data);
export const getMessages = () => api.get("/messages");
export const deleteMessage = (id) => api.delete(`/messages/${id}`);

// ─── Resume ─────────────────────────────────────────────────────
export const getResume = () => api.get("/resume");

// ─── Search ─────────────────────────────────────────────────────
export const search = (q) => api.get(`/search?q=${q}`);

// ─── Todos ──────────────────────────────────────────────────────
export const getTodos = () => api.get("/todos");
export const addTodo = (data) => api.post("/todos", data);
export const updateTodo = (id, data) => api.put(`/todos/${id}`, data);
export const deleteTodo = (id) => api.delete(`/todos/${id}`);

export default api;
