import { useState } from "react";
import { Mail, Phone, MapPin, Send, Check } from "lucide-react";
import { sendMessage } from "../services/api";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await sendMessage(form);
      setSuccess(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send message. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 lg:p-10">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white">Get In Touch</h1>
        <p className="text-gray-500 text-sm mt-1">Let's work together on your next project</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div className="space-y-6">
          <p className="text-gray-400 leading-relaxed">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of
            your vision. Feel free to reach out through the form or directly via email.
          </p>

          <div className="space-y-4">
            {[
              { icon: Mail, label: "Email", value: "nirobkuri18@gmail.com", href: "mailto:your@email.com" },
              { icon: Phone, label: "Phone", value: "+880 1847955903", href: "tel:+8801XXXXXXXXX" },
              { icon: MapPin, label: "Location", value: "Lakshmipur, Bangladesh", href: null },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-4 p-4 bg-white/3 border border-white/5 rounded-2xl hover:border-orange-500/20 transition-colors">
                <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-orange-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">{label}</p>
                  {href ? (
                    <a href={href} className="text-sm text-white font-medium hover:text-orange-400 transition-colors">{value}</a>
                  ) : (
                    <p className="text-sm text-white font-medium">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Map placeholder */}
          <div className="h-48 bg-white/3 border border-white/5 rounded-2xl flex items-center justify-center text-gray-600 text-sm">
            📍 Lakhsmipur, Bangladesh
          </div>
        </div>

        {/* Form */}
        <div className="bg-white/3 border border-white/5 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-5">Send Me a Message</h2>

          {success && (
            <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 text-sm px-4 py-3 rounded-xl mb-4">
              <Check size={16} /> Message sent successfully! I'll get back to you soon.
            </div>
          )}

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-gray-400 font-medium block mb-1.5">Your Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                placeholder="John Doe"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 focus:bg-orange-500/5 transition-all"
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 font-medium block mb-1.5">Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                placeholder="john@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 focus:bg-orange-500/5 transition-all"
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 font-medium block mb-1.5">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                placeholder="Tell me about your project..."
                rows={5}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 focus:bg-orange-500/5 transition-all resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-500/50 text-white font-semibold py-3 rounded-xl transition-all shadow-lg shadow-orange-500/20"
            >
              {loading ? (
                <span className="animate-spin">⟳</span>
              ) : (
                <><Send size={16} /> Send Message</>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
