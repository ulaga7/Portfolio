import React, { useState, useEffect } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ExternalLink, 
  ChevronRight, 
  Code2, 
  Database, 
  Server, 
  Terminal, 
  GraduationCap, 
  Briefcase,
  MapPin,
  Calendar,
  Download,
  Sun,
  Moon
} from "lucide-react";
import { PERSONAL_INFO, EXPERIENCES, SKILLS, PROJECTS, EDUCATIONS } from "./constants";

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <motion.h2 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3 dark:text-white"
  >
    <span className="w-8 h-1 bg-accent rounded-full" />
    {children}
  </motion.h2>
);

const SkillIcon = ({ category }: { category: string }) => {
  switch (category) {
    case "Frontend": return <Code2 className="w-5 h-5 text-blue-500" />;
    case "Backend": return <Server className="w-5 h-5 text-emerald-500" />;
    case "Database & Cloud": return <Database className="w-5 h-5 text-orange-500" />;
    case "DevOps & Tools": return <Terminal className="w-5 h-5 text-purple-500" />;
    default: return <ChevronRight className="w-5 h-5 text-slate-400" />;
  }
};

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="min-h-screen selection:bg-accent/30 transition-colors duration-300">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 glass-card border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold tracking-tighter dark:text-white"
          >
            UK<span className="text-accent">.</span>
          </motion.span>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
            {["About", "Experience", "Skills", "Projects", "Education"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="hover:text-accent dark:hover:text-accent transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <motion.a
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              href={`mailto:${PERSONAL_INFO.email}`}
              className="bg-accent text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-blue-600 transition-all shadow-lg shadow-accent/20"
            >
              Hire Me
            </motion.a>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="about" className="section-padding pt-40 min-h-screen flex flex-col justify-center">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                Available for new opportunities
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 dark:text-white">
                I build scalable <br />
                <span className="text-accent">full-stack</span> solutions.
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-xl leading-relaxed">
                Hi, I'm <span className="font-semibold text-slate-900 dark:text-white">{PERSONAL_INFO.name}</span>. 
                {PERSONAL_INFO.summary}
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href={`https://linkedin.com/in/${PERSONAL_INFO.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-6 py-3 rounded-xl hover:border-accent hover:text-accent transition-all group dark:text-white"
                >
                  <Linkedin className="w-5 h-5" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a 
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-6 py-3 rounded-xl hover:border-accent hover:text-accent transition-all group dark:text-white"
                >
                  <Mail className="w-5 h-5" />
                  <span>Email</span>
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-accent/20 to-emerald-500/10 overflow-hidden relative group">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-4 p-8">
                    {SKILLS.slice(0, 4).map((cat, i) => (
                      <motion.div
                        key={cat.category}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                        className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center gap-3 hover:scale-105 transition-transform"
                      >
                        <SkillIcon category={cat.category} />
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{cat.category}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute top-10 right-10 w-20 h-20 bg-accent/10 rounded-full blur-2xl" />
                <div className="absolute bottom-10 left-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="section-padding bg-slate-100/50 dark:bg-slate-900/30">
          <div className="max-w-4xl mx-auto">
            <SectionTitle>Experience</SectionTitle>
            <div className="space-y-12">
              {EXPERIENCES.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative pl-8 border-l-2 border-slate-200 dark:border-slate-800 group"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white dark:bg-slate-950 border-2 border-accent group-hover:bg-accent transition-colors" />
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{exp.role}</h3>
                    <span className="text-sm font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400 text-sm mb-4">
                    <span className="flex items-center gap-1 font-medium text-slate-700 dark:text-slate-300">
                      <Briefcase className="w-4 h-4" /> {exp.company}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" /> {exp.location}
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="text-slate-600 dark:text-slate-400 leading-relaxed flex gap-3">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 flex-shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section-padding">
          <div className="max-w-7xl mx-auto">
            <SectionTitle>Technical Skills</SectionTitle>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SKILLS.map((cat, i) => (
                <motion.div
                  key={cat.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-8 rounded-3xl group hover:shadow-xl hover:shadow-accent/5 transition-all"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 group-hover:bg-accent/5 transition-colors">
                      <SkillIcon category={cat.category} />
                    </div>
                    <h3 className="font-bold text-lg dark:text-white">{cat.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span 
                        key={skill}
                        className="px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-sm font-medium border border-slate-100 dark:border-slate-700 hover:border-accent/30 hover:text-accent transition-all"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section-padding bg-slate-100/50 dark:bg-slate-950 text-slate-900 dark:text-white overflow-hidden transition-colors duration-300">
          <div className="max-w-7xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3 dark:text-white"
            >
              <span className="w-8 h-1 bg-accent rounded-full" />
              Featured Projects
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-8">
              {PROJECTS.map((project, i) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-8 rounded-3xl hover:border-accent/50 transition-all group"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-4 rounded-2xl bg-accent/10 text-accent">
                      <Code2 className="w-8 h-8" />
                    </div>
                    <div className="flex gap-2">
                      {project.tech.map(t => (
                        <span key={t} className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800 px-2 py-1 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors dark:text-white">{project.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                    {project.description}
                  </p>
                  <button className="flex items-center gap-2 text-sm font-bold text-accent hover:underline">
                    View Project Details <ChevronRight className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="section-padding">
          <div className="max-w-4xl mx-auto">
            <SectionTitle>Education</SectionTitle>
            <div className="grid gap-8">
              {EDUCATIONS.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="glass-card p-8 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="flex gap-6 items-start">
                    <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
                      <GraduationCap className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1 dark:text-white">{edu.degree}</h3>
                      <p className="text-slate-600 dark:text-slate-400 font-medium mb-2">{edu.institution}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-500">
                        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {edu.period}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {edu.location}</span>
                      </div>
                    </div>
                  </div>
                  {edu.cgpa && (
                    <div className="bg-emerald-500 text-white px-4 py-2 rounded-xl text-center">
                      <div className="text-[10px] uppercase font-bold tracking-widest opacity-80">CGPA</div>
                      <div className="text-lg font-bold">{edu.cgpa}</div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-12 px-6 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <span className="text-2xl font-bold tracking-tighter dark:text-white">
              UK<span className="text-accent">.</span>
            </span>
            <p className="text-slate-500 text-sm mt-2">© 2026 {PERSONAL_INFO.name}. All rights reserved.</p>
          </div>
          <div className="flex gap-6">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="p-3 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:text-accent hover:border-accent transition-all dark:text-white">
              <Mail className="w-5 h-5" />
            </a>
            <a href={`https://linkedin.com/in/${PERSONAL_INFO.linkedin}`} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:text-accent hover:border-accent transition-all dark:text-white">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href={`tel:${PERSONAL_INFO.phone}`} className="p-3 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:text-accent hover:border-accent transition-all dark:text-white">
              <Phone className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
