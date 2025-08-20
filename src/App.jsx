import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Home } from "lucide-react";
import { Github, Linkedin, Mail, Download, ExternalLink, Phone, MapPin, Menu, X } from "lucide-react";

// ✅ Single-file React app you can paste into src/App.jsx
// Tailwind CSS classes are used for styling (the preview already supports it here).
// In your local project, initialize Tailwind (instructions provided below in chat).

const PROJECTS = [
  {
    title: "Student Performance Predictor",
    description:
      "Logistic Regression + Streamlit UI. Trained on Kaggle-like dataset; predicts Good/Average/Poor and shows feature importance.",
    tech: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
    image:
      "https://images.unsplash.com/photo-1551281044-8b89a5cadc88?q=80&w=1200&auto=format&fit=crop",
    live: "#",
    repo: "#",
  },
  {
    title: "Gym Fees & Supplements App (MERN)",
    description:
      "Membership payments + preorder supplements UI. Admin can track dues and orders. Frontend in React + Tailwind.",
    tech: ["React", "Node", "MongoDB", "Express"],
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop",
    live: "#",
    repo: "#",
  },
  {
    title: "Voice Assistant UI",
    description:
      "Stylish chat front-end with voice search, media attachments, chat history, and Firebase auth.",
    tech: ["React", "Firebase", "Web Speech API"],
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop",
    live: "#",
    repo: "#",
  },
];

const SKILLS = [
  { name: "HTML5", level: 90 },
  { name: "CSS3 / Tailwind", level: 85 },
  { name: "JavaScript (ES6+)", level: 85 },
  { name: "React.js", level: 80 },
  { name: "Node.js / Express", level: 70 },
  { name: "MongoDB", level: 65 },
  { name: "Git / GitHub", level: 75 },
];

const LINKS = {
  github: "https://github.com/your-username",
  linkedin: "https://linkedin.com/in/your-id",
  email: "mailto:yourmail@example.com",
  phone: "+91 90000 00000",
  location: "Bengaluru, India",
  resumeUrl: "/Sharan_Resume.pdf", // Put your file in /public
};

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function App() {
  const [theme, setTheme] = useState("light");
  const [open, setOpen] = useState(false);
  const activeId = useScrollSpy(navItems.map((n) => n.id), 100);

  useEffect(() => {
    if (theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [theme]);

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <Header
        theme={theme}
        setTheme={setTheme}
        open={open}
        setOpen={setOpen}
        activeId={activeId}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6">
        <section id="home" className="pt-28 sm:pt-36">
          <Hero />
        </section>

        <section id="about" className="py-20">
          <About />
        </section>

        <section id="skills" className="py-20">
          <Skills />
        </section>

        <section id="projects" className="py-20">
          <Projects />
        </section>

        <section id="contact" className="py-20">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}

function Header({ theme, setTheme, open, setOpen, activeId }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 backdrop-blur bg-white/70 dark:bg-gray-900/60 border-b border-gray-200 dark:border-gray-800">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 h-16">
        <a href="#home" className="font-bold text-lg tracking-tight">Sharan<span className="text-indigo-600">.dev</span></a>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`text-sm hover:text-indigo-600 transition ${
                activeId === n.id ? "text-indigo-600 font-semibold" : "text-gray-600 dark:text-gray-300"
              }`}
            >
              {n.label}
            </a>
          ))}
          <a
            href={LINKS.resumeUrl}
            download
            className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-4 py-2 text-white text-sm shadow hover:shadow-md"
          >
            <Download className="w-4 h-4" /> Resume
          </a>
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="rounded-2xl border px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>
        </div>

        <button className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle Menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-4">
            {navItems.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="text-gray-700 dark:text-gray-200">
                {n.label}
              </a>
            ))}
            <div className="flex gap-3">
              <a href={LINKS.resumeUrl} download className="rounded-xl bg-indigo-600 px-4 py-2 text-white text-sm">
                Download Resume
              </a>
              <button
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                className="rounded-xl border px-4 py-2 text-sm"
              >
                Toggle Theme
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <p className="text-sm uppercase tracking-widest text-indigo-600 font-semibold">Full Stack Web Developer</p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold leading-tight">
          Hi, I'm Sharan — I build fast, beautiful web apps.
        </h1>
        <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-xl">
          React enthusiast with hands-on MERN experience. I love turning ideas into polished products and learning by shipping.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href="#projects" className="rounded-2xl bg-indigo-600 px-5 py-2.5 text-white shadow hover:shadow-md text-sm">View Projects</a>
          <a href="#contact" className="rounded-2xl border px-5 py-2.5 text-sm">Contact Me</a>
          <a href={LINKS.github} className="inline-flex items-center gap-2 text-sm hover:text-indigo-600"><Github className="w-4 h-4"/>GitHub</a>
          <a href={LINKS.linkedin} className="inline-flex items-center gap-2 text-sm hover:text-indigo-600"><Linkedin className="w-4 h-4"/>LinkedIn</a>
        </div>
      </motion.div>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative"
      >
        <img
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop"
          alt="Profile"
          className="rounded-3xl w-full aspect-square object-cover shadow-xl"
        />
        <div className="absolute -bottom-4 -right-4 bg-white dark:bg-gray-900 rounded-2xl shadow px-4 py-3 flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-green-500"/>
          <span className="text-sm">Open to Opportunities</span>
        </div>
      </motion.div>
    </div>
  );
}

function About() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <h2 className="text-2xl font-bold">About Me</h2>
        <p className="mt-4 text-gray-700 dark:text-gray-300">
          I'm a 5th semester BE (AIML) student focusing on modern web development. I build responsive, accessible UIs
          and integrate them with robust backends. Recently, I built a student performance predictor and a voice-assistant
          chat UI with Firebase auth and media uploads.
        </p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <InfoCard title="Experience" value="10+ Projects"/>
          <InfoCard title="Specialty" value="MERN + ML UI"/>
          <InfoCard title="Location" value={LINKS.location}/>
        </div>
      </div>
      <div className="space-y-3 rounded-3xl border p-6 dark:border-gray-800">
        <h3 className="font-semibold">Quick Contact</h3>
        <p className="flex items-center gap-2 text-sm"><Mail className="w-4 h-4"/> yourmail@example.com</p>
        <p className="flex items-center gap-2 text-sm"><Phone className="w-4 h-4"/> {LINKS.phone}</p>
        <p className="flex items-center gap-2 text-sm"><MapPin className="w-4 h-4"/> {LINKS.location}</p>
        <div className="pt-2 flex gap-3">
          <a href={LINKS.github} className="p-2 rounded-xl border hover:bg-gray-50 dark:hover:bg-gray-800"><Github className="w-4 h-4"/></a>
          <a href={LINKS.linkedin} className="p-2 rounded-xl border hover:bg-gray-50 dark:hover:bg-gray-800"><Linkedin className="w-4 h-4"/></a>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ title, value }) {
  return (
    <div className="rounded-3xl border p-6 shadow-sm hover:shadow-md transition dark:border-gray-800">
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  );
}

function Skills() {
  return (
    <div>
      <h2 className="text-2xl font-bold">Skills</h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {SKILLS.map((s) => (
          <div key={s.name} className="rounded-3xl border p-6 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <span className="font-medium">{s.name}</span>
              <span className="text-sm text-gray-500">{s.level}%</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-gray-200 dark:bg-gray-800">
              <div
                className="h-2 rounded-full bg-indigo-600"
                style={{ width: `${s.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Projects() {
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Projects</h2>
        <a href={LINKS.github} className="text-sm hover:text-indigo-600">See more on GitHub →</a>
      </div>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((p) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl overflow-hidden border dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md"
          >
            <img src={p.image} alt={p.title} className="w-full h-44 object-cover" />
            <div className="p-5">
              <h3 className="font-semibold text-lg">{p.title}</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 min-h-12">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs rounded-full border px-2 py-0.5 dark:border-gray-800">{t}</span>
                ))}
              </div>
              <div className="mt-4 flex gap-3">
                <a href={p.live} className="inline-flex items-center gap-1 text-sm hover:text-indigo-600"><ExternalLink className="w-4 h-4"/>Live</a>
                <a href={p.repo} className="inline-flex items-center gap-1 text-sm hover:text-indigo-600"><Github className="w-4 h-4"/>Code</a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

function Contact() {
  const [status, setStatus] = useState("");
  const formRef = useRef(null);

  function onSubmit(e) {
    e.preventDefault();
    const data = new FormData(formRef.current);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");
    // Simple mailto fallback. For real submissions, use Formspree/EmailJS/your API.
    window.location.href = `mailto:yourmail@example.com?subject=Portfolio%20Contact%20from%20${encodeURIComponent(
      name
    )}&body=${encodeURIComponent(message + "\n\nFrom: " + email)}`;
    setStatus("Opening your email app… If nothing happens, email me directly.");
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <h2 className="text-2xl font-bold">Contact</h2>
        <p className="mt-3 text-gray-600 dark:text-gray-300">
          Want to collaborate or hire me? Drop a message — I usually respond within a day.
        </p>
        <div className="mt-6 space-y-3">
          <a href={LINKS.email} className="flex items-center gap-3"><Mail className="w-5 h-5"/> yourmail@example.com</a>
          <p className="flex items-center gap-3"><Phone className="w-5 h-5"/> {LINKS.phone}</p>
          <p className="flex items-center gap-3"><MapPin className="w-5 h-5"/> {LINKS.location}</p>
        </div>
      </div>

      <form ref={formRef} onSubmit={onSubmit} className="rounded-3xl border p-6 dark:border-gray-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm">Name</label>
            <input name="name" required className="mt-1 w-full rounded-xl border px-3 py-2 bg-white dark:bg-gray-950 dark:border-gray-800"/>
          </div>
          <div>
            <label className="text-sm">Email</label>
            <input name="email" type="email" required className="mt-1 w-full rounded-xl border px-3 py-2 bg-white dark:bg-gray-950 dark:border-gray-800"/>
          </div>
        </div>
        <div className="mt-4">
          <label className="text-sm">Message</label>
          <textarea name="message" rows={5} required className="mt-1 w-full rounded-xl border px-3 py-2 bg-white dark:bg-gray-950 dark:border-gray-800"/>
        </div>
        <div className="mt-5 flex items-center gap-3">
          <button className="rounded-2xl bg-indigo-600 px-5 py-2.5 text-white text-sm shadow hover:shadow-md">Send</button>
          <span className="text-sm text-gray-500">{status}</span>
        </div>
      </form>
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-20 border-t py-10 text-center text-sm text-gray-500 dark:border-gray-800">
      <p>© {new Date().getFullYear()} Sharan. Built with React + Tailwind. Deployed on Vercel/Netlify.</p>
    </footer>
  );
}

// ---- Utilities ----
function useScrollSpy(ids, offset = 0) {
  const [active, setActive] = useState(ids[0] ?? null);

  const observers = useMemo(() => new Map(), []);

  useEffect(() => {
    const handle = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    };
    const options = { root: null, rootMargin: `-${offset}px 0px -80% 0px`, threshold: 0.1 };
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(handle, options);
      obs.observe(el);
      observers.set(id, obs);
    });

    return () => {
      observers.forEach((obs, id) => {
        const el = document.getElementById(id);
        if (el) obs.unobserve(el);
      });
      observers.clear();
    };
  }, [ids, offset, observers]);

  return active;
}
