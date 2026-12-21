export type SkillLink = {
  label: string;
  href: string;
};

export type SkillCategory = {
  id: string;
  number: string;
  title: string;
  description: string;
  skills: string[];
  appliedIn: SkillLink[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    number: "01",
    title: "Programming",
    description:
      "Languages used across coursework, data work and application development.",
    skills: ["C++", "Python", "Java"],
    appliedIn: [
      { label: "A/B Testing Decision Engine", href: "/projects/ab-testing-decision-engine" },
    ],
  },
  {
    id: "data-science-analytics",
    number: "02",
    title: "Data Science & Analytics",
    description:
      "Statistical thinking and experimentation methods for data-driven decisions.",
    skills: [
      "Statistical analysis",
      "Machine learning",
      "A/B testing",
      "Data-driven decision making",
    ],
    appliedIn: [
      { label: "A/B Testing Decision Engine", href: "/projects/ab-testing-decision-engine" },
      {
        label: "Hyperspectral Image Anomaly Detection",
        href: "/projects/hyperspectral-anomaly-detection",
      },
    ],
  },
  {
    id: "software-development",
    number: "03",
    title: "Software Development",
    description:
      "Building full-stack applications, interfaces and APIs.",
    skills: ["React.js", "Node.js", "Django", "REST APIs", "FastAPI"],
    appliedIn: [
      { label: "Corridor Finance", href: "/projects/corridor-finance" },
      { label: "A/B Testing Decision Engine", href: "/projects/ab-testing-decision-engine" },
    ],
  },
  {
    id: "databases",
    number: "04",
    title: "Databases",
    description:
      "Relational and document data modelling, storage and querying.",
    skills: ["PostgreSQL", "Supabase", "MySQL", "MongoDB"],
    appliedIn: [
      { label: "Corridor Finance", href: "/projects/corridor-finance" },
    ],
  },
  {
    id: "cloud-devops",
    number: "05",
    title: "Cloud & DevOps",
    description:
      "Containerisation, deployment, version control and delivery automation.",
    skills: ["AWS", "Docker", "Kubernetes", "Jenkins", "Git & GitHub"],
    appliedIn: [
      { label: "Corridor Finance", href: "/projects/corridor-finance" },
    ],
  },
  {
    id: "computer-science",
    number: "06",
    title: "Computer Science",
    description:
      "Core fundamentals that underpin engineering practice.",
    skills: ["OOP", "DBMS", "Operating Systems", "Computer Networks"],
    appliedIn: [],
  },
];
