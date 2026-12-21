// Site content. Edit this file to update the portfolio.

export type ProjectLink = { label: string; href: string; kind: 'source' | 'live' | 'site' };
export type Project = {
  id: number;
  title: string;
  description: string;
  association: string;
  highlights: string[];
  technologies: string[];
  date_range: string;
  links: ProjectLink[];
  /** Screenshot shown on the card, 1200x750 (16:10). */
  image?: { src: string; alt: string };
};
export type Education = {
  id: number;
  institution: string;
  degree: string;
  date_range: string;
  details: string;
};

export const SITE_URL = 'https://krunal-018.vercel.app';

export const DATA = {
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
      image: { src: "/images/projects/iot.webp", alt: "IoT Data Validation project site: Sense HAT LED matrix and a sensor validator demo" },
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
      image: { src: "/images/projects/niramaya.webp", alt: "Niramaya Health AI: biomedical evidence workspace with health chat" },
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
      image: { src: "/images/projects/roro.webp", alt: "RoroFerry booking site: ferry hero image and schedule search form" },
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
      image: { src: "/images/projects/directory.webp", alt: "AI-Powered Live Directory: interactive pipeline demo comparing a business website with its listing" },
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
  ] as Education[]
};
