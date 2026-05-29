import { useState, useEffect } from "react";
import { Briefcase, PenTool, Mail, CheckSquare, Plus, Trash2, Check, X } from "lucide-react";
import { getProjects, getBlogs, getMessages, deleteMessage, getTodos, addTodo, updateTodo, deleteTodo } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ projects: 0, blogs: 0, messages: 0, todos: 0 });
  const [messages, setMessages] = useState([]);
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAdmin) { navigate("/login"); return; }
    fetchAll();
  }, [isAdmin]);

  const fetchAll = async () => {
    try {
      const [p, b, m, t] = await Promise.all([getProjects(), getBlogs(), getMessages(), getTodos()]);
      setStats({ projects: p.data.length, blogs: b.data.length, messages: m.data.length, todos: t.data.length });
      setMessages(m.data);
      setTodos(t.data);
    } catch {}
    setLoading(false);
  };

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    try {
      await addTodo({ task: newTask });
      setNewTask("");
      const res = await getTodos();
      setTodos(res.data);
      setStats(s => ({ ...s, todos: res.data.length }));
    } catch {}
  };

  const toggleTodo = async (todo) => {
    await updateTodo(todo._id, { completed: !todo.completed });
    const res = await getTodos();
    setTodos(res.data);
  };

  const handleDeleteTodo = async (id) => {
    await deleteTodo(id);
    const res = await getTodos();
    setTodos(res.data);
    setStats(s => ({ ...s, todos: res.data.length }));
  };

  const handleDeleteMessage = async (id) => {
    await deleteMessage(id);
    setMessages(messages.filter(m => m._id !== id));
    setStats(s => ({ ...s, messages: s.messages - 1 }));
  };

  const statCards = [
    { icon: Briefcase, label: "Projects", value: stats.projects, color: "orange", link: "/projects" },
    { icon: PenTool, label: "Blog Posts", value: stats.blogs, color: "blue", link: "/blog" },
    { icon: Mail, label: "Messages", value: stats.messages, color: "green", link: null },
    { icon: CheckSquare, label: "Todos", value: stats.todos, color: "purple", link: null },
  ];

  if (!isAdmin) return null;

  return (
    <div className="p-6 lg:p-10 space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white">Admin Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Manage your portfolio content</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ icon: Icon, label, value, link }) => (
          <div
            key={label}
            onClick={() => link && navigate(link)}
            className={`bg-white/3 border border-white/5 rounded-2xl p-5 hover:border-orange-500/20 transition-all ${link ? "cursor-pointer" : ""}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center">
                <Icon size={18} className="text-orange-400" />
              </div>
              {loading ? <div className="w-8 h-6 bg-white/10 rounded animate-pulse" /> : (
                <span className="text-2xl font-black text-white">{value}</span>
              )}
            </div>
            <p className="text-xs text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Messages */}
        <div className="bg-white/3 border border-white/5 rounded-2xl p-5">
          <h2 className="font-bold text-white mb-4 flex items-center gap-2">
            <Mail size={16} className="text-orange-400" /> Recent Messages
          </h2>
          {loading ? (
            <div className="space-y-3">{[1, 2].map(i => <div key={i} className="h-16 bg-white/5 rounded-xl animate-pulse" />)}</div>
          ) : messages.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-6">No messages yet</p>
          ) : (
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {messages.map((msg) => (
                <div key={msg._id} className="bg-white/3 border border-white/5 rounded-xl p-4 group">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold text-white truncate">{msg.name}</span>
                        <span className="text-xs text-gray-500 truncate">{msg.email}</span>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">{msg.message}</p>
                      <p className="text-xs text-gray-600 mt-1">{new Date(msg.createdAt).toLocaleDateString()}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteMessage(msg._id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-600 hover:text-red-400 flex-shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Todos */}
        <div className="bg-white/3 border border-white/5 rounded-2xl p-5">
          <h2 className="font-bold text-white mb-4 flex items-center gap-2">
            <CheckSquare size={16} className="text-orange-400" /> Todo List
          </h2>
          <form onSubmit={handleAddTodo} className="flex gap-2 mb-4">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Add new task..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50"
            />
            <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-xl transition-all">
              <Plus size={16} />
            </button>
          </form>
          {loading ? (
            <div className="space-y-2">{[1, 2, 3].map(i => <div key={i} className="h-10 bg-white/5 rounded-xl animate-pulse" />)}</div>
          ) : todos.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-6">No tasks yet</p>
          ) : (
            <div className="space-y-2 max-h-72 overflow-y-auto">
              {todos.map((todo) => (
                <div key={todo._id} className="flex items-center gap-3 bg-white/3 border border-white/5 rounded-xl px-3 py-2.5 group">
                  <button
                    onClick={() => toggleTodo(todo)}
                    className={`w-5 h-5 rounded-md border flex-shrink-0 flex items-center justify-center transition-all ${
                      todo.completed ? "bg-orange-500 border-orange-500" : "border-white/20 hover:border-orange-500"
                    }`}
                  >
                    {todo.completed && <Check size={12} className="text-white" />}
                  </button>
                  <span className={`flex-1 text-sm ${todo.completed ? "line-through text-gray-600" : "text-gray-300"}`}>
                    {todo.task}
                  </span>
                  <button
                    onClick={() => handleDeleteTodo(todo._id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-600 hover:text-red-400"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
