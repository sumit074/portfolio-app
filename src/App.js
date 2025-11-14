import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import { Code2, Boxes, Database, Wrench, Brain } from "lucide-react";

// ✨ Premium Portfolio — Single-file React
// Features: dark mode, floating orbs, framer animations, lottie, 3D tilt, responsive menu

const container = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120 } },
};

function useTilt() {
  const ref = useRef(null);
  function onMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rx = ((y - cy) / cy) * -6;
    const ry = ((x - cx) / cx) * 8;
    el.style.setProperty("--rx", rx + "deg");
    el.style.setProperty("--ry", ry + "deg");
  }
  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", `0deg`);
    el.style.setProperty("--ry", `0deg`);
  }
  return { ref, onMove, onLeave };
}

function useHostedLottie(url) {
  const [data, setData] = useState(null);
  useEffect(() => {
    let cancelled = false;
    fetch(url)
      .then((r) => r.json())
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch(() => {
        if (!cancelled) setData(null);
        console.warn("Failed to load Lottie JSON:", url);
      });
    return () => (cancelled = true);
  }, [url]);
  return data;
}

function Nav({ dark, setDark }) {
  const [open, setOpen] = useState(false);
  return (
    <nav className={`fixed w-full z-50 transition-colors ${dark ? "bg-black/60" : "bg-white/30"} backdrop-blur-xl border-b border-white/5`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">Sumit Das</div>
          <div className="hidden md:flex text-sm text-gray-300 gap-6">
            <a href="#home" className="hover:text-white transition">Home</a>
            <a href="#projects" className="hover:text-white transition">Projects</a>
            <a href="#skills" className="hover:text-white transition">Skills</a>
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
            className="px-3 py-1 rounded-lg border border-white/10 text-sm"
          >
            {dark ? "Light" : "Dark"}
          </button>

          <button className="md:hidden p-2 rounded-md bg-white/10 text-gray-200" onClick={() => setOpen((s) => !s)}>
            ☰
          </button>
        </div>

        {open && (
          <div className="absolute top-full left-0 w-full bg-black/80 md:hidden backdrop-blur-md py-4">
            <div className="max-w-6xl mx-auto px-6 flex flex-col gap-3 text-center">
              <a href="#home" onClick={() => setOpen(false)}>Home</a>
              <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
              <a href="#skills" onClick={() => setOpen(false)}>Skills</a>
              <a href="#about" onClick={() => setOpen(false)}>About</a>
              <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

function FloatingBackground() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute left-[-10%] top-[-8%] w-[40rem] h-[40rem] rounded-full bg-purple-600/20 blur-3xl animate-float-slow" />
      <div className="absolute right-0 top-[6%] w-[28rem] h-[28rem] rounded-full bg-pink-500/18 blur-2xl animate-float-slower" />
      <div className="absolute left-[6%] bottom-0 w-[24rem] h-[24rem] rounded-full bg-indigo-400/12 blur-2xl animate-float-slower animation-delay-1000" />
      <style>{`
        .animate-float-slow{animation: float 10s ease-in-out infinite}
        .animate-float-slower{animation: float 14s ease-in-out infinite}
        .animation-delay-1000{animation-delay:1s}
        @keyframes float{0%{transform:translateY(0)}50%{transform:translateY(-25px)}100%{transform:translateY(0)}}

        /* typewriter intro */
        .typewriter-intro{
          display:inline-block;
          white-space:nowrap;
          overflow:hidden;
          border-right:2px solid #fff;
          width:0;
          animation:typing 3.8s steps(50) forwards, blink 1s step-end infinite;
        }
        @keyframes typing{to{width:100%}}
        @keyframes blink{50%{opacity:0}}
      `}</style>
    </div>
  );
}
function useRotatingText(words, delay = 1800) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, delay);
    return () => clearInterval(interval);
  }, [words, delay]);

  return words[index];
}

function Hero({ dark }) {
  const anim = useHostedLottie("https://assets2.lottiefiles.com/packages/lf20_1pxqjqps.json");

  // 🔥 Rotating text hook
  const rotating = useRotatingText([
    "Full Stack Developer",
    "Problem Solver",
    "Competitive Programmer"
  ]);

  return (
    <section
      id="home"
      className={`${
        dark
          ? "bg-gradient-to-b from-black via-gray-900 to-black"
          : "bg-gradient-to-b from-white via-gray-50 to-white"
      } min-h-screen flex items-center text-white`}
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center py-28">
        
        {/* LEFT SIDE INTRO */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-white">
            Hi, I'm
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
              {" "}Sumit Das
            </span>
          </h1>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-gray-200 flex gap-2">
            <span className="text-gray-300"></span>
            <span className="rotating-text text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-500">
              {rotating}
            </span>
          </h2>

          <p className="mt-6 text-gray-300 text-lg max-w-xl leading-relaxed">
            I build fast, scalable and real-time web applications with a strong
            focus on clean architecture, performance, and seamless user
            experiences.
          </p>

         
          <div className="mt-8 flex gap-4">
            <a
              href="#projects"
              className="px-5 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white font-semibold shadow-lg hover:scale-105 transition-transform"
            >
              See My Work
            </a>
            <a
              href="#contact"
              className="px-5 py-3 border border-white/10 rounded-lg hover:bg-white/5 transition"
            >
              Contact
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE LOTTIE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative w-full flex justify-center">
            <div className="p-1 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
              <div className="bg-black p-1 rounded-full">
                <div className="w-64 h-64 rounded-full overflow-hidden bg-black">
                  {anim ? (
                    <Lottie animationData={anim} loop autoplay />
                  ) : (
                    <div className="flex items-center justify-center w-full h-full text-gray-400">
                      Loading...
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-purple-700/20 blur-2xl"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


function ProjectCard({ c }) {
  const { ref, onMove, onLeave } = useTilt();

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      variants={item}
      className="
        tilt group p-7 rounded-2xl transition-transform
        bg-gradient-to-br from-gray-900/80 to-gray-800/40 
        border border-white/10 shadow-xl
        hover:shadow-purple-500/40 hover:border-purple-400/40
        backdrop-blur-xl relative
      "
      style={{
        transform:
          "perspective(1000px) rotateX(var(--rx, 0)) rotateY(var(--ry, 0))",
      }}
    >
      {/* Title */}
      <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500 mb-3">
        {c.title}
      </h3>

      {/* Short Description */}
      <p className="text-gray-300 leading-relaxed mb-4">{c.desc}</p>

      {/* Divider */}
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent my-4"></div>

      {/* Details Bullet Points */}
      <div>
        <h4 className="text-lg font-semibold text-purple-400 mb-2">
          Key Features:
        </h4>
        <ul className="text-gray-300 text-sm space-y-2">
          {c.details?.map((d, i) => (
            <li key={i} className="flex gap-2">
              <span className="text-purple-400 mt-[3px]">•</span>
              {d}
            </li>
          ))}
        </ul>
      </div>

      {/* Divider */}
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent my-4"></div>

      {/* Tech Stack */}
      <div>
        <h4 className="text-lg font-semibold text-purple-400 mb-3">
          Tech Stack:
        </h4>
        <div className="flex flex-wrap gap-2">
          {c.tech.map((t) => (
            <span
              key={t}
              className="
                text-xs px-2 py-1 rounded-md 
                bg-white/5 border border-white/10 text-gray-300
                group-hover:border-purple-400/40 group-hover:text-purple-300
                transition
              "
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-6 flex gap-4">
        {/* GitHub */}
        <a
          href={c.link}
          target="_blank"
          rel="noreferrer"
          className="
            px-4 py-2 text-sm font-semibold rounded-lg 
            bg-gradient-to-r from-purple-600 to-pink-600 
            text-white shadow-lg hover:scale-105 hover:shadow-purple-500/40
            transition-transform
          "
        >
          GitHub →
        </a>

        {/* Optional Live Demo */}
        {c.demo && (
          <a
            href={c.demo}
            target="_blank"
            rel="noreferrer"
            className="
              px-4 py-2 text-sm font-semibold rounded-lg border border-purple-400/40
              text-purple-300 hover:bg-purple-400/10 transition hover:scale-105
            "
          >
            Live Demo
          </a>
        )}
      </div>
    </motion.div>
  );
}


function Projects() {
  const cards = [
    {
      title: "LiveSketch (Dec 2024 – Jan 2025)",
      desc: "A real-time collaborative whiteboard enabling multiple users to draw simultaneously with hand-drawn visuals and smooth syncing.",
      details: [
        "Developed a multi-user real-time whiteboard using React + Node.js + Socket.IO",
        "Integrated JWT-based authentication for secure session control",
        "Used RoughJS for natural hand-drawn stroke effects",
        "Implemented real-time broadcast of drawings across all connected users",
        "Enabled exporting whiteboard sessions as PDF or image",
      ],
      tech: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "RoughJS", "JWT"],
      link: "https://github.com/vasutayal1010/LiveSketch",
    },
    {
      title: "CodeHub (July 2025 – Present)",
      desc: "A modern full-stack online code execution platform with multi-file editing, Docker-based execution, and persistent workspaces.",
      details: [
        "Built an online programming environment with multi-tab realtime editors",
        "Used Docker containers for secure, isolated code execution per request",
        "Implemented BullMQ + Redis for reliable job queues with retries + monitoring",
        "Enabled real-time log streaming through WebSockets",
        "Added persistent workspaces allowing users to create/save multi-file projects",
      ],
      tech: [
        "React", "Node.js", "Express", "MongoDB", "Redis", "BullMQ",
        "Docker", "Tailwind CSS", "JWT"
      ],
      link: "https://github.com/shlok1913/CodeHub",
    },
  ];

  return (
    <Section id="projects" title="Projects">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="flex flex-col gap-10"
      >
        {cards.map((c, i) => (
          <ProjectCard key={i} c={c} />
        ))}
      </motion.div>
    </Section>
  );
}



function Skills() {
  const categories = [
    {
      title: "Languages",
      icon: Code2,
      items: ["C", "C++", "JavaScript"],
    },
    {
      title: "Frameworks / Libraries",
      icon: Boxes,
      items: ["Node.js", "Express.js", "React", "RoughJS", "Socket.IO"],
    },
    {
      title: "Databases",
      icon: Database,
      items: ["MongoDB", "MySQL", "SQL"],
    },
    {
      title: "Tools",
      icon: Wrench,
      items: ["Git", "GitHub", "VS Code", "Postman"],
    },
    {
      title: "Domain Knowledge",
      icon: Brain,
      items: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming (OOP)",
        "Operating Systems (OS)",
        "Database Management Systems (DBMS)",
        "Computer Networks (CN)",
      ],
    },
  ];

  return (
    <Section id="skills" title="Skills & Tools">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {categories.map((cat) => (
          <motion.div
            key={cat.title}
            variants={item}
            className="group p-6 bg-gray-900/60 border border-white/5 rounded-xl shadow-lg hover:bg-gray-800 transition transform hover:-translate-y-1 hover:shadow-purple-500/20"
          >
            <div className="flex items-center gap-2 mb-3 text-purple-400">
              {cat.icon && <cat.icon size={20} />}
              <h3 className="text-lg font-semibold">{cat.title}</h3>
            </div>
            <ul className="text-gray-300 space-y-1 text-sm">
              {cat.items.map((s) => (
                <li key={s} className="leading-relaxed">• {s}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

function Achievements() {
  const items = [
    "Achieved Top 12 rank in DevJam 2K23 (Web Development Competition), CC Club, MNNIT Allahabad",
    "Achieved Top 15 rank in Softathalon, a competitive coding contest at MNNIT Allahabad",
    "Global Rank 153 in CodeChef Starters 170 Division 3",
    "Ranked 1900 (Knight) on LeetCode • 3★ on CodeChef",
    "Awarded Gold Medal in District Volleyball Championships, Jhapa (2018–2020)",
  ];
  return (
    <Section id="achievements" title="Achievements">
      <motion.ul
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {items.map((it, i) => (
          <motion.li
            key={i}
            variants={item}
            className="p-6 rounded-xl bg-gray-900/60 border border-white/10 shadow-lg hover:shadow-purple-500/20 transition"
          >
            {it}
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}

function About() {
  return (
    <Section id="about" title="About Me">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="bg-[#0b0b0b] p-6 rounded-lg border border-white/5 shadow-md">
          <pre className="language-bash typewriter text-sm font-mono leading-relaxed whitespace-pre-wrap text-green-300" style={{ minHeight: 180 }}>
{`$ whoami 👤
Sumit Das

$ about 🧠
I am a software engineer focused on building responsive, accessible,
and real-time web applications. I enjoy competitive programming
and working on open-source projects.

$ interests ✨
Love building real-time systems, exploring scalable architectures,
and crafting smooth UI/UX experiences.

$ mission 🚀
Turning ideas into fast, reliable and beautiful digital products.
`}
</pre>
          <div className="mt-3 text-sm text-gray-400 font-mono">$ echo "Let's build something great"</div>
        </div>

        <div className="p-6 rounded-lg bg-gradient-to-br from-gray-900/60 to-black/40 border border-white/5 shadow-md text-center flex items-center justify-center">
  <motion.div
    initial={{ opacity: 0, x: 30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="text-purple-400 text-lg font-semibold"
  >
    ← Explore my journey
  </motion.div>
</div>
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" title="Education">
      <div className="space-y-8">
        {[
          {
            school: "MNNIT Allahabad",
            detail: "B.Tech CSE (2022–Present)",
            gpa: "CPI: 7.50",
          },
          {
            school: "Siddhartha Boarding School",
            detail: "81% (2020)",
          },
          {
            school: "Devkota Secondary School",
            detail: "93.75% (2018)",
          }
        ].map((e, i) => (
          <div key={i} className="border-l-4 border-purple-500 pl-6">
            <h3 className="text-xl font-semibold">{e.school}</h3>
            <p className="text-gray-400">{e.detail}</p>
            {e.gpa && <p className="text-gray-300">{e.gpa}</p>}
          </div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-gray-900 p-8 rounded-2xl border border-white/10 shadow-lg">
          <h3 className="text-xl font-semibold text-purple-400 mb-4">Get in Touch</h3>
          <p className="text-gray-300">Feel free to reach out for jobs, collaborations, or open source work.</p>

          <div className="mt-6 space-y-3 text-gray-300">
            <p>Email: <a href="mailto:sumitdas3502@gmail.com" className="text-purple-400 underline">sumitdas3502@gmail.com</a></p>
            <p>Phone: +91-8653609424</p>
          </div>
        </div>

        <div className="bg-gray-900 p-8 rounded-2xl border border-white/10 shadow-lg">
          <h3 className="text-xl font-semibold text-purple-400 mb-4">Profiles</h3>
          <ul className="mt-3 space-y-2 text-sm text-gray-300">
            <li>GitHub: <a className="underline" href="https://github.com/sumit074">sumit074</a></li>
            <li>Codeforces: <a className="underline" href="https://codeforces.com/profile/sumit2026">sumit2026</a></li>
            <li>LeetCode: <a className="underline" href="https://leetcode.com/sumitdas2026/">sumitdas2026</a></li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="py-10">
      <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-400">© {new Date().getFullYear()} Sumit Das — Built with ❤️ and React</div>
    </footer>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="py-20 bg-transparent text-white border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-10 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export default function App() {
  const [dark, setDark] = useState(true);

  return (
    <div className={`${dark ? "dark" : ""} min-h-screen font-sans bg-black text-white`}> 
      <FloatingBackground />
      <Nav dark={dark} setDark={setDark} />
      <main className="pt-24">
        <Hero dark={dark} />
        <Projects />
        <Skills />
        <Achievements />
        <About />
        <Education />
        <Contact />
        <Footer />
      </main>

      <style>{`
        /* tilt variables default */
        .tilt{--rx:0deg;--ry:0deg;transition:transform .15s ease, box-shadow .2s ease}
        .tilt:hover{box-shadow:0 20px 50px rgba(124,58,237,0.2)}

        /* typewriter caret for about */
        .language-bash{position:relative}
        .language-bash:after{content:"";position:absolute;right:0;top:6px;width:8px;height:18px;background:linear-gradient(90deg,#9ae6b4,#68d391);animation:blink 1s steps(2) infinite}
        @keyframes blink{50%{opacity:0}}

        /* Lottie fallback style */
        .lottie-placeholder{display:flex;align-items:center;justify-content:center;color:#cbd5e1}

        /* cursor glow */
        body{cursor:default}
        .cursor-glow{position:fixed;left:0;top:0;pointer-events:none;width:40px;height:40px;border-radius:9999px;transform:translate(-50%,-50%);mix-blend-mode:screen;transition:transform .12s ease,opacity .12s}
      `}</style>
    </div>
  );
}
