"use client"
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  Mail,
  MapPin,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  X,
  Calendar,
  Building2,
  Copy,
  Check,
  Globe,
  PlayCircle
} from 'lucide-react';

const GithubIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const LinkedinIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

// --- TYPES ---
type ProjectLink = { label: string; href: string; kind: 'source' | 'live' | 'site' };
type Project = {
  id: number;
  title: string;
  description: string;
  association: string;
  highlights: string[];
  technologies: string[];
  date_range: string;
  links: ProjectLink[];
};

// --- DATA ---
const DATA = {
  profile: {
    name: "Krunal Kaklotar",
    headline: "Digital Technology Student | AI & ML | Intelligent Systems | Future Technologies",
    location: "Wolfenbüttel, Lower Saxony, Germany",
    about: "Digital Technology student specializing in AI, ML, and Intelligent Systems at Ostfalia University of Applied Sciences. I build Python applications, backend APIs, IoT data pipelines and applied AI prototypes, and I'm looking for Werkstudent roles in AI / Machine Learning engineering.",
    profile_image: "/images/profile.jpg",
    email: "krunalkaklotar2283@gmail.com",
    linkedin: "https://www.linkedin.com/in/krunal-kaklotar",
    github: "https://github.com/krunal-018"
  },
  skills: [
    { name: "Python", category: "Programming Languages" },
    { name: "C++", category: "Programming Languages" },
    { name: "JavaScript", category: "Programming Languages" },
    { name: "TypeScript", category: "Programming Languages" },
    { name: "PHP", category: "Programming Languages" },
    { name: "FastAPI", category: "Web" },
    { name: "Flask", category: "Web" },
    { name: "React", category: "Web" },
    { name: "Next.js", category: "Web" },
    { name: "Bootstrap", category: "Web" },
    { name: "Artificial Intelligence", category: "AI/ML" },
    { name: "Machine Learning", category: "AI/ML" },
    { name: "Gemini API", category: "AI/ML" },
    { name: "Time-series Forecasting", category: "AI/ML" },
    { name: "SQL", category: "Data & Hardware" },
    { name: "SQLite", category: "Data & Hardware" },
    { name: "MySQL", category: "Data & Hardware" },
    { name: "Redis", category: "Data & Hardware" },
    { name: "Raspberry Pi", category: "Data & Hardware" },
    { name: "Git", category: "Data & Hardware" }
  ],
  projects: [
    {
      id: 1,
      title: "IoT Data Validation & Forecasting System",
      description: "Python framework that checks IoT data quality, logs every result to SQLite and shows it on a Raspberry Pi Sense HAT LED matrix, with a trend forecast for the next sensor sample.",
      association: "Ostfalia University of Applied Sciences",
      highlights: [
        "7 validators for sensor readings, time series, CSV files, timestamps, email, phone and password, driven by a configurable rules.csv",
        "4 interfaces: interactive CLI, Flask web dashboard, Sense HAT joystick UI and a scheduled sensor logger",
        "Forecasts the next temperature, humidity and pressure value and labels the trend as rising, falling or stable",
        "57 pytest cases with flake8 linting and coverage in GitLab CI"
      ],
      technologies: ["Python", "Flask", "SQLite", "Raspberry Pi", "pytest"],
      date_range: "May 2026 – Present",
      links: [
        { label: "Project site", href: "https://krunal-018.github.io/IOT-Data-Validation-System/", kind: "site" },
        { label: "Source", href: "https://github.com/krunal-018/IOT-Data-Validation-System", kind: "source" }
      ]
    },
    {
      id: 2,
      title: "Niramaya – Health AI",
      description: "Biomedical evidence workspace with AI-assisted health explanations, literature search, and visit preparation.",
      association: "VNSGU, Surat",
      highlights: [
        "Direct and research-backed chat with Gemini, grounded in retrieved PubMed abstracts shown as source cards",
        "Research Explorer for PubMed-indexed literature via the Europe PMC API",
        "Visit Prep: collect questions and sources, edit notes and download them",
        "Answers in English or German; deployed on Render with Gunicorn"
      ],
      technologies: ["Python", "Flask", "JavaScript", "Europe PMC", "Gemini"],
      date_range: "May 2025 – Jul 2025",
      links: [
        { label: "Live app", href: "https://niramaya-health-ai-bbzc.onrender.com/", kind: "live" },
        { label: "Source", href: "https://github.com/krunal-018/Niramaya-Health-AI-Symptoms-Checker-Project", kind: "source" }
      ]
    },
    {
      id: 3,
      title: "RORO Ferry Service Management System",
      description: "Web-based Ro-Ro ferry booking and management system with a passenger site and a full admin panel.",
      association: "VNSGU, Surat",
      highlights: [
        "Trip search, interactive seat selection and onboard packages and facilities",
        "PDF tickets with QR codes and email verification via PHPMailer",
        "Admin dashboard for trips, schedules, fares, bookings, cancellations and user queries",
        "Public demo runs with checkout disabled"
      ],
      technologies: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
      date_range: "Jan 2025 – Apr 2025",
      links: [
        { label: "Live demo", href: "https://roro-ferry.freedev.app/Roro-Ferry-Management-System-main/Roro-Ferry-Management-System-main/index.php", kind: "live" },
        { label: "Source", href: "https://github.com/krunal-018/Roro-Ferry-Management-System", kind: "source" }
      ]
    },
    {
      id: 4,
      title: "AI-Powered Live Directory",
      description: "Real-time business directory engine built with a team during the Kill the Search Bar hackathon.",
      association: "Hackathon Project",
      highlights: [
        "Live-data pipeline that keeps directory information up to date",
        "AI-assisted extraction with change detection and confidence scoring",
        "Real-time validation of incoming records"
      ],
      technologies: ["FastAPI", "React", "Redis", "Celery"],
      date_range: "Hackathon 2026",
      links: [
        { label: "Project site", href: "https://krunal-018.github.io/ai-live-directory/", kind: "site" }
      ]
    }
  ] as Project[],
  education: [
    {
      id: 1,
      institution: "Ostfalia University of Applied Sciences",
      degree: "M.Sc. in Digital Technology",
      date_range: "2026 – Present",
      details: "Specializing in Automation, Robotics, and Intelligent Systems."
    },
    {
      id: 2,
      institution: "VNSGU, Surat",
      degree: "B.Sc. in Information Technology",
      date_range: "2022 – 2025",
      details: "CGPA: 7.66"
    },
    {
      id: 3,
      institution: "N.P Jikadara Uma. Shala (GSEB)",
      degree: "Higher Secondary (12th Grade)",
      date_range: "Completed 2022",
      details: "Percentage: 89%"
    },
    {
      id: 4,
      institution: "Shree Sadguru Vidhyalaya (GSEB)",
      degree: "Secondary (10th Grade)",
      date_range: "Completed 2020",
      details: "Percentage: 72%"
    }
  ]
};

const LINK_ICON = { source: GithubIcon, live: PlayCircle, site: Globe };

function ProjectLinks({ links, size = 'sm' }: { links: ProjectLink[]; size?: 'sm' | 'lg' }) {
  if (!links.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link) => {
        const Icon = LINK_ICON[link.kind];
        const primary = link.kind !== 'source';
        return (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
            className={`inline-flex items-center gap-2 rounded-md border px-3 ${size === 'lg' ? 'py-2.5 text-sm' : 'py-2 text-xs'} font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-blue ${primary ? 'border-accent-blue bg-accent-blue text-white hover:opacity-90' : 'border-border text-foreground hover:border-accent-blue hover:text-accent-blue'}`}
          >
            <Icon size={14} />
            {link.label}
            <ExternalLink size={12} aria-hidden="true" className="opacity-70" />
          </a>
        );
      })}
    </div>
  );
}

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const [draftOpened, setDraftOpened] = useState(false);
  const profile = DATA.profile;

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelectedProject(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  // Opens the visitor's email app with the message filled in.
  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get('name') || '');
    const message = String(form.get('message') || '');
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setDraftOpened(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const liveCount = DATA.projects.filter(p => p.links.some(l => l.kind !== 'source')).length;
  const stats = [
    { value: DATA.projects.length, label: 'Projects' },
    { value: liveCount, label: 'Live demos' },
    { value: 'M.Sc.', label: 'Ostfalia University' }
  ];

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen selection:bg-accent-blue/30 font-sans antialiased bg-background text-foreground">
      <nav className="fixed top-0 w-full z-50 nav-blur">
        <div className="max-w-5xl mx-auto px-6 h-16 flex justify-between items-center">
          <a href="#" className="font-bold text-lg tracking-tight">
            {profile.name}<span className="text-accent-blue">.</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
            {['About', 'Projects', 'Education', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-accent-blue transition-colors">
                {item}
              </a>
            ))}
          </div>
          <a href="#contact" className="md:hidden text-xs font-bold text-accent-blue">Contact</a>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6">
        <section className="pt-28 md:pt-40 pb-20">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-8 order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-2 mb-8">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse motion-reduce:animate-none" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    Available for Werkstudent roles in AI / ML
                  </span>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.05]">
                  Digital Technology & <span className="text-accent-blue">Intelligent Systems</span>
                </h1>
                <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 font-normal leading-relaxed max-w-xl mb-12">
                  {profile.headline}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <motion.a
                    href="#projects"
                    whileHover={{ y: -2 }}
                    className="px-8 py-4 bg-foreground text-background text-sm font-bold rounded-lg hover:opacity-90 transition-all flex items-center gap-3"
                  >
                    View projects <ArrowRight size={16} />
                  </motion.a>
                  <a
                    href="#contact"
                    className="px-8 py-4 border border-border text-sm font-bold rounded-lg hover:border-accent-blue hover:text-accent-blue transition-colors"
                  >
                    Get in touch
                  </a>
                  <div className="flex gap-4 ml-2">
                    <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-accent-blue transition-colors"><LinkedinIcon size={20} /></a>
                    <a aria-label="GitHub" href={profile.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-accent-blue transition-colors"><GithubIcon size={20} /></a>
                  </div>
                </div>
                <dl className="grid grid-cols-3 gap-6 mt-14 pt-8 border-t border-border max-w-xl">
                  {stats.map((s) => (
                    <div key={s.label}>
                      <dt className="sr-only">{s.label}</dt>
                      <dd className="text-3xl font-bold tracking-tight">{s.value}</dd>
                      <dd className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mt-1">{s.label}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            </div>
            <div className="lg:col-span-4 relative order-1 lg:order-2 flex items-center gap-5 lg:block">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative w-20 shrink-0 lg:w-full aspect-square pro-card overflow-hidden lg:mb-6 lg:max-w-[280px] lg:ml-auto"
              >
                <Image
                  src={profile.profile_image}
                  alt={profile.name}
                  fill
                  sizes="(min-width: 1024px) 280px, 80px"
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  priority
                />
              </motion.div>
              <div className="flex flex-col gap-1 lg:px-2 lg:text-right">
                <div className="flex items-center gap-2 text-slate-500 font-semibold text-[10px] uppercase tracking-widest lg:justify-end">
                  <MapPin size={12} /> {profile.location}
                </div>
                <div className="text-xs font-medium text-slate-400">Master of Science in Digital Technology</div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="border-t border-border">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent-blue mb-4">/ BACKGROUND</h2>
              <h3 className="text-3xl font-bold tracking-tight mb-6">Bridging AI with Engineering.</h3>
            </div>
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-lg leading-relaxed text-slate-600 dark:text-slate-400 font-normal space-y-6"
              >
                <p>{profile.about}</p>
                <div className="grid sm:grid-cols-2 gap-10 pt-10">
                  {Array.from(new Set(DATA.skills.map(s => s.category))).map((category) => (
                    <div key={category}>
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-border pb-2">{category}</h4>
                      <div className="flex flex-wrap gap-2">
                        {DATA.skills.filter(s => s.category === category).map((skill) => (
                          <span
                            key={skill.name}
                            className="text-[11px] font-bold text-slate-600 dark:text-slate-400 px-3 py-1.5 border border-border rounded-md hover:border-accent-blue transition-colors cursor-default"
                          >
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="projects" className="border-t border-border">
          <div className="flex flex-wrap justify-between items-end gap-6 mb-16">
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent-blue mb-4">/ PORTFOLIO</h2>
              <h3 className="text-4xl font-bold tracking-tight">Selected Projects</h3>
            </div>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-accent-blue transition-colors">
              <GithubIcon size={14} /> All repositories <ChevronRight size={14} />
            </a>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {DATA.projects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group pro-card p-8 flex flex-col h-full relative"
              >
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  <span>{project.date_range}</span>
                  <span className="text-accent-blue">{project.association}</span>
                </div>
                <h4 className="text-2xl font-bold tracking-tight mb-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left hover:text-accent-blue transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-blue rounded"
                  >
                    {project.title}
                  </button>
                </h4>
                <p className="text-slate-500 dark:text-slate-400 font-normal text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map(tech => (
                    <span key={tech} className="text-[9px] font-bold uppercase tracking-widest px-2 py-1 bg-slate-50 dark:bg-slate-900 border border-border rounded text-slate-500">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                  <ProjectLinks links={project.links} />
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-accent-blue transition-colors"
                  >
                    Details <ChevronRight size={14} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="education" className="border-t border-border">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent-blue mb-12 text-center">/ ACADEMIC RECORD</h2>
            <div className="space-y-4">
              {DATA.education.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="pro-card p-8 flex flex-col md:flex-row justify-between gap-6 hover:bg-slate-50/50 dark:hover:bg-slate-900/50"
                >
                  <div className="max-w-xl">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-accent-blue block mb-2">{edu.institution}</span>
                    <h3 className="text-xl font-bold tracking-tight mb-3">{edu.degree}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-normal border-l-2 border-border pl-4">
                      {edu.details}
                    </p>
                  </div>
                  <div className="md:text-right">
                    <span className="text-[10px] font-bold tracking-widest text-slate-400">
                      {edu.date_range}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-border mb-20">
          <div className="pro-card p-8 md:p-16">
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent-blue mb-6">/ CONTACT</h2>
                <h3 className="text-4xl font-bold tracking-tight mb-6">Let&apos;s talk.</h3>
                <p className="text-slate-500 dark:text-slate-400 mb-8">
                  Open to Werkstudent roles and projects in AI, Machine Learning and Intelligent Systems.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-slate-900 dark:text-slate-100 font-semibold text-sm hover:text-accent-blue transition-colors break-all">
                    <Mail size={16} className="text-accent-blue shrink-0" />
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-[11px] font-bold text-slate-500 hover:border-accent-blue hover:text-accent-blue transition-colors"
                  >
                    {copied ? <Check size={12} /> : <Copy size={12} />} {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <div className="flex gap-6 mt-8 text-xs font-bold uppercase tracking-widest text-slate-500">
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent-blue transition-colors"><LinkedinIcon size={14} /> LinkedIn</a>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent-blue transition-colors"><GithubIcon size={14} /> GitHub</a>
                </div>
              </div>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <label className="block">
                  <span className="sr-only">Your name</span>
                  <input placeholder="Your name" name="name" required autoComplete="name" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-accent-blue transition-all text-base" />
                </label>
                <label className="block">
                  <span className="sr-only">Message</span>
                  <textarea placeholder="Message" name="message" required rows={5} className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-accent-blue transition-all text-base resize-none"></textarea>
                </label>
                <button
                  type="submit"
                  className="w-full py-4 bg-foreground text-background rounded-lg font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-3"
                >
                  <Mail size={14} /> Write email
                </button>
                <p className="text-xs text-slate-500" aria-live="polite">
                  {draftOpened
                    ? `Your email app should now be open with this message. If nothing opened, email ${profile.email} directly.`
                    : 'Opens your email app with this message filled in.'}
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6" role="dialog" aria-modal="true" aria-labelledby="project-title">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bg-background border border-border rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="flex justify-between items-center gap-4 p-6 border-b border-border sticky top-0 bg-background z-10">
                <h3 id="project-title" className="text-xl md:text-2xl font-bold tracking-tight">{selectedProject.title}</h3>
                <button
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close"
                  autoFocus
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-full transition-colors shrink-0"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 md:p-8 overflow-y-auto">
                <div className="flex flex-wrap gap-6 mb-10 text-xs font-bold uppercase tracking-widest text-slate-400">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-accent-blue" />
                    {selectedProject.date_range}
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 size={14} className="text-accent-blue" />
                    {selectedProject.association}
                  </div>
                </div>
                <div className="space-y-10">
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-blue mb-4">/ OVERVIEW</h4>
                    <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                      {selectedProject.description}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-blue mb-4">/ KEY FEATURES</h4>
                    <ul className="space-y-3">
                      {selectedProject.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-slate-600 dark:text-slate-400 leading-relaxed">
                          <ChevronRight size={16} className="text-accent-blue shrink-0 mt-1" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-blue mb-4">/ TECHNOLOGIES USED</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span key={tech} className="px-4 py-2 border border-border rounded-lg text-[11px] font-bold text-slate-600 dark:text-slate-400">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  {selectedProject.links.length > 0 && (
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-blue mb-4">/ LINKS</h4>
                      <ProjectLinks links={selectedProject.links} size="lg" />
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-bold text-lg tracking-tight">
            {profile.name}<span className="text-accent-blue">.</span>
          </div>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent-blue transition-colors">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent-blue transition-colors">GitHub</a>
            <a href={`mailto:${profile.email}`} className="hover:text-accent-blue transition-colors">Email</a>
          </div>
          <p className="text-[10px] font-bold text-slate-400 dark:text-slate-600 uppercase tracking-widest">
            © {new Date().getFullYear()} / {profile.name}
          </p>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
}
