// import React from "react";
// import { motion } from "framer-motion";
// import { FaGithub, FaLinkedin } from "react-icons/fa";
// import { FiMail } from "react-icons/fi";

// /* -------------------------
//    EDIT ONLY THIS DATA BLOCK
//    ------------------------- */
// const DATA = {
//   name: "Thomas Ashraf Zaki",
//   title: "Full-Stack Developer",
//   email: "tomasashrafzaki@gmail.com",
//   avatar: "/profile.jpg",
//   socials: {
//     github: "https://github.com/ThomasAshrafZaki",
//     linkedin: "https://www.linkedin.com/in/thomas-ashraf-b22079287",
//   },
//   about:
//     "I’m Thomas Ashraf, a web developer from Egypt with a strong foundation in programming through 5 years of problem-solving experience with ICPC and multiple projects on GitHub.",
//   education: "Third-year student — Faculty of Engineering (Communications Department)",
//   skills: ["Data Structures", "System Design", "Databases", "Web Applications Development"],
//   experience: [
//     { title: "Training", org: "Rwad Masr (رواد مصر)" },
//     { title: "Programs", org: "Information Technology Institute (ITI)" },
//   ],
//   services: [
//     "Develop modern web applications with speed and performance",
//     "Build responsive and user-friendly interfaces",
//     "Design scalable and maintainable backend systems",
//     "Debugging and fixing complex technical issues",
//     "Deliver secure, optimized, and efficient web applications",
//   ],
//   projects: [], // add objects {id, title, desc, img, live, repo}
// };
// /* ------------------------- end DATA ------------------------ */

// const fadeUp = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

// export default function App() {
//   return (
//     <div className="min-h-screen text-gray-900">
//       {/* NAV */}
//       <nav className="fixed top-0 inset-x-0 z-50 bg-white/70 backdrop-blur border-b border-gray-100">
//         <div className="container flex items-center justify-between h-16">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-teal-400 shadow" />
//             <div>
//               <div className="font-semibold">{DATA.name.split(" ")[0]}</div>
//               <div className="text-xs text-gray-500">{DATA.title}</div>
//             </div>
//           </div>

//           <div className="hidden md:flex items-center gap-6 text-sm">
//             <a href="#home" className="hover:text-sky-600">Home</a>
//             <a href="#about" className="hover:text-sky-600">About</a>
//             <a href="#skills" className="hover:text-sky-600">Skills</a>
//             <a href="#experience" className="hover:text-sky-600">Experience</a>
//             <a href="#services" className="hover:text-sky-600">Services</a>
//             <a href="#projects" className="hover:text-sky-600">Projects</a>
//             <a href="#contact" className="hover:text-sky-600">Contact</a>
//           </div>

//           <div className="flex items-center gap-3">
//             <a href={DATA.socials.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:bg-gray-100">
//               <FaGithub />
//             </a>
//             <a href={DATA.socials.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:bg-gray-100">
//               <FaLinkedin />
//             </a>
//           </div>
//         </div>
//       </nav>

//       {/* HERO */}
//       <header id="home" className="pt-20">
//         <div className="container grid md:grid-cols-2 items-center gap-10 py-20">
//           <motion.div {...fadeUp} className="space-y-6">
//             <span className="inline-block text-xs uppercase tracking-widest bg-gray-100 px-3 py-1 rounded-full">Available for work</span>
//             <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
//               {DATA.name}
//               <span className="block text-3xl md:text-4xl text-sky-600 font-semibold">{DATA.title}</span>
//             </h1>
//             <p className="max-w-xl text-gray-700">{DATA.about}</p>

//             <div className="flex flex-wrap items-center gap-3 mt-4">
//               <a href={`mailto:${DATA.email}`} className="inline-flex items-center gap-2 bg-sky-600 text-white px-5 py-3 rounded-2xl shadow">
//                 <FiMail /> Contact
//               </a>
//               <a href="#projects" className="inline-flex items-center px-5 py-3 rounded-2xl border">See Projects</a>
//             </div>

//             <div className="text-sm text-gray-500 mt-4">{DATA.education}</div>
//           </motion.div>

//           <motion.div {...fadeUp} className="flex items-center justify-center">
//             <div className="relative w-full max-w-sm">
//               <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-sky-200/30 to-teal-100 blur-xl" />
//               <div className="relative overflow-hidden rounded-3xl border border-gray-100 shadow-lg">
//                 <img src={DATA.avatar} alt="profile" className="w-full h-96 object-cover" />
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </header>

//       {/* ABOUT */}
//       <section id="about" className="py-16">
//         <div className="container grid md:grid-cols-3 gap-6">
//           <motion.div {...fadeUp} className="md:col-span-2 card">
//             <h3 className="text-2xl font-semibold mb-3">About Me</h3>
//             <p className="text-gray-700 leading-relaxed">{DATA.about}</p>
//             <ul className="mt-4 text-sm text-gray-600 list-disc list-inside">
//               <li>ICPC problem solving — 5 years</li>
//               <li>Several GitHub projects showcasing full-stack work</li>
//               <li>Training: Rwad Masr & ITI programs</li>
//             </ul>
//           </motion.div>

//           <motion.div {...fadeUp} className="card">
//             <h4 className="font-semibold mb-2">Quick Info</h4>
//             <div className="text-sm text-gray-600 space-y-2">
//               <div><strong>Location:</strong> Egypt</div>
//               <div><strong>Open to:</strong> Internships & Freelance</div>
//               <div><strong>Email:</strong> <a className="text-sky-600" href={`mailto:${DATA.email}`}>{DATA.email}</a></div>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* SKILLS */}
//       <section id="skills" className="py-16 bg-gray-50">
//         <div className="container text-center">
//           <motion.h3 {...fadeUp} className="text-2xl font-semibold mb-6">Technical Skills</motion.h3>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             {DATA.skills.map((s, i) => (
//               <motion.div key={i} whileHover={{ scale: 1.03 }} className="card text-center">
//                 <div className="font-medium">{s}</div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* EXPERIENCE */}
//       <section id="experience" className="py-16">
//         <div className="container">
//           <motion.h3 {...fadeUp} className="text-2xl font-semibold mb-6 text-center">Experience</motion.h3>
//           <div className="grid md:grid-cols-2 gap-4">
//             {DATA.experience.map((e, i) => (
//               <motion.div {...fadeUp} key={i} className="card">
//                 <div className="font-semibold">{e.org}</div>
//                 <div className="text-sm text-gray-600 mt-1">{e.title}</div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* SERVICES */}
//       <section id="services" className="py-16 bg-gray-50">
//         <div className="container">
//           <motion.h3 {...fadeUp} className="text-2xl font-semibold mb-6 text-center">Services</motion.h3>
//           <div className="grid md:grid-cols-3 gap-4">
//             {DATA.services.map((s, i) => (
//               <motion.div key={i} whileHover={{ y: -6 }} className="card">
//                 <div className="font-semibold mb-2">{s}</div>
//                 <div className="text-sm text-gray-600">I deliver this with modern best practices, testability and clean code architecture.</div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* PROJECTS */}
//       <section id="projects" className="py-16">
//         <div className="container">
//           <motion.h3 {...fadeUp} className="text-2xl font-semibold mb-6 text-center">Projects</motion.h3>

//           {DATA.projects.length === 0 ? (
//             <div className="card text-center text-gray-500 border-dashed">No projects yet — will add them next step.</div>
//           ) : (
//             <div className="grid md:grid-cols-2 gap-4">
//               {DATA.projects.map(p => (
//                 <motion.div key={p.id} {...fadeUp} className="rounded-2xl overflow-hidden border border-gray-100 shadow">
//                   <img src={p.img} alt={p.title} className="w-full h-56 object-cover" />
//                   <div className="p-4">
//                     <div className="font-semibold">{p.title}</div>
//                     <div className="text-sm text-gray-600 mt-1">{p.desc}</div>
//                     <div className="flex gap-2 mt-3">
//                       {p.live && <a href={p.live} className="text-sm px-3 py-1 border rounded">Live</a>}
//                       {p.repo && <a href={p.repo} className="text-sm px-3 py-1 border rounded">Repo</a>}
//                     </div>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           )}
//         </div>
//       </section>

//       {/* CONTACT */}
//       <section id="contact" className="py-16 bg-gray-50">
//         <div className="container">
//           <motion.h3 {...fadeUp} className="text-2xl font-semibold mb-4 text-center">Get In Touch</motion.h3>
//           <div className="card text-center">
//             <p className="text-gray-700 mb-4">Feel free to reach out for collaborations or just a friendly chat.</p>
//             <a href={`mailto:${DATA.email}`} className="inline-flex items-center gap-2 px-6 py-3 bg-sky-600 text-white rounded-2xl">
//               <FiMail /> {DATA.email}
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* FOOTER */}
//       <footer className="py-8">
//         <div className="container text-center text-sm text-gray-500">© {new Date().getFullYear()} {DATA.name}. All rights reserved.</div>
//       </footer>
//     </div>
//   );
// }

// import React from "react";
// import { motion } from "framer-motion";
// import { FaGithub, FaLinkedin } from "react-icons/fa";
// import { FiMail } from "react-icons/fi";

// /* -------------------------
//    DATA BLOCK (عدل هنا لو حاب)
//    ------------------------- */
// const DATA = {
//   name: "Thomas Ashraf Zaki",
//   title: "Full-Stack Developer",
//   email: "tomasashrafzaki@gmail.com",
//   avatar: "/profile.jpg",
//   socials: {
//     github: "https://github.com/ThomasAshrafZaki",
//     linkedin: "https://www.linkedin.com/in/thomas-ashraf-b22079287",
//   },
//   about:
//     "I build polished, high-performance web apps. I focus on clean architecture, modern UI, and delightful UX — from idea to production.",
//   education: "Third-year student — Faculty of Engineering (Communications Department)",
//   skills: ["Data Structures", "System Design", "Databases", "Web Apps Development"],
//   experience: [
//     { title: "Training", org: "Rwad Masr (رواد مصر)" },
//     { title: "Programs", org: "Information Technology Institute (ITI)" },
//   ],
//   services: [
//     "Responsive & modern UI",
//     "Scalable backend architecture",
//     "Performance optimization",
//     "Testing & maintainability",
//     "Security best practices",
//   ],
//   projects: [], // add objects {id, title, desc, img, live, repo}
// };
// /* ------------------------- END DATA ------------------------ */

// const appear = { initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

// export default function App() {
//   return (
//     <div className="min-h-screen text-white bg-hero-gradient antialiased">
//       {/* NAV */}
//       <nav className="fixed top-4 left-0 right-0 z-50 px-6">
//         <div className="max-w-6xl mx-auto flex items-center justify-between bg-glass/60 backdrop-blur-md border border-white/10 rounded-2xl p-2 shadow-xl">
//           <div className="flex items-center gap-3">
//             <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700 shadow-neon" aria-hidden />
//             <div>
//               <div className="font-bold text-lg">{DATA.name.split(" ")[0]}</div>
//               <div className="text-xs text-white/75">{DATA.title}</div>
//             </div>
//           </div>

//           <div className="hidden md:flex items-center gap-6 text-sm font-medium">
//             {["Home", "About", "Skills", "Experience", "Services", "Projects", "Contact"].map((it) => (
//               <a key={it} href={`#${it.toLowerCase()}`} className="text-white/80 hover:text-white transition">
//                 {it}
//               </a>
//             ))}
//           </div>

//           <div className="flex items-center gap-2">
//             <a href={DATA.socials.github} target="_blank" rel="noreferrer" aria-label="Github" className="p-2 rounded-lg hover:bg-white/10 transition">
//               <FaGithub />
//             </a>
//             <a href={DATA.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 rounded-lg hover:bg-white/10 transition">
//               <FaLinkedin />
//             </a>
//           </div>
//         </div>
//       </nav>

//       {/* HERO */}
//       <header id="home" className="pt-28 pb-12">
//         <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
//           <motion.div {...appear} className="space-y-6">
//             <span className="inline-block text-xs uppercase tracking-widest bg-white/6 text-white/80 px-3 py-1 rounded-full">Available for hire</span>

//             <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
//               {DATA.name}
//               <span className="block mt-2 text-3xl md:text-4xl neon-text font-semibold">{DATA.title}</span>
//             </h1>

//             <p className="text-white/80 max-w-xl">{DATA.about}</p>

//             <div className="flex flex-wrap gap-3 mt-6">
//               <a href={`mailto:${DATA.email}`} className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary-gradient shadow-lg hover:scale-105 transition-transform" aria-label="Contact">
//                 <FiMail /> Contact
//               </a>

//               <a href="#projects" className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 hover:bg-white/6 transition">See projects</a>
//             </div>

//             <div className="text-sm text-white/70 mt-4">{DATA.education}</div>
//           </motion.div>

//           <motion.div {...appear} className="flex justify-center">
//             <div className="relative w-full max-w-sm">
//               <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-indigo-800/30 via-purple-700/25 to-pink-700/25 blur-2xl" />
//               <div className="relative overflow-hidden rounded-3xl bg-glass border border-white/8 shadow-xl">
//                 <img src={DATA.avatar} alt={`${DATA.name} profile`} className="w-full h-96 object-cover" />
//                 <div className="absolute left-4 bottom-4 px-4 py-2 rounded-full bg-black/30 backdrop-blur-sm border border-white/6 text-sm">
//                   <div className="font-semibold">{DATA.name}</div>
//                   <div className="text-xs text-white/80">{DATA.title}</div>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </header>

//       {/* MAIN CONTENT */}
//       <main className="max-w-6xl mx-auto px-6 space-y-16 pb-24">

//         {/* ABOUT */}
//         <section id="about">
//           <div className="grid md:grid-cols-3 gap-6">
//             <motion.div {...appear} className="md:col-span-2 bg-glass rounded-2xl p-8 shadow-2xl border border-white/6">
//               <h3 className="text-2xl font-bold mb-3">About Me</h3>
//               <p className="text-white/80 leading-relaxed">{DATA.about}</p>

//               <ul className="mt-6 text-white/75 space-y-2 list-disc list-inside">
//                 <li>ICPC problem solving — 5 years</li>
//                 <li>Full-stack projects & deployments</li>
//                 <li>Training: Rwad Masr & ITI programs</li>
//               </ul>
//             </motion.div>

//             <motion.aside {...appear} className="bg-glass rounded-2xl p-6 shadow-2xl border border-white/6">
//               <h4 className="font-semibold mb-3">Quick Info</h4>
//               <div className="text-white/80 text-sm space-y-2">
//                 <div><strong>Location:</strong> Egypt</div>
//                 <div><strong>Open to:</strong> Internships & Freelance</div>
//                 <div><strong>Email:</strong> <a href={`mailto:${DATA.email}`} className="text-primary"> {DATA.email}</a></div>
//               </div>
//             </motion.aside>
//           </div>
//         </section>

//         {/* SKILLS */}
//         <section id="skills" className="">
//           <motion.h3 {...appear} className="text-2xl md:text-3xl font-bold mb-6 text-center neon-text">Technical Skills</motion.h3>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//             {DATA.skills.map((s, i) => (
//               <motion.div key={i} whileHover={{ scale: 1.04 }} className="bg-glass-weak p-5 rounded-2xl border border-white/5 text-center shadow">
//                 <div className="font-medium">{s}</div>
//               </motion.div>
//             ))}
//           </div>
//         </section>

//         {/* EXPERIENCE */}
//         <section id="experience">
//           <motion.h3 {...appear} className="text-2xl md:text-3xl font-bold mb-6 text-center">Experience</motion.h3>
//           <div className="grid md:grid-cols-2 gap-6">
//             {DATA.experience.map((e, i) => (
//               <motion.div key={i} {...appear} className="bg-glass rounded-2xl p-6 border border-white/6 shadow">
//                 <div className="font-semibold text-lg">{e.org}</div>
//                 <div className="text-white/80 mt-1">{e.title}</div>
//               </motion.div>
//             ))}
//           </div>
//         </section>

//         {/* SERVICES */}
//         <section id="services">
//           <motion.h3 {...appear} className="text-2xl md:text-3xl font-bold mb-6 text-center neon-text">Services</motion.h3>
//           <div className="grid md:grid-cols-3 gap-6">
//             {DATA.services.map((s, i) => (
//               <motion.div key={i} whileHover={{ y: -6 }} className="bg-glass-weak p-6 rounded-2xl border border-white/5 shadow">
//                 <div className="font-semibold mb-2">{s}</div>
//                 <div className="text-white/80 text-sm">Delivered with modern practices, tests and maintainable code.</div>
//               </motion.div>
//             ))}
//           </div>
//         </section>

//         {/* PROJECTS */}
//         <section id="projects">
//           <motion.h3 {...appear} className="text-2xl md:text-3xl font-bold mb-6 text-center">Projects</motion.h3>

//           {DATA.projects.length === 0 ? (
//             <div className="bg-glass p-10 rounded-2xl border border-dashed border-white/6 text-center text-white/70">No projects yet — coming soon.</div>
//           ) : (
//             <div className="grid md:grid-cols-2 gap-6">
//               {DATA.projects.map((p) => (
//                 <motion.div key={p.id} {...appear} className="rounded-2xl overflow-hidden border border-white/6 shadow bg-glass-weak">
//                   <img src={p.img} alt={p.title} className="w-full h-56 object-cover" />
//                   <div className="p-6">
//                     <div className="font-semibold">{p.title}</div>
//                     <div className="text-white/80 mt-1">{p.desc}</div>
//                     <div className="flex gap-2 mt-3">
//                       {p.live && <a href={p.live} className="text-sm px-3 py-1 border rounded hover:bg-white/6 transition">Live</a>}
//                       {p.repo && <a href={p.repo} className="text-sm px-3 py-1 border rounded hover:bg-white/6 transition">Repo</a>}
//                     </div>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           )}
//         </section>

//         {/* CONTACT */}
//         <section id="contact">
//           <motion.h3 {...appear} className="text-2xl md:text-3xl font-bold mb-6 text-center neon-text">Get In Touch</motion.h3>
//           <div className="bg-glass p-10 rounded-2xl border border-white/6 text-center shadow-lg">
//             <p className="text-white/80 mb-6">Let’s build something great together — reach out and start a conversation.</p>
//             <a href={`mailto:${DATA.email}`} className="inline-flex items-center gap-3 px-8 py-3 rounded-full bg-primary-gradient shadow-lg hover:scale-105 transition-transform">
//               <FiMail /> {DATA.email}
//             </a>
//           </div>
//         </section>

//       </main>

//       {/* FOOTER */}
//       <footer className="py-8">
//         <div className="max-w-6xl mx-auto px-6 text-center text-sm text-white/70">© {new Date().getFullYear()} {DATA.name} — All rights reserved.</div>
//       </footer>
//     </div>
//   );
// }


// import React from "react";
// import { motion } from "framer-motion";
// import { FaGithub, FaLinkedin } from "react-icons/fa";
// import { FiMail } from "react-icons/fi";

// /* --------------------------------------------
//    بيانات الصفحة - عدّل هنا لو حبيت (بشكل بسيط)
//    -------------------------------------------- */
// const DATA = {
//   name: "Thomas Ashraf Zaki",
//   title: "Full-Stack Developer",
//   email: "tomasashrafzaki@gmail.com",
//   avatar: "/profile.jpg", // ضع الصورة في public/profile.jpg أو عدّل المسار
//   socials: {
//     github: "https://github.com/ThomasAshrafZaki",
//     linkedin: "https://www.linkedin.com/in/thomas-ashraf-b22079287",
//   },
//   about:
//     "I build polished, high-performance web apps. I focus on clean architecture, modern UI, and delightful UX — from idea to production.",
//   education: "Third-year student — Faculty of Engineering (Communications Department)",
//   skills: ["Data Structures", "System Design", "Databases", "Web Apps Development"],
//   experience: [
//     { title: "Training", org: "Rwad Masr (رواد مصر)" },
//     { title: "Programs", org: "Information Technology Institute (ITI)" },
//   ],
//   services: [
//     "Responsive & modern UI",
//     "Scalable backend architecture",
//     "Performance optimization",
//     "Testing & maintainability",
//     "Security best practices",
//   ],
//   projects: [], // أضف المشاريع لاحقًا
// };
// /* -------------------------------------------- */

// /* حركة دخول العناصر */
// const fade = { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };

// export default function App() {
//   const projectsCount = DATA.projects.length;

//   return (
//     <div className="min-h-screen bg-app-gradient text-white font-inter antialiased">
//       {/* شريط التنقل (غير ثابت) */}
//       <nav className="relative z-40 py-6">
//         <div className="max-w-6xl mx-auto px-6">
//           <div className="flex items-center justify-between bg-glass-100 border border-white/6 rounded-2xl p-3">
//             <div className="flex items-center gap-3">
//               <div className="w-12 h-12 rounded-xl bg-brand-gradient shadow-brand" aria-hidden />
//               <div>
//                 <div className="font-semibold text-lg">{DATA.name.split(" ")[0]}</div>
//                 <div className="text-xs text-white/70">{DATA.title}</div>
//               </div>
//             </div>

//             <div className="hidden md:flex gap-6 items-center text-sm font-medium">
//               {["Home", "About", "Skills", "Experience", "Services", "Projects", "Contact"].map((i) => (
//                 <a key={i} href={`#${i.toLowerCase()}`} className="hover:text-accent transition-colors">{i}</a>
//               ))}
//             </div>

//             <div className="flex items-center gap-2">
//               <a href={DATA.socials.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:bg-white/6 transition"><FaGithub /></a>
//               <a href={DATA.socials.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:bg-white/6 transition"><FaLinkedin /></a>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* HERO: نص + بطاقة صورة أكبر (خلفية البطاقة فاتحة علشان الصورة تبان أحسن) */}
//       <header id="home" className="pt-6 pb-8">
//         <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
//           {/* اليسار - نص */}
//           <motion.div {...fade} className="space-y-6">
//             <span className="inline-block text-xs tracking-widest tag-accent">Available for hire</span>

//             <h1 className="h1-creative">
//               {DATA.name}
//               <span className="block mt-2 text-3xl md:text-4xl text-gradient-neon font-semibold heading-accent">{DATA.title}</span>
//             </h1>

//             <p className="text-white/80 max-w-xl">{DATA.about}</p>

//             <div className="flex flex-wrap gap-3 mt-6">
//               {/* زر رئيسي بلون مختلف (CTA) */}
//               <a href={`mailto:${DATA.email}`} className="btn-primary inline-flex items-center gap-3" aria-label="Contact">
//                 <FiMail /> Contact
//               </a>

//               {/* زر ثانوي بلون مختلف (نص بلون مغاير) */}
//               <a href="#projects" className="btn-secondary inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/8 hover:bg-white/6 transition">See projects</a>
//             </div>

//             <div className="text-sm text-white/70 mt-3">{DATA.education}</div>
//           </motion.div>

//           {/* اليمين - بطاقة الصورة (أكبر، وخلفية فاتحة داخل البطاقة) */}
//           <motion.div {...fade} className="flex justify-center md:justify-end">
//             <div className="relative w-full max-w-md profile-wrapper">
//               {/* هالة خلفية بسيطة */}
//               <div className="absolute -inset-3 rounded-3xl blur-3xl opacity-30" style={{ background: "linear-gradient(90deg,#00c2a8, #06b39a)" }} />

//               {/* البطاقة الفاتحة لعرض الصورة بشكل أفضل */}
//               <div className="relative profile-card border border-white/8 rounded-3xl overflow-hidden shadow-lg">
//                 {/* الصورة كبيرة وواضحة */}
//                 <div className="w-full">
//                   <img
//                     src={DATA.avatar}
//                     alt={`${DATA.name} profile`}
//                     className="w-full h-80 md:h-96 object-cover"
//                     style={{ display: "block" }}
//                   />
//                 </div>

//                 {/* محتوى البطاقة بالخط الداكن لأن الخلفية فاتحة هنا */}
//                 <div className="p-6 profile-card-body">
//                   <div className="flex items-start md:items-center gap-4 md:gap-6">
//                     <div>
//                       <div className="font-semibold text-xl profile-name">{DATA.name}</div>
//                       <div className="text-sm text-muted profile-title">{DATA.title}</div>
//                     </div>

//                     <div className="ml-auto flex items-center gap-2">
//                       <a href={DATA.socials.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:bg-white/6 transition text-slate-800"><FaGithub /></a>
//                       <a href={DATA.socials.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:bg-white/6 transition text-slate-800"><FaLinkedin /></a>
//                     </div>
//                   </div>

//                   {/* صف الإحصائيات: حذفنا ICPC و 5 yrs كما طلبت; الآن عمودان أوضح */}
//                   <div className="mt-6 grid grid-cols-2 gap-4 text-center stats-row">
//                     <div>
//                       <div className="text-sm text-muted">Projects</div>
//                       <div className="stat-value">{projectsCount > 0 ? projectsCount : "—"}</div>
//                     </div>

//                     <div>
//                       <div className="text-sm text-muted">Location</div>
//                       <div className="stat-value">Egypt</div>
//                     </div>
//                   </div>

//                   {/* زر Hire me داخل البطاقة */}
//                   <div className="mt-6">
//                     <a href={`mailto:${DATA.email}`} className="inline-flex items-center gap-3 px-4 py-2 rounded-full btn-card-cta hover:scale-105 transition">
//                       <FiMail /> Hire me
//                     </a>
//                   </div>
//                 </div>
//               </div>

//             </div>
//           </motion.div>
//         </div>
//       </header>

//       {/* باقي الصفحة: لم أغير الهيكل، الستايل في App.css يتحكم بالمظهر */}
//       <main className="max-w-6xl mx-auto px-6 space-y-16 pb-28">
//         {/* ABOUT */}
//         <section id="about">
//           <div className="grid md:grid-cols-3 gap-6">
//             <motion.div {...fade} className="md:col-span-2 card-creative">
//               <h3 className="text-2xl font-bold mb-3">About Me</h3>
//               <p className="text-white/80 leading-relaxed">{DATA.about}</p>

//               <ul className="mt-6 text-white/75 space-y-2 list-disc list-inside">
//                 <li>Full-stack projects & deployments</li>
//                 <li>Training: Rwad Masr & ITI programs</li>
//               </ul>
//             </motion.div>

//             <motion.aside {...fade} className="card-creative">
//               <h4 className="font-semibold mb-3">Quick Info</h4>
//               <div className="text-white/80 text-sm space-y-2">
//                 <div><strong>Location:</strong> Egypt</div>
//                 <div><strong>Open to:</strong> Internships & Freelance</div>
//                 <div><strong>Email:</strong> <a href={`mailto:${DATA.email}`} className="text-accent font-medium">{DATA.email}</a></div>
//               </div>
//             </motion.aside>
//           </div>
//         </section>

//         {/* SKILLS */}
//         <section id="skills">
//           <motion.h3 {...fade} className="text-2xl md:text-3xl font-bold mb-6 text-center text-gradient-neon">Technical Skills</motion.h3>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//             {DATA.skills.map((s, i) => (
//               <motion.div key={i} whileHover={{ scale: 1.04 }} className="tile-soft p-5 rounded-2xl border border-white/5 text-center shadow">
//                 <div className="font-medium">{s}</div>
//               </motion.div>
//             ))}
//           </div>
//         </section>

//         {/* EXPERIENCE */}
//         <section id="experience">
//           <motion.h3 {...fade} className="text-2xl md:text-3xl font-bold mb-6 text-center">Experience</motion.h3>
//           <div className="grid md:grid-cols-2 gap-6">
//             {DATA.experience.map((e, i) => (
//               <motion.div key={i} {...fade} className="card-creative">
//                 <div className="font-semibold text-lg">{e.org}</div>
//                 <div className="text-white/80 mt-1">{e.title}</div>
//               </motion.div>
//             ))}
//           </div>
//         </section>

//         {/* SERVICES */}
//         <section id="services">
//           <motion.h3 {...fade} className="text-2xl md:text-3xl font-bold mb-6 text-center text-gradient-neon">Services</motion.h3>
//           <div className="grid md:grid-cols-3 gap-6">
//             {DATA.services.map((s, i) => (
//               <motion.div key={i} whileHover={{ y: -6 }} className="p-6 rounded-2xl bg-card-soft border border-white/5 shadow">
//                 <div className="font-semibold mb-2">{s}</div>
//                 <div className="text-white/80 text-sm">Delivered with modern practices and maintainable code.</div>
//               </motion.div>
//             ))}
//           </div>
//         </section>

//         {/* PROJECTS */}
//         <section id="projects">
//           <motion.h3 {...fade} className="text-2xl md:text-3xl font-bold mb-6 text-center">Projects</motion.h3>
//           {DATA.projects.length === 0 ? (
//             <div className="card-creative text-center text-white/70 p-10 border-dashed">No projects yet — coming soon.</div>
//           ) : (
//             <div className="grid md:grid-cols-2 gap-6">
//               {DATA.projects.map((p) => (
//                 <motion.div key={p.id} {...fade} className="rounded-2xl overflow-hidden border border-white/6 shadow bg-card-soft">
//                   <img src={p.img} alt={p.title} className="w-full h-56 object-cover" />
//                   <div className="p-6">
//                     <div className="font-semibold">{p.title}</div>
//                     <div className="text-white/80 mt-1">{p.desc}</div>
//                     <div className="flex gap-2 mt-3">
//                       {p.live && <a href={p.live} className="text-sm px-3 py-1 border rounded hover:bg-white/6 transition">Live</a>}
//                       {p.repo && <a href={p.repo} className="text-sm px-3 py-1 border rounded hover:bg-white/6 transition">Repo</a>}
//                     </div>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           )}
//         </section>

//         {/* CONTACT */}
//         <section id="contact">
//           <motion.h3 {...fade} className="text-2xl md:text-3xl font-bold mb-6 text-center text-gradient-neon">Get In Touch</motion.h3>
//           <div className="card-creative text-center p-10">
//             <p className="text-white/80 mb-6">Let’s build something great together — reach out and start a conversation.</p>
//             <a href={`mailto:${DATA.email}`} className="inline-flex items-center gap-3 px-8 py-3 rounded-full btn-primary shadow-xl hover:scale-105 transition-transform">
//               <FiMail /> {DATA.email}
//             </a>
//           </div>
//         </section>
//       </main>

//       {/* Footer */}
//       <footer className="py-8">
//         <div className="max-w-6xl mx-auto px-6 text-center text-sm text-white/70">© {new Date().getFullYear()} {DATA.name} — All rights reserved.</div>
//       </footer>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaSun, FaMoon, FaCode, FaServer, FaRocket, FaFlask, FaShieldAlt } from "react-icons/fa";
import { FiMail, FiExternalLink } from "react-icons/fi";

const DATA = {
  name: "Thomas Ashraf Zaki",
  title: "Full-Stack Developer",
  email: "tomasashrafzaki@gmail.com",
  avatar: "/profile.jpg",
  socials: {
    github: "https://github.com/ThomasAshrafZaki",
    linkedin: "https://www.linkedin.com/in/thomas-ashraf-b22079287",
  },
  about: "I build polished, high-performance web apps with clean architecture, modern UI, and delightful UX.",
  education: "Third-year student — Faculty of Engineering (Communications Department)",
  skills: ["Data Structures", "System Design", "Databases", "Web Apps Development"],
  experience: [
    {
      title: "Training",
      org: "Rwad Masr (رواد مصر)",
      period: "2023",
      description: "Intensive training program focused on web development fundamentals and modern practices."
    },
    {
      title: "Programs",
      org: "Information Technology Institute (ITI)",
      period: "2024",
      description: "Advanced program covering full-stack development, system architecture, and software engineering principles."
    },
  ],
  services: [
    {
      title: "Responsive & modern UI",
      description: "Delivered with modern practices and maintainable code.",
      icon: <FaCode className="text-blue-500" />
    },
    {
      title: "Scalable backend architecture",
      description: "Robust server-side solutions that grow with your needs.",
      icon: <FaServer className="text-purple-500" />
    },
    {
      title: "Performance optimization",
      description: "Lightning-fast applications with optimized load times.",
      icon: <FaRocket className="text-teal-500" />
    },
    {
      title: "Testing & maintainability",
      description: "Clean, tested code that's easy to maintain and extend.",
      icon: <FaFlask className="text-green-500" />
    },
    {
      title: "Security best practices",
      description: "Secure applications following industry standards.",
      icon: <FaShieldAlt className="text-amber-500" />
    },
  ],
  projects: [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with payment integration and admin dashboard.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      githubUrl: "#",
      liveUrl: "#",
      image: "/project1.jpg"
    },
    {
      title: "Task Management App",
      description: "Collaborative task management application with real-time updates.",
      technologies: ["Vue.js", "Firebase", "Tailwind CSS"],
      githubUrl: "#",
      liveUrl: "#",
      image: "/project2.jpg"
    },
    {
      title: "Weather Dashboard",
      description: "Real-time weather application with forecast and location services.",
      technologies: ["React", "OpenWeather API", "Chart.js"],
      githubUrl: "#",
      liveUrl: "#",
      image: "/project3.jpg"
    }
  ],
};

const fade = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const projectsCount = DATA.projects.length;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="min-h-screen bg-app-gradient text-foreground font-inter antialiased transition-colors duration-300">
      {/* Navbar fixed */}
      <nav className="fixed top-0 left-0 right-0 z-50 py-4 backdrop-blur-md bg-nav border-b border-border/30">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-brand-gradient shadow-brand flex items-center justify-center text-white font-bold">T</div>
            <div>
              <div className="font-semibold text-lg text-primary">{DATA.name.split(" ")[0]}</div>
              <div className="text-xs text-muted">{DATA.title}</div>
            </div>
          </div>

          <div className="hidden md:flex gap-6 items-center text-sm font-medium">
            {["Home", "About", "Skills", "Experience", "Services", "Projects", "Contact"].map((i) => (
              <a key={i} href={`#${i.toLowerCase()}`} className="text-muted hover:text-accent transition-colors">{i}</a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button onClick={toggleDarkMode} className="p-2 rounded-lg hover:bg-hover transition">
              {darkMode ? <FaSun className="text-amber-300" /> : <FaMoon className="text-slate-600" />}
            </button>
            <a href={DATA.socials.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:bg-hover transition text-muted hover:text-foreground"><FaGithub /></a>
            <a href={DATA.socials.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:bg-hover transition text-muted hover:text-foreground"><FaLinkedin /></a>

            {/* Mobile menu button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-lg hover:bg-hover transition ml-2 text-muted"
            >
              <div className="w-5 h-5 flex flex-col justify-center items-center relative">
                <span className={`block w-5 h-0.5 bg-current rounded transform transition duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}`}></span>
                <span className={`block w-5 h-0.5 bg-current rounded transition duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`block w-5 h-0.5 bg-current rounded transform transition duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-nav border-t border-border/30">
            <div className="px-6 py-4 flex flex-col gap-4">
              {["Home", "About", "Skills", "Experience", "Services", "Projects", "Contact"].map((i) => (
                <a
                  key={i}
                  href={`#${i.toLowerCase()}`}
                  className="py-2 text-muted hover:text-accent transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {i}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header id="home" className="pt-28 pb-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
          {/* Left Text */}
          <motion.div {...fade} className="space-y-6">
            <span className="inline-block text-xs tracking-widest tag-accent">Available for hire</span>
            <h1 className="h1-creative">
              {DATA.name}
              <span className="block mt-2 text-3xl md:text-4xl text-gradient-neon font-semibold heading-accent">{DATA.title}</span>
            </h1>
            <p className="text-muted max-w-xl">{DATA.about}</p>
            <div className="flex flex-wrap gap-3 mt-6">
              <a href={`mailto:${DATA.email}`} className="btn-primary inline-flex items-center gap-3" aria-label="Contact"><FiMail /> Contact</a>
              <a href="#projects" className="btn-secondary inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border hover:bg-hover transition">See projects</a>
            </div>
            <div className="text-sm text-muted mt-3">{DATA.education}</div>
          </motion.div>

          {/* Right Image */}
          <motion.div {...fade} className="flex justify-center md:justify-end">
            <div className="relative w-full max-w-md profile-wrapper">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-teal-400/10 to-purple-500/5" />
              <div className="relative profile-card border border-border rounded-3xl overflow-hidden shadow-lg">
                <img src={DATA.avatar} alt={`${DATA.name} profile`} className="w-full h-80 md:h-96 object-cover" />
                <div className="p-6 profile-card-body">
                  <div className="flex items-start md:items-center gap-4 md:gap-6">
                    <div>
                      <div className="font-semibold text-xl profile-name">{DATA.name}</div>
                      <div className="text-sm text-muted profile-title">{DATA.title}</div>
                    </div>
                    <div className="ml-auto flex items-center gap-2">
                      <a href={DATA.socials.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:bg-hover transition text-muted hover:text-foreground"><FaGithub /></a>
                      <a href={DATA.socials.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-lg hover:bg-hover transition text-muted hover:text-foreground"><FaLinkedin /></a>
                    </div>
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-4 text-center stats-row">
                    <div><div className="text-sm text-muted">Projects</div><div className="stat-value">{projectsCount > 0 ? projectsCount : "—"}</div></div>
                    <div><div className="text-sm text-muted">Location</div><div className="stat-value">Egypt</div></div>
                  </div>
                  <div className="mt-6"><a href={`mailto:${DATA.email}`} className="inline-flex items-center gap-3 px-4 py-2 rounded-full btn-card-cta hover:scale-105 transition"><FiMail /> Hire me</a></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-6 space-y-32 pb-28">
        {/* About Section */}
        <section id="about" className="pt-10 pb-16">
          <div className="grid md:grid-cols-3 gap-10">
            <motion.div {...fade} className="md:col-span-2 card-creative">
              <h3 className="text-2xl font-bold mb-3 text-gradient-neon">About Me</h3>
              <p className="text-muted leading-relaxed">{DATA.about}</p>
              <p className="text-muted leading-relaxed mt-4">
                I'm passionate about creating digital experiences that are both beautiful and functional.
                With a strong foundation in engineering principles and a keen eye for design,
                I strive to build applications that solve real-world problems while providing
                an exceptional user experience.
              </p>
            </motion.div>
            <motion.aside {...fade} className="card-creative">
              <h4 className="font-semibold mb-3 text-gradient-neon">Quick Info</h4>
              <div className="text-muted text-sm space-y-2">
                <div><strong>Location:</strong> Egypt</div>
                <div><strong>Open to:</strong> Internships & Freelance</div>
                <div><strong>Email:</strong> <a href={`mailto:${DATA.email}`} className="text-accent font-medium">{DATA.email}</a></div>
                <div><strong>Education:</strong> Faculty of Engineering</div>
                <div><strong>Focus:</strong> Web Development, System Design</div>
              </div>
            </motion.aside>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="pt-10 pb-16">
          <motion.h3 {...fade} className="text-2xl md:text-3xl font-bold mb-6 text-center text-gradient-neon">Technical Skills</motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {DATA.skills.map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.04 }}
                className="tile-soft p-5 rounded-2xl border border-border text-center shadow"
              >
                <div className="font-medium text-gradient-neon">{s}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="pt-10 pb-16">
          <motion.h3 {...fade} className="text-2xl md:text-3xl font-bold mb-6 text-center text-gradient-neon">Experience & Education</motion.h3>
          <div className="grid md:grid-cols-2 gap-6">
            {DATA.experience.map((e, i) => (
              <motion.div key={i} {...fade} className="card-creative">
                <div className="font-semibold text-lg text-gradient-neon">{e.org}</div>
                <div className="text-accent mt-1">{e.title} • {e.period}</div>
                <div className="text-muted mt-3 text-sm">{e.description}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="pt-10 pb-16">
          <motion.h3 {...fade} className="text-2xl md:text-3xl font-bold mb-6 text-center text-gradient-neon">Services</motion.h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DATA.services.map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className="p-6 rounded-2xl bg-card-soft border border-border shadow flex flex-col items-center text-center"
              >
                <div className="text-3xl mb-4 p-3 rounded-full bg-hover">{s.icon}</div>
                <div className="font-semibold mb-2 text-gradient-neon">{s.title}</div>
                <div className="text-muted text-sm">{s.description}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="pt-10 pb-16">
          <motion.h3 {...fade} className="text-2xl md:text-3xl font-bold mb-6 text-center text-gradient-neon">Projects</motion.h3>
          {DATA.projects.length === 0 ? (
            <div className="card-creative text-center text-muted p-10 border-dashed">No projects yet — coming soon.</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {DATA.projects.map((project, index) => (
                <motion.div
                  key={index}
                  {...fade}
                  className="card-creative overflow-hidden group hover:border-accent/20 transition-colors"
                >
                  <div className="relative overflow-hidden h-48">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
                    <div className="w-full h-full bg-gradient-to-br from-blue-400/20 to-purple-500/20 flex items-center justify-center">
                      <span className="text-4xl">🚀</span>
                    </div>
                    <div className="absolute bottom-4 left-4 z-20">
                      <h4 className="font-bold text-white">{project.title}</h4>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-muted text-sm mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex justify-between items-center">
                      <a
                        href={project.githubUrl}
                        className="text-muted hover:text-accent transition-colors flex items-center gap-1 text-sm"
                      >
                        <FaGithub /> Code
                      </a>
                      <a
                        href={project.liveUrl}
                        className="text-accent hover:underline transition-colors flex items-center gap-1 text-sm"
                      >
                        Live Demo <FiExternalLink />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Contact Section */}
        <section id="contact" className="pt-10 pb-16">
          <motion.h3 {...fade} className="text-2xl md:text-3xl font-bold mb-6 text-center text-gradient-neon">Get In Touch</motion.h3>
          <div className="card-creative text-center p-10">
            <p className="text-muted mb-6">Let's build something great together — reach out and start a conversation.</p>
            <a href={`mailto:${DATA.email}`} className="inline-flex items-center gap-3 px-8 py-3 rounded-full btn-primary shadow-xl hover:scale-105 transition-transform">
              <FiMail /> {DATA.email}
            </a>
            <div className="flex justify-center gap-4 mt-6">
              <a href={DATA.socials.github} target="_blank" rel="noreferrer" className="p-3 rounded-full bg-hover hover:bg-accent/20 transition text-muted hover:text-foreground">
                <FaGithub />
              </a>
              <a href={DATA.socials.linkedin} target="_blank" rel="noreferrer" className="p-3 rounded-full bg-hover hover:bg-accent/20 transition text-muted hover:text-foreground">
                <FaLinkedin />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-border/30">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-muted">
          © {new Date().getFullYear()} {DATA.name} — All rights reserved.
        </div>
      </footer>
    </div>
  );
}