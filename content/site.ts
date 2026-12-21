export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const siteConfig = {
  name: "Aditya Kohinoorkar",
  initials: "AK",
  tagline: "Engineering Intelligence. Building Solutions.",
  positioning:
    "A developing engineer interested in building intelligent, scalable and data-driven technology solutions.",
  disciplines: [
    "Computer Engineering",
    "Data Analytics",
    "Data Science",
    "Software Engineering",
  ],
  description:
    "Portfolio of Aditya Kohinoorkar — final-year Computer Engineering student at MIT Academy of Engineering, Alandi, Pune, focused on software engineering, data analytics, data science and AI/ML research. Incoming opportunity at Dentsu Global Services, January 2027.",
  email: "kohinoorkaraditya2004@gmail.com",
  github: {
    label: "GitHub",
    handle: "ak141204",
    href: "https://github.com/ak141204",
  },
  linkedin: {
    label: "LinkedIn",
    handle: "aditya-kohinoorkar-mitaoe",
    href: "https://www.linkedin.com/in/aditya-kohinoorkar-mitaoe",
  },
  education: {
    degree: "BTech Computer Engineering",
    institution: "MIT Academy of Engineering, Alandi, Pune",
    status: "Final-year",
  },
  incoming: {
    organisation: "Dentsu Global Services",
    timing: "January 2027",
    status: "Incoming",
    opportunity: "Six-month internship + job opportunity",
    focus: ["Data Analytics", "Data Science", "Data Engineering"],
    summary:
      "An upcoming professional opportunity involving exposure across data analytics, data science and data engineering. Responsibilities, projects, tools and contributions will be updated as the experience progresses.",
    afterJoiningNote:
      "After joining, this entry will be updated with the official designation, team, responsibilities, tools and outcomes.",
  },
  hero: {
    intro1:
      "I am a final-year Computer Engineering student at MIT Academy of Engineering, Alandi, Pune, interested in building intelligent, scalable and data-driven technology solutions.",
    intro2:
      "My experience spans software development, AI/ML research, experimentation systems and product-oriented engineering. I enjoy transforming complex problems into practical solutions through technology, analytical thinking and continuous learning.",
  },
  about: [
    "I am a final-year BTech Computer Engineering student at MIT Academy of Engineering, Alandi, Pune, with an interest in software engineering, data science, analytics and intelligent systems.",
    "Throughout my academic journey, I have explored different areas of technology through internships, research and hands-on development projects. My experience includes an AI/ML internship through Infosys Springboard and product development and technology training experience at Black Orange Talent Pvt. Ltd.",
    "I have also worked on an A/B Testing Decision Engine, a full-stack cross-border remittance platform, and research involving hyperspectral image anomaly detection. My research work was accepted and presented at INCOWO 2026.",
    "In January 2027, I am set to begin a six-month internship and job opportunity at Dentsu Global Services, with exposure spanning data analytics, data science and data engineering.",
    "I believe in combining engineering fundamentals, analytical thinking and practical implementation to build solutions that address real-world challenges.",
  ],
  contactCopy: {
    heading: "Let's Connect",
    paragraphs: [
      "I am interested in connecting with professionals, engineering teams and individuals working across software development, data science, analytics and emerging technologies.",
      "Feel free to connect for professional opportunities, technical discussions and collaborations.",
    ],
  },
  journey: [
    {
      title: "BTech Computer Engineering",
      detail: "MIT Academy of Engineering, Alandi, Pune",
    },
    {
      title: "Infosys Springboard",
      detail:
        "AI/ML internship — AI, Machine Learning and introduction to Deep Learning",
    },
    {
      title: "Black Orange Talent",
      detail: "Product development and training internship",
    },
    {
      title: "INCOWO 2026",
      detail: "Research paper accepted and presented",
    },
    {
      title: "Software & fintech projects",
      detail: "Corridor Finance and the A/B Testing Decision Engine",
    },
    {
      title: "Dentsu Global Services",
      detail: "Incoming opportunity — January 2027",
    },
  ],
  focusPillars: [
    {
      number: "01",
      title: "Software Engineering",
      description:
        "Full-stack development, REST APIs, databases and deployment automation across the application lifecycle.",
      href: "/projects/corridor-finance",
      linkLabel: "Corridor Finance",
    },
    {
      number: "02",
      title: "Data Analytics",
      description:
        "Statistical analysis, A/B testing and data-driven decision making for reliable business conclusions.",
      href: "/projects/ab-testing-decision-engine",
      linkLabel: "A/B Testing Decision Engine",
    },
    {
      number: "03",
      title: "Data Science & AI/ML",
      description:
        "Machine learning, experimentation methods, deep learning research and anomaly detection.",
      href: "/projects/hyperspectral-anomaly-detection",
      linkLabel: "Hyperspectral anomaly detection",
    },
    {
      number: "04",
      title: "Product-Oriented Engineering",
      description:
        "Practical exposure to technology-oriented product development, technical training and real-world problem solving.",
      href: "/experience",
      linkLabel: "Experience timeline",
    },
  ],
} as const;
