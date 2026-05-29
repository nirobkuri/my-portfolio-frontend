import { useState, useEffect } from "react";
import { Plus, Trash2, Edit2, X, Check, Calendar, User } from "lucide-react";
import { getBlogs, addBlog, deleteBlog, updateBlog } from "../services/api";
import { useAuth } from "../context/AuthContext";

const EMPTY_FORM = { title: "", content: "", image: "", author: "Admin" };

export default function Blog() {
  const { isAdmin } = useAuth();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [selected, setSelected] = useState(null);

  const fetchBlogs = async () => {
    try {
      const res = await getBlogs();
      setBlogs(res.data);
    } catch {
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBlogs(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await updateBlog(editId, form);
      } else {
        await addBlog(form);
      }
      setForm(EMPTY_FORM);
      setShowForm(false);
      setEditId(null);
      fetchBlogs();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving blog");
    }
  };

  const handleEdit = (blog) => {
    setForm({ title: blog.title, content: blog.content, image: blog.image || "", author: blog.author || "Admin" });
    setEditId(blog._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this blog?")) return;
    await deleteBlog(id);
    fetchBlogs();
  };

  return (
    <div className="p-6 lg:p-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white">Blog</h1>
          <p className="text-gray-500 text-sm mt-1">Thoughts, tutorials, and insights</p>
        </div>
        {isAdmin && (
          <button
            onClick={() => { setShowForm(true); setEditId(null); setForm(EMPTY_FORM); }}
            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-all shadow-lg shadow-orange-500/20"
          >
            <Plus size={16} /> New Post
          </button>
        )}
      </div>

      {/* Blog detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {selected.image && (
              <img src={selected.image} alt={selected.title} className="w-full h-48 object-cover rounded-xl mb-4" />
            )}
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center gap-1 text-xs text-gray-500"><User size={11} /> {selected.author}</span>
              <span className="flex items-center gap-1 text-xs text-gray-500"><Calendar size={11} /> {new Date(selected.createdAt).toLocaleDateString()}</span>
            </div>
            <h2 className="text-xl font-black text-white mb-3">{selected.title}</h2>
            <p className="text-gray-400 text-sm leading-relaxed whitespace-pre-line">{selected.content}</p>
            <button onClick={() => setSelected(null)} className="mt-6 text-xs text-gray-400 hover:text-white flex items-center gap-1">
              <X size={12} /> Close
            </button>
          </div>
        </div>
      )}

      {/* Form Modal */}
      {showForm && isAdmin && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-6 w-full max-w-lg">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-white">{editId ? "Edit Post" : "New Blog Post"}</h2>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-white"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input type="text" placeholder="Post Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50" />
              <input type="text" placeholder="Image URL (optional)" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50" />
              <input type="text" placeholder="Author" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50" />
              <textarea placeholder="Content" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} required rows={6}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 resize-none" />
              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 rounded-xl transition-all flex items-center justify-center gap-2">
                  <Check size={16} /> {editId ? "Update" : "Publish"}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="px-4 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl transition-all">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => <div key={i} className="bg-white/3 border border-white/5 rounded-2xl h-64 animate-pulse" />)}
        </div>
      ) : blogs.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">✍️</div>
          <p className="text-gray-500">No blog posts yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <div key={blog._id} className="bg-white/3 border border-white/5 rounded-2xl overflow-hidden hover:border-orange-500/30 transition-all group">
              {/* Image */}
              <div className="h-40 bg-gradient-to-br from-orange-500/10 to-orange-900/20 relative">
                {blog.image ? (
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-4xl">📝</div>
                )}
                {isAdmin && (
                  <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleEdit(blog)} className="w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center text-white"><Edit2 size={12} /></button>
                    <button onClick={() => handleDelete(blog._id)} className="w-7 h-7 bg-red-500 rounded-lg flex items-center justify-center text-white"><Trash2 size={12} /></button>
                  </div>
                )}
              </div>
              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-3 mb-2">
                  <span className="flex items-center gap-1 text-xs text-gray-500"><User size={10} /> {blog.author}</span>
                  <span className="flex items-center gap-1 text-xs text-gray-500"><Calendar size={10} /> {new Date(blog.createdAt).toLocaleDateString()}</span>
                </div>
                <h3 className="font-bold text-white mb-2 line-clamp-2">{blog.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-3">{blog.content}</p>
                <button
                  onClick={() => setSelected(blog)}
                  className="text-xs text-orange-400 hover:text-orange-300 font-semibold transition-colors"
                >
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
