import { getProject } from "./projects";

const project = getProject("hyperspectral-anomaly-detection");

if (!project) {
  throw new Error("Hyperspectral project content is missing.");
}

export const research = {
  slug: project.slug,
  projectHref: `/projects/${project.slug}`,
  title: project.researchTitle ?? project.title,
  shortTitle: project.title,
  venue: "INCOWO 2026",
  status: "Accepted and presented",
  summary: project.summary,
  overview: project.overview,
  problem: project.problem,
  focus: project.focus,
  methods: project.architecture.pipeline,
  methodologyIntro: project.architecture.intro,
  statusNote:
    "The paper was accepted and presented at INCOWO 2026. Publication in proceedings or a journal is not claimed unless confirmed.",
} as const;
