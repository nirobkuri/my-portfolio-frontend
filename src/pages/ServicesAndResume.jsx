import {
  Monitor,
  Smartphone,
  Palette,
  PenTool,
  Video,
  Megaphone,
  Check,
} from "lucide-react";

/* Fiverr Link */
const fiverrLink =
  "https://www.fiverr.com/dev_nirob01/buying?source=avatar_menu_profile";

/* ───────── SERVICES DATA ───────── */
const services = [
  {
    icon: Monitor,
    title: "Web Development",
    desc: "Modern and responsive web applications built with the MERN Stack.",
    features: [
      "React.js Development",
      "Node.js & Express.js",
      "MongoDB Database",
      "REST API Integration",
      "Responsive Web Design",
    ],
    price: "Custom Pricing",
  },
  {
    icon: Smartphone,
    title: "Frontend Development",
    desc: "Clean, responsive, and interactive user interfaces for all devices.",
    features: [
      "Responsive Layouts",
      "Tailwind CSS",
      "Modern UI Design",
      "Interactive Components",
      "Mobile Friendly Design",
    ],
    price: "Custom Pricing",
  },
  {
    icon: Palette,
    title: "UI / UX Design",
    desc: "Simple and user-friendly interface designs focused on user experience.",
    features: [
      "Landing Page Design",
      "Portfolio UI Design",
      "Wireframing",
      "Responsive Design",
      "Modern User Interface",
    ],
    price: "Custom Pricing",
  },
  {
    icon: PenTool,
    title: "Backend Development",
    desc: "Secure backend systems and API development using modern technologies.",
    features: [
      "Express.js Server",
      "REST APIs",
      "Authentication System",
      "Database Management",
      "CRUD Functionality",
    ],
    price: "Custom Pricing",
  },
  {
    icon: Video,
    title: "Portfolio Websites",
    desc: "Professional portfolio websites for developers and freelancers.",
    features: [
      "Modern Portfolio UI",
      "Responsive Design",
      "Projects Showcase",
      "Contact Integration",
      "Fast Performance",
    ],
    price: "Custom Pricing",
  },
  {
    icon: Megaphone,
    title: "Landing Page Design",
    desc: "Beautiful landing pages designed for products, businesses, and services.",
    features: [
      "Clean UI Layout",
      "Responsive Sections",
      "Call To Action",
      "Smooth User Experience",
      "Modern Design Style",
    ],
    price: "Custom Pricing",
  },
];

/* ───────── SERVICES COMPONENT ───────── */
export function Services() {
  return (
    <div className="p-6 lg:p-10">
      {/* Title */}
      <div className="mb-10">
        <h1 className="text-3xl lg:text-4xl font-black text-white">
          My Services
        </h1>

        <p className="text-gray-500 text-sm mt-2">
          Modern web development services focused on building responsive and
          user-friendly digital experiences.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(({ icon: Icon, title, desc, features, price }) => (
          <div
            key={title}
            className="bg-white/3 border border-white/5 rounded-2xl p-6 hover:border-orange-500/30 hover:bg-orange-500/5 transition-all group"
          >
            {/* Icon */}
            <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-orange-500/20 transition-colors">
              <Icon size={24} className="text-orange-400" />
            </div>

            {/* Title */}
            <h3 className="font-bold text-white text-lg mb-2">{title}</h3>

            {/* Description */}
            <p className="text-sm text-gray-500 mb-5">{desc}</p>

            {/* Features */}
            <ul className="space-y-2.5 mb-6">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-400">
                  <Check size={14} className="text-orange-500" />
                  {f}
                </li>
              ))}
            </ul>

            {/* Footer */}
            <div className="pt-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-sm font-bold text-orange-400">
                {price}
              </span>

              <a
                href={fiverrLink}
                target="_blank"
                rel="noreferrer"
                className="text-xs bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-all"
              >
                Hire Me
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────── RESUME COMPONENT ───────── */
export function Resume() {
  return (
    <div className="p-6 lg:p-10 space-y-10">
      {/* Title */}
      <div>
        <h1 className="text-3xl lg:text-4xl font-black text-white">
          Resume
        </h1>
        <p className="text-gray-500 text-sm mt-2">
          My education, experience, and technical skills.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* EXPERIENCE */}
        <div>
          <h2 className="text-xl font-black text-white mb-5">Experience</h2>

          <div className="space-y-4">
            {[
              {
                period: "2024 - Present",
                title: "MERN Stack Developer",
                company: "Personal Projects",
                desc: "Building modern full stack web apps using MERN stack.",
              },
              {
                period: "2023 - 2024",
                title: "Frontend Developer",
                company: "Self Practice",
                desc: "Built responsive UI using React & Tailwind CSS.",
              },
            ].map((exp) => (
              <div
                key={exp.title}
                className="bg-white/3 border border-white/5 rounded-2xl p-5"
              >
                <span className="text-xs text-orange-400">{exp.period}</span>
                <h3 className="text-white font-bold mt-1">{exp.title}</h3>
                <p className="text-gray-500 text-xs">{exp.company}</p>
                <p className="text-gray-400 text-sm mt-2">{exp.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* EDUCATION + SKILLS */}
        <div>
          <h2 className="text-xl font-black text-white mb-5">Education</h2>

          <div className="space-y-4">
            {[
              {
                period: "2021",
                title: "SSC",
                school: "Protapganj High School",
                desc: "Commerce background.",
              },
              {
                period: "2025",
                title: "MERN Stack Course",
                school: "Ostad",
                desc: "Full stack web development.",
              },
            ].map((edu) => (
              <div
                key={edu.title}
                className="bg-white/3 border border-white/5 rounded-2xl p-5"
              >
                <span className="text-xs text-orange-400">{edu.period}</span>
                <h3 className="text-white font-bold mt-1">{edu.title}</h3>
                <p className="text-gray-500 text-xs">{edu.school}</p>
                <p className="text-gray-400 text-sm mt-2">{edu.desc}</p>
              </div>
            ))}
          </div>

          {/* SKILLS */}
          <h2 className="text-xl font-black text-white mt-8 mb-5">
            Skills
          </h2>

          <div className="flex flex-wrap gap-2">
            {[
              "React.js",
              "Node.js",
              "MongoDB",
              "Express",
              "Tailwind",
              "JavaScript",
              "Git",
            ].map((skill) => (
              <span
                key={skill}
                className="text-xs bg-orange-500/10 text-orange-400 px-3 py-1 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Hire Me CTA */}
          <div className="mt-8 bg-white/3 border border-white/5 p-5 rounded-2xl text-center">
            <h3 className="text-white font-bold mb-2">
              Need a Developer?
            </h3>

            <p className="text-gray-500 text-sm mb-4">
              I am available for freelance work on Fiverr.
            </p>

            <a
              href={fiverrLink}
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg text-sm"
            >
              Hire Me on Fiverr
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}