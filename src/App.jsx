import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

/* -------------------------
   EDIT ONLY THIS DATA BLOCK
   ------------------------- */
const DATA = {
  name: "Thomas Ashraf Zaki",
  title: "Full-Stack Developer",
  email: "tomasashrafzaki@gmail.com",
  avatar: "/profile.jpg",
  socials: {
    github: "https://github.com/ThomasAshrafZaki",
    linkedin: "https://www.linkedin.com/in/thomas-ashraf-b22079287",
  },
  about:
    "I’m Thomas Ashraf, a web developer from Egypt with a strong foundation in programming through 5 years of problem-solving experience with ICPC and multiple projects on GitHub.",
  education: "Third-year student — Faculty of Engineering (Communications Department)",
  skills: ["Data Structures", "System Design", "Databases", "Web Applications Development"],
  experience: [
    { title: "Training", org: "Rwad Masr (رواد مصر)" },
    { title: "Programs", org: "Information Technology Institute (ITI)" },
  ],
  services: [
    "Develop modern web applications with speed and performance",
    "Build responsive and user-friendly interfaces",
    "Design scalable and maintainable backend systems",
    "Debugging and fixing complex technical issues",
    "Deliver secure, optimized, and efficient web applications",
  ],
  projects: [], // add objects {id, title, desc, img, live, repo}
};
/* ------------------------- end DATA ------------------------ */

const fadeUp = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

export default function App() {
  return (
    <div className="min-h-screen text-gray-900">
      {/* NAV */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/70 backdrop-blur border-b border-gray-100">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-teal-400 shadow" />
            <div>
              <div className="font-semibold">{DATA.name.split(" ")[0]}</div>
              <div className="text-xs text-gray-500">{DATA.title}</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#home" className="hover:text-sky-600">Home</a>
            <a href="#about" className="hover:text-sky-600">About</a>
            <a href="#skills" className="hover:text-sky-600">Skills</a>
            <a href="#experience" className="hover:text-sky-600">Experience</a>
            <a href="#services" className="hover:text-sky-600">Services</a>
            <a href="#projects" className="hover:text-sky-600">Projects</a>
            <a href="#contact" className="hover:text-sky-600">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <a href={DATA.socials.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:bg-gray-100">
              <FaGithub />
            </a>
            <a href={DATA.socials.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:bg-gray-100">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header id="home" className="pt-20">
        <div className="container grid md:grid-cols-2 items-center gap-10 py-20">
          <motion.div {...fadeUp} className="space-y-6">
            <span className="inline-block text-xs uppercase tracking-widest bg-gray-100 px-3 py-1 rounded-full">Available for work</span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              {DATA.name}
              <span className="block text-3xl md:text-4xl text-sky-600 font-semibold">{DATA.title}</span>
            </h1>
            <p className="max-w-xl text-gray-700">{DATA.about}</p>

            <div className="flex flex-wrap items-center gap-3 mt-4">
              <a href={`mailto:${DATA.email}`} className="inline-flex items-center gap-2 bg-sky-600 text-white px-5 py-3 rounded-2xl shadow">
                <FiMail /> Contact
              </a>
              <a href="#projects" className="inline-flex items-center px-5 py-3 rounded-2xl border">See Projects</a>
            </div>

            <div className="text-sm text-gray-500 mt-4">{DATA.education}</div>
          </motion.div>

          <motion.div {...fadeUp} className="flex items-center justify-center">
            <div className="relative w-full max-w-sm">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-sky-200/30 to-teal-100 blur-xl" />
              <div className="relative overflow-hidden rounded-3xl border border-gray-100 shadow-lg">
                <img src={DATA.avatar} alt="profile" className="w-full h-96 object-cover" />
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* ABOUT */}
      <section id="about" className="py-16">
        <div className="container grid md:grid-cols-3 gap-6">
          <motion.div {...fadeUp} className="md:col-span-2 card">
            <h3 className="text-2xl font-semibold mb-3">About Me</h3>
            <p className="text-gray-700 leading-relaxed">{DATA.about}</p>
            <ul className="mt-4 text-sm text-gray-600 list-disc list-inside">
              <li>ICPC problem solving — 5 years</li>
              <li>Several GitHub projects showcasing full-stack work</li>
              <li>Training: Rwad Masr & ITI programs</li>
            </ul>
          </motion.div>

          <motion.div {...fadeUp} className="card">
            <h4 className="font-semibold mb-2">Quick Info</h4>
            <div className="text-sm text-gray-600 space-y-2">
              <div><strong>Location:</strong> Egypt</div>
              <div><strong>Open to:</strong> Internships & Freelance</div>
              <div><strong>Email:</strong> <a className="text-sky-600" href={`mailto:${DATA.email}`}>{DATA.email}</a></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-16 bg-gray-50">
        <div className="container text-center">
          <motion.h3 {...fadeUp} className="text-2xl font-semibold mb-6">Technical Skills</motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {DATA.skills.map((s, i) => (
              <motion.div key={i} whileHover={{ scale: 1.03 }} className="card text-center">
                <div className="font-medium">{s}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-16">
        <div className="container">
          <motion.h3 {...fadeUp} className="text-2xl font-semibold mb-6 text-center">Experience</motion.h3>
          <div className="grid md:grid-cols-2 gap-4">
            {DATA.experience.map((e, i) => (
              <motion.div {...fadeUp} key={i} className="card">
                <div className="font-semibold">{e.org}</div>
                <div className="text-sm text-gray-600 mt-1">{e.title}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-16 bg-gray-50">
        <div className="container">
          <motion.h3 {...fadeUp} className="text-2xl font-semibold mb-6 text-center">Services</motion.h3>
          <div className="grid md:grid-cols-3 gap-4">
            {DATA.services.map((s, i) => (
              <motion.div key={i} whileHover={{ y: -6 }} className="card">
                <div className="font-semibold mb-2">{s}</div>
                <div className="text-sm text-gray-600">I deliver this with modern best practices, testability and clean code architecture.</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-16">
        <div className="container">
          <motion.h3 {...fadeUp} className="text-2xl font-semibold mb-6 text-center">Projects</motion.h3>

          {DATA.projects.length === 0 ? (
            <div className="card text-center text-gray-500 border-dashed">No projects yet — will add them next step.</div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {DATA.projects.map(p => (
                <motion.div key={p.id} {...fadeUp} className="rounded-2xl overflow-hidden border border-gray-100 shadow">
                  <img src={p.img} alt={p.title} className="w-full h-56 object-cover" />
                  <div className="p-4">
                    <div className="font-semibold">{p.title}</div>
                    <div className="text-sm text-gray-600 mt-1">{p.desc}</div>
                    <div className="flex gap-2 mt-3">
                      {p.live && <a href={p.live} className="text-sm px-3 py-1 border rounded">Live</a>}
                      {p.repo && <a href={p.repo} className="text-sm px-3 py-1 border rounded">Repo</a>}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16 bg-gray-50">
        <div className="container">
          <motion.h3 {...fadeUp} className="text-2xl font-semibold mb-4 text-center">Get In Touch</motion.h3>
          <div className="card text-center">
            <p className="text-gray-700 mb-4">Feel free to reach out for collaborations or just a friendly chat.</p>
            <a href={`mailto:${DATA.email}`} className="inline-flex items-center gap-2 px-6 py-3 bg-sky-600 text-white rounded-2xl">
              <FiMail /> {DATA.email}
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8">
        <div className="container text-center text-sm text-gray-500">© {new Date().getFullYear()} {DATA.name}. All rights reserved.</div>
      </footer>
    </div>
  );
}
