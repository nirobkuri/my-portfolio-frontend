import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Briefcase,
  Users,
  CheckCircle,
  Monitor,
  Smartphone,
  Palette,
  PenTool,
  Video,
  Megaphone,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

import { getProjects } from "../services/api";
import profileImg from "../public/profile.png";

/* ───────── STATS ───────── */
const stats = [
  { icon: Briefcase, label: "MERN Stack Projects", value: "10+" },
  { icon: Users, label: "Technologies Learned", value: "15+" },
  { icon: CheckCircle, label: "Responsive Websites", value: "10+" },
];

/* ───────── SERVICES ───────── */
const services = [
  {
    icon: Monitor,
    title: "Web Development",
    items: ["Frontend Development", "Backend Development", "Responsive Websites"],
  },
  {
    icon: Smartphone,
    title: "Frontend Development",
    items: ["React.js Applications", "Responsive UI Design", "Interactive Interfaces"],
  },
  {
    icon: Palette,
    title: "UI / UX Design",
    items: ["Modern UI Design", "Landing Page Design", "Responsive Layouts"],
  },
  {
    icon: PenTool,
    title: "Backend Development",
    items: ["Node.js & Express.js", "REST API Integration", "MongoDB Database"],
  },
  {
    icon: Video,
    title: "Portfolio Websites",
    items: ["Personal Portfolio", "Business Website", "Custom Web Solutions"],
  },
];

export default function Home() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    getProjects()
      .then((r) => setProjects(r.data.slice(0, 3)))
      .catch(() => { });
  }, []);

  return (
    <div className="p-6 lg:p-10 space-y-16">

      {/* ───────── HERO ───────── */}
      <section className="flex flex-col lg:flex-row gap-8 items-center min-h-[60vh]">

        {/* Left Content */}
        <div className="w-full lg:flex-1 space-y-5 min-w-0 z-10">
          <div>
            <p className="text-orange-400 text-sm font-semibold mb-3">
              MERN Stack Developer
            </p>
            <h1 className="text-3xl lg:text-4xl xl:text-5xl font-black leading-tight tracking-tight text-white">
              Building Modern &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                Responsive
              </span>{" "}
              Web Applications
            </h1>
          </div>

          <p className="text-gray-400 text-sm leading-relaxed">
            I'm Nirob Kuri, a passionate MERN Stack Developer from
            Lakshmipur, Bangladesh. I build responsive, modern, and
            user-friendly web applications using React.js, Node.js,
            Express.js, and MongoDB.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105"
            >
              Let's Talk <ArrowRight size={16} />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 border border-orange-500/30 text-orange-400 hover:bg-orange-500/10 px-6 py-3 rounded-full transition-all duration-200"
            >
              View Projects
            </Link>
          </div>
        </div>

        {/* Center Image */}
        <div className="flex-shrink-0 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-t from-orange-500/20 to-transparent rounded-3xl pointer-events-none" />
            <div className="w-48 h-64 lg:w-56 lg:h-72 xl:w-64 xl:h-80 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src={profileImg}
                alt="Nirob Kuri"
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  e.target.parentElement.innerHTML = `
                    <div class="w-full h-full bg-gradient-to-br from-orange-500/20 to-orange-900/20 flex items-center justify-center">
                      <span class="text-7xl">👨‍💻</span>
                    </div>
                  `;
                }}
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-orange-500 text-white text-xs font-bold px-3 py-2 rounded-xl shadow-lg">
              Available for work ✓
            </div>
          </div>
        </div>

        {/* Right Stats */}
        <div className="w-full lg:flex-1 space-y-4 min-w-0">
          {stats.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-center gap-4 bg-white/3 border border-white/5 rounded-2xl p-4 hover:border-orange-500/30 transition-all"
            >
              <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon size={22} className="text-orange-400" />
              </div>
              <div className="min-w-0">
                <p className="text-2xl font-black text-white">{value}</p>
                <p className="text-xs text-gray-500">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── SERVICES ───────── */}
      <section>
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-white">My Services</h2>
          <p className="text-gray-500 text-sm mt-2">
            Providing modern web development and responsive website
            solutions using the MERN Stack.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {services.map(({ icon: Icon, title, items }) => (
            <div
              key={title}
              className="bg-white/3 border border-white/5 rounded-2xl p-5 hover:border-orange-500/30 hover:bg-orange-500/5 transition-all duration-200 group"
            >
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center mb-3 group-hover:bg-orange-500/10 transition-colors">
                <Icon size={20} className="text-gray-400 group-hover:text-orange-400 transition-colors" />
              </div>
              <h3 className="font-bold text-sm text-white mb-3">{title}</h3>
              <ul className="space-y-1.5">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-1.5 text-xs text-gray-500">
                    <ChevronRight size={10} className="mt-0.5 text-orange-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Extra Card */}
          <div className="bg-orange-500 rounded-2xl p-5">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-3">
              <Megaphone size={20} className="text-white" />
            </div>
            <h3 className="font-bold text-sm text-white mb-2">Modern Web Solutions</h3>
            <p className="text-xs text-orange-100 leading-relaxed mb-4">
              Clean, responsive, and user-friendly web applications
              designed to improve user experience and performance.
            </p>
            <Link
              to="/services"
              className="text-xs font-semibold text-white bg-black/20 hover:bg-black/30 px-3 py-1.5 rounded-lg transition-colors inline-block"
            >
              Discover More
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── ABOUT + EDUCATION ───────── */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* About */}
        <div className="bg-white/3 border border-white/5 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-black text-white">About Me</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            I'm a motivated and passionate MERN Stack Developer with
            strong skills in modern web development and responsive
            website design. I specialize in React.js, Node.js,
            Express.js, MongoDB, Tailwind CSS, and JavaScript.
          </p>
          <div>
            <h3 className="text-sm font-bold text-white mb-3">Experience</h3>
            <div className="space-y-3">
              {[
                { period: "2024 - Present", title: "MERN Stack Developer", company: "Personal Projects & Learning" },
                { period: "2023 - 2024", title: "Frontend Developer", company: "Self Practice" },
              ].map((exp) => (
                <div key={exp.title} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-1 flex-shrink-0" />
                    <div className="w-px bg-white/10 flex-1 mt-1" />
                  </div>
                  <div className="pb-3">
                    <p className="text-xs text-gray-500">{exp.period}</p>
                    <p className="text-sm font-bold text-white">{exp.title}</p>
                    <p className="text-xs text-orange-400">{exp.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="bg-white/3 border border-white/5 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-black text-white">Education & Skills</h2>
          <div className="space-y-4">
            {[
              {
                period: "2021",
                title: "Protapganj High School",
                subtitle: "Secondary School Certificate (SSC) - Commerce",
                desc: "Completed SSC education with a Commerce background.",
              },
              {
                period: "2025",
                title: "Ostad - MERN Stack Development",
                subtitle: "Full Stack Web Development with JavaScript",
                desc: "Learned React.js, Node.js, Express.js, MongoDB, REST APIs, and responsive web development.",
              },
            ].map((edu) => (
              <div key={edu.title} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-1 flex-shrink-0" />
                  <div className="w-px bg-white/10 flex-1 mt-1" />
                </div>
                <div className="pb-3">
                  <p className="text-xs text-gray-500 mb-0.5">{edu.period}</p>
                  <p className="text-sm font-bold text-white">{edu.title}</p>
                  <p className="text-xs text-orange-400 mb-1">{edu.subtitle}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{edu.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div>
            <h3 className="text-sm font-bold text-white mb-3">Technical Skills</h3>
            {[
              { name: "HTML5 & CSS3", level: 95 },
              { name: "JavaScript (ES6+)", level: 70 },
              { name: "React.js", level: 88 },
              { name: "Node.js & Express.js", level: 80 },
              { name: "MongoDB", level: 90 },
            ].map(({ name, level }) => (
              <div key={name} className="mb-2">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">{name}</span>
                  <span className="text-orange-400">{level}%</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full">
                  <div
                    className="h-full bg-gradient-to-r from-orange-500 to-orange-400 rounded-full"
                    style={{ width: `${level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── RECENT PROJECTS ───────── */}
      <section className="bg-white/3 border border-white/5 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-black text-white">Recent Projects</h2>
          <Link to="/projects" className="text-xs text-orange-400 hover:text-orange-300 transition-colors">
            View All →
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="space-y-3">
            {["Personal Portfolio Website", "To-Do List Application", "Responsive Landing Page"].map((p) => (
              <div key={p} className="flex items-center gap-3 p-2 rounded-xl bg-white/3 hover:bg-white/5 transition-colors group cursor-pointer">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-900/30 flex items-center justify-center text-xs text-orange-400 font-bold">
                  {p[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{p}</p>
                  <p className="text-xs text-gray-500">MERN Stack Project</p>
                </div>
                <ExternalLink size={12} className="text-gray-600 group-hover:text-orange-400 transition-colors" />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {projects.map((project) => (
              <div key={project._id} className="flex items-center gap-3 p-2 rounded-xl bg-white/3 hover:bg-white/5 transition-colors group cursor-pointer">
                <div className="w-10 h-10 rounded-lg overflow-hidden bg-gradient-to-br from-orange-500/20 to-orange-900/30 flex-shrink-0">
                  {project.image ? (
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-orange-400 font-bold">
                      {project.title[0]}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{project.title}</p>
                  <p className="text-xs text-gray-500 truncate">{project.tech?.join(", ")}</p>
                </div>
                <ExternalLink size={12} className="text-gray-600 group-hover:text-orange-400 transition-colors" />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}