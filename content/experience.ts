export type Experience = {
  id: string;
  company: string;
  role: string;
  status: string;
  period?: string;
  summary: string;
  bullets: string[];
  focus?: string[];
  incoming?: boolean;
  note?: string;
};

export const experiences: Experience[] = [
  {
    id: "dentsu-global-services",
    company: "Dentsu Global Services",
    role: "Incoming Professional Opportunity",
    status: "Incoming",
    period: "January 2027",
    summary:
      "An upcoming professional opportunity involving exposure across data analytics, data science and data engineering. Responsibilities, projects, tools and contributions will be updated as the experience progresses.",
    bullets: [
      "Six-month internship + job opportunity beginning January 2027.",
      "Focus spanning data analytics, data science and data engineering.",
      "Responsibilities, projects, tools and contributions will be updated as the experience progresses.",
    ],
    focus: ["Data Analytics", "Data Science", "Data Engineering"],
    incoming: true,
    note: "After joining, this entry will be updated with the official designation, team, responsibilities, tools and outcomes.",
  },
  {
    id: "black-orange-talent",
    company: "Black Orange Talent Pvt. Ltd.",
    role: "Product Development and Training Intern",
    status: "Internship",
    summary:
      "Gained practical exposure to technology-oriented product development and training, working with students on programming, robotics, Artificial Intelligence and Internet of Things concepts.",
    bullets: [
      "Technology education and hands-on training.",
      "Robotics, AI and IoT-based learning activities.",
      "Explaining technical concepts through practical demonstrations.",
      "Product development and technology exposure.",
    ],
  },
  {
    id: "infosys-springboard",
    company: "Infosys Springboard 6.0",
    role: "AI/ML Intern",
    status: "Internship",
    summary:
      "Completed an internship focused on foundational Artificial Intelligence and Machine Learning concepts, including introductory Deep Learning.",
    bullets: [
      "Artificial Intelligence fundamentals.",
      "Machine Learning concepts.",
      "Introduction to Deep Learning.",
      "Structured technical learning and practical exposure.",
    ],
  },
];
