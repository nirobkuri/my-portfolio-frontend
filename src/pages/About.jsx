import { Download } from "lucide-react";
import { getResume } from "../services/api";
import profileImg from "../public/profile.png";

/* ───────── SKILLS ───────── */
const skills = [
  { name: "HTML5 & CSS3", level: 95 },
  { name: "JavaScript (ES6+)", level: 70 },
  { name: "React.js", level: 88 },
  { name: "Node.js & Express.js", level: 80 },
  { name: "MongoDB", level: 90 },
  { name: "Tailwind CSS", level: 90 },
];

/* ───────── EXPERIENCE ───────── */
const experience = [
  {
    period: "2024 - Present",
    title: "MERN Stack Developer",
    company: "Personal Projects & Learning",
    desc: "Building responsive and modern full stack web applications using React.js, Node.js, Express.js, and MongoDB.",
  },
  {
    period: "2023 - 2024",
    title: "Frontend Web Developer",
    company: "Self Practice",
    desc: "Created responsive user interfaces and improved frontend development skills using HTML, CSS, JavaScript, and Tailwind CSS.",
  },
  {
    period: "2022 - 2023",
    title: "Web Development Learner",
    company: "Personal Learning Journey",
    desc: "Focused on learning modern web development technologies and building practical projects to improve development skills.",
  },
];

export default function About() {
  const handleDownloadCV = async () => {
    try {
      const res = await getResume();
      window.open(res.data.resumeUrl, "_blank");
    } catch {
      alert("Resume not available.");
    }
  };

  return (
    <div className="p-6 lg:p-10 space-y-12">
      {/* ───────── PAGE TITLE ───────── */}
      <div>
        <h1 className="text-3xl lg:text-4xl font-black text-white">
          About Me
        </h1>

        <p className="text-gray-500 text-sm mt-2">
          Learn more about my skills, experience, and journey as a
          MERN Stack Developer.
        </p>
      </div>

      {/* ───────── BIO SECTION ───────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">

        {/* ───────── PROFILE IMAGE ───────── */}
        <div className="lg:col-span-1 flex flex-col items-center">

          <div className="relative group">

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-orange-500/20 blur-2xl rounded-3xl scale-105 group-hover:scale-110 transition-all duration-500" />

            {/* Image */}
            <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-3xl overflow-hidden border-2 border-orange-500/30 shadow-2xl shadow-orange-500/20">
              <img
                src={profileImg}
                alt="Nirob Kuri"
                className="w-full h-full object-cover object-top scale-105 hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  e.target.parentElement.innerHTML = `
                    <div class="w-full h-full bg-gradient-to-br from-orange-500/20 to-orange-900/20 flex items-center justify-center">
                      <span class="text-7xl">👨‍💻</span>
                    </div>
                  `;
                }}
              />
            </div>

            {/* Badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg">
              MERN Stack Developer
            </div>
          </div>

          {/* Download CV */}
          <button
            onClick={handleDownloadCV}
            className="mt-8 flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-all duration-300 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-105"
          >
            <Download size={16} />
            Download CV
          </button>
        </div>

        {/* ───────── BIO CONTENT ───────── */}
        <div className="lg:col-span-2 space-y-5">

          <div>
            <p className="text-orange-400 text-sm font-semibold mb-2">
              MERN Stack Developer
            </p>

            <h2 className="text-2xl lg:text-3xl font-black text-white leading-tight">
              Passionate About Building Modern Web Applications
            </h2>
          </div>

          <p className="text-gray-400 leading-relaxed">
            I'm Nirob Kuri, a passionate and motivated MERN Stack
            Developer from Lakshmipur, Bangladesh. I specialize in
            building responsive, modern, and user-friendly web
            applications using React.js, Node.js, Express.js, and
            MongoDB.
          </p>

          <p className="text-gray-400 leading-relaxed">
            I enjoy creating clean UI designs, developing full stack
            applications, and learning new technologies to improve my
            development skills. My goal is to build professional
            digital experiences that are fast, functional, and visually
            appealing across all devices.
          </p>

          {/* Personal Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
            {[
              ["Name", "Nirob Kuri"],
              ["Location", "Lakshmipur, Bangladesh"],
              ["Email", "nirobkuri18@gmail.com"],
              ["Phone", "01847955903"],
              ["Speciality", "MERN Stack Development"],
              ["Availability", "Open to Work"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="bg-white/3 border border-white/5 rounded-2xl p-4 hover:border-orange-500/20 transition-all"
              >
                <p className="text-xs text-gray-500 mb-1">
                  {label}
                </p>

                <p className="text-sm font-semibold text-white break-all">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ───────── SKILLS ───────── */}
      <div>
        <h2 className="text-2xl font-black text-white mb-6">
          Technical Skills
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills.map(({ name, level }) => (
            <div
              key={name}
              className="bg-white/3 border border-white/5 rounded-2xl p-4 hover:border-orange-500/20 transition-all"
            >
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-white">
                  {name}
                </span>

                <span className="text-sm font-bold text-orange-400">
                  {level}%
                </span>
              </div>

              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-orange-500 to-orange-400 rounded-full"
                  style={{ width: `${level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ───────── EXPERIENCE ───────── */}
      <div>
        <h2 className="text-2xl font-black text-white mb-6">
          Experience
        </h2>

        <div className="space-y-4">
          {experience.map((exp) => (
            <div
              key={exp.title}
              className="flex gap-4 bg-white/3 border border-white/5 rounded-2xl p-5 hover:border-orange-500/20 transition-all"
            >
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center">
                  <div className="w-3 h-3 bg-orange-500 rounded-full" />
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-500 mb-1">
                  {exp.period}
                </p>

                <h3 className="font-bold text-white">
                  {exp.title}
                </h3>

                <p className="text-xs text-orange-400 mb-2">
                  {exp.company}
                </p>

                <p className="text-sm text-gray-500 leading-relaxed">
                  {exp.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}