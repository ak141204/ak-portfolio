export type Achievement = {
  id: string;
  title: string;
  category: string;
  issuer?: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  featured?: boolean;
};

export const achievements: Achievement[] = [
  {
    id: "incowo-2026",
    title: "INCOWO 2026 — Research paper accepted and presented",
    category: "Research",
    issuer: "INCOWO 2026",
    description:
      "GoDec-Guided Contamination-Aware Autoencoding for Hyperspectral Anomaly Detection: Training-Set Purification and EVT Threshold Calibration.",
    href: "/research",
    linkLabel: "Read the research overview",
    featured: true,
  },
  {
    id: "infosys-springboard-6",
    title: "Infosys Springboard 6.0",
    category: "Internship",
    issuer: "AI/ML Intern",
    description:
      "Internship focused on Artificial Intelligence fundamentals, Machine Learning concepts and an introduction to Deep Learning.",
    href: "/experience",
    linkLabel: "View experience timeline",
  },
  {
    id: "smart-india-hackathon-2024",
    title: "Smart India Hackathon 2024",
    category: "Hackathon",
  },
  {
    id: "tcs-ion-interview-skills",
    title: "Interview Skills",
    category: "Certification",
    issuer: "TCS iON",
  },
  {
    id: "tcs-ion-career-edge",
    title: "Career Edge – Young Professionals",
    category: "Certification",
    issuer: "TCS iON",
  },
  {
    id: "technical-training-mentorship",
    title: "Technical Training & Mentorship",
    category: "Training & Mentorship",
    description:
      "Robotics, Artificial Intelligence, IoT and programming concepts for school students.",
  },
];
