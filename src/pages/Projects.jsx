import { useState, useEffect } from "react";
import { Github, ExternalLink, Plus, Trash2, Edit2, X, Check } from "lucide-react";
import { getProjects, addProject, deleteProject, updateProject } from "../services/api";
import { useAuth } from "../context/AuthContext";

const EMPTY_FORM = { title: "", description: "", image: "", github: "", live: "", tech: "" };

export default function Projects() {
  const { isAdmin } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const fetchProjects = async () => {
    try {
      const res = await getProjects();
      setProjects(res.data);
    } catch {
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProjects(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, tech: form.tech.split(",").map((t) => t.trim()).filter(Boolean) };
    try {
      if (editId) {
        await updateProject(editId, payload);
      } else {
        await addProject(payload);
      }
      setForm(EMPTY_FORM);
      setShowForm(false);
      setEditId(null);
      fetchProjects();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving project");
    }
  };

  const handleEdit = (project) => {
    setForm({ ...project, tech: project.tech?.join(", ") || "" });
    setEditId(project._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this project?")) return;
    await deleteProject(id);
    fetchProjects();
  };

  return (
    <div className="p-6 lg:p-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white">My Projects</h1>
          <p className="text-gray-500 text-sm mt-1">Things I have built with passion</p>
        </div>
        {isAdmin && (
          <button
            onClick={() => { setShowForm(true); setEditId(null); setForm(EMPTY_FORM); }}
            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-all shadow-lg shadow-orange-500/20"
          >
            <Plus size={16} /> Add Project
          </button>
        )}
      </div>

      {/* Form Modal */}
      {showForm && isAdmin && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-6 w-full max-w-lg">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-white">{editId ? "Edit Project" : "Add New Project"}</h2>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              {[
                { name: "title", placeholder: "Project Title", required: true },
                { name: "image", placeholder: "Image URL" },
                { name: "github", placeholder: "GitHub URL" },
                { name: "live", placeholder: "Live Demo URL" },
                { name: "tech", placeholder: "Technologies (comma-separated: React, Node.js, MongoDB)" },
              ].map(({ name, placeholder, required }) => (
                <input
                  key={name}
                  type="text"
                  placeholder={placeholder}
                  value={form[name]}
                  onChange={(e) => setForm({ ...form, [name]: e.target.value })}
                  required={required}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50"
                />
              ))}
              <textarea
                placeholder="Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 resize-none"
              />
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <Check size={16} /> {editId ? "Update" : "Add"} Project
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Projects Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white/3 border border-white/5 rounded-2xl h-64 animate-pulse" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🚀</div>
          <p className="text-gray-500">No projects yet. Add your first project!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project._id}
              className="bg-white/3 border border-white/5 rounded-2xl overflow-hidden hover:border-orange-500/30 transition-all duration-300 group"
            >
              {/* Image */}
              <div className="h-44 overflow-hidden bg-gradient-to-br from-orange-500/10 to-orange-900/20 relative">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-4xl">💻</span>
                  </div>
                )}
                {isAdmin && (
                  <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleEdit(project)}
                      className="w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center text-white hover:bg-blue-600"
                    >
                      <Edit2 size={12} />
                    </button>
                    <button
                      onClick={() => handleDelete(project._id)}
                      className="w-7 h-7 bg-red-500 rounded-lg flex items-center justify-center text-white hover:bg-red-600"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-bold text-white mb-2">{project.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">{project.description}</p>

                {project.tech?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs bg-orange-500/10 text-orange-400 px-2 py-0.5 rounded-full border border-orange-500/20">
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
                    >
                      <Github size={13} /> GitHub
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs text-orange-400 hover:text-orange-300 transition-colors"
                    >
                      <ExternalLink size={13} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
