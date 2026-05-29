import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home, User, FileText, Briefcase, Layout, PenTool,
  Mail, LogIn, Menu, X, Download,
  Github, Linkedin, Globe, CheckCircle
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { getResume } from "../../services/api";
import profileImg from "../../public/profile.png";

const navItems = [
  { label: "Home", path: "/", icon: Home },
  { label: "About", path: "/about", icon: User },
  { label: "Resume", path: "/resume", icon: FileText },
  { label: "Projects", path: "/projects", icon: Briefcase },
  { label: "Services", path: "/services", icon: Layout },
  { label: "Blog", path: "/blog", icon: PenTool },
  { label: "Contact", path: "/contact", icon: Mail },
  { label: "To-Do", path: "/todo", icon: CheckCircle }
];

const skills = [
  { name: "Web Development", level: 90 },
  { name: "Figma", level: 90 },
  { name: "UI / UX Design", level: 85 },
  { name: "Web Design", level: 75 },
  { name: "Graphic Design", level: 70 },
];

export default function Sidebar() {
  const { pathname } = useLocation();
  const { isAdmin, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDownloadCV = async () => {
    try {
      const res = await getResume();
      window.open(res.data.resumeUrl, "_blank");
    } catch {
      alert("Resume not available at the moment.");
    }
  };

  return (
    <>
      {/* ✅ MOBILE BUTTON (RIGHT SIDE) */}
      <button
        className="fixed top-4 right-4 z-50 lg:hidden bg-orange-500 text-white p-2 rounded-lg shadow-lg"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* OVERLAY */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed top-0 left-0 h-full w-56 bg-[#111111] border-r border-white/5 z-50 flex flex-col overflow-y-auto
        transition-transform duration-300
        ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* PROFILE */}
        <div className="flex flex-col items-center pt-8 pb-5 px-4 border-b border-white/5">
          <div className="relative mb-3">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-orange-500 shadow-lg shadow-orange-500/20">
              <img
                src={profileImg}
                alt="Profile"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src =
                    "https://ui-avatars.com/api/?name=MD&background=f97316&color=fff&size=80";
                }}
              />
            </div>
            <span className="absolute bottom-1 right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-[#111]" />
          </div>

          <h2 className="text-white font-bold text-sm tracking-wide">
            Niorb kuri
          </h2>
          <span className="text-orange-400 text-xs font-medium mt-0.5">
            Full Stack Developer
          </span>

          {/* Social */}
          <div className="flex gap-3 mt-3">

            {/* GitHub */}
            <a href="https://github.com/nirobkuri" target="_blank" rel="noreferrer">
              <Github size={14} className="text-gray-500 hover:text-orange-400 transition-colors" />
            </a>

            {/* LinkedIn */}
            <a href="https://www.linkedin.com/in/nirob-kuri-98095840a" target="_blank" rel="noreferrer">
              <Linkedin size={14} className="text-gray-500 hover:text-orange-400 transition-colors" />
            </a>

            {/* Fiverr */}
            <a
              href="https://www.fiverr.com/dev_nirob01/buying?source=avatar_menu_profile"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-green-400 transition-colors"
              title="Fiverr"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 8h3V5H6v3zm0 11h3v-9H6v9zm4-9h3v9h3v-9h3V8h-9v2z" />
              </svg>
            </a>

            {/* Freelancer */}
            <a
              href="https://www.freelancer.com/u/nirobk82"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-blue-400 transition-colors"
              title="Freelancer"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.6 4l-2.6 4.2L9.4 4H5l4.8 8L5 20h4.4l2.6-4.2L14.6 20H19l-4.8-8L19 4h-4.4z" />
              </svg>
            </a>

            {/* Globe */}
            <a href="#" target="_blank" rel="noreferrer">
              <Globe size={14} className="text-gray-500 hover:text-orange-400 transition-colors" />
            </a>

          </div>
        </div>

        {/* NAV */}
        <nav className="flex-1 px-3 py-4">
          <ul className="space-y-1">
            {navItems.map(({ label, path, icon: Icon }) => {
              const active = pathname === path;

              return (
                <li key={path}>
                  <Link
                    to={path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition
                    ${
                      active
                        ? "bg-orange-500/10 text-orange-400 border-r-2 border-orange-500"
                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon size={16} />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* SKILLS */}
          <div className="mt-6 px-3">
            <h3 className="text-xs text-gray-500 uppercase mb-3">
              My Skills
            </h3>

            {skills.map((s) => (
              <div key={s.name} className="mb-3">
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>{s.name}</span>
                  <span className="text-orange-400">{s.level}%</span>
                </div>

                <div className="h-1 bg-white/10 rounded-full">
                  <div
                    className="h-full bg-orange-500 rounded-full"
                    style={{ width: `${s.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </nav>

        {/* BOTTOM */}
        <div className="p-4 border-t border-white/10 space-y-3">
          <button
            onClick={handleDownloadCV}
            className="w-full flex items-center justify-center gap-2 bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 text-xs py-2.5 rounded-lg"
          >
            <Download size={14} />
            Download CV
          </button>

          {isAdmin ? (
            <button onClick={logout} className="w-full text-xs text-red-400">
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 text-xs text-gray-500 hover:text-orange-400"
            >
              <LogIn size={12} />
              Admin Login
            </Link>
          )}
        </div>
      </aside>
    </>
  );
}