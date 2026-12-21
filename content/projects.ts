export type ArchitectureLayer = {
  label: string;
  items: string[];
};

export type PipelineStep = {
  label: string;
  detail: string;
};

export type MetricPoint = {
  label: string;
  value?: string;
  body: string;
};

export type Factor = {
  title: string;
  body: string;
};

export type ContributionBlock = {
  attribution: string;
  items: string[];
};

export type ArchitectureBlock = {
  intro: string;
  layers: ArchitectureLayer[];
  pipelineTitle: string;
  pipeline: PipelineStep[];
  note?: string;
};

export type ValidationBlock = {
  intro: string;
  points: MetricPoint[];
  note?: string;
};

export type ReflectionBlock = {
  limitations: string[];
  improvements: string[];
};

export type Project = {
  slug: string;
  order: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  stack: string[];
  focus: string[];
  repo?: { label: string; href: string };
  recognition?: string;
  researchTitle?: string;
  overview: string[];
  problem: string[];
  problemFactors?: Factor[];
  solution: string[];
  contributionLabel: string;
  contribution: ContributionBlock;
  architecture: ArchitectureBlock;
  technicalDecisions: Factor[];
  validation: ValidationBlock;
  reflection: ReflectionBlock;
};

export const projects: Project[] = [
  {
    slug: "corridor-finance",
    order: "01",
    title: "Corridor Finance",
    subtitle: "AI-Powered Cross-Border Remittance Platform",
    category: "Full-stack · Fintech · Hackathon",
    summary:
      "A full-stack remittance platform developed for migrant workers as part of a hackathon team.",
    stack: [
      "React.js",
      "Node.js",
      "Supabase",
      "PostgreSQL",
      "Razorpay",
      "Docker",
      "Kubernetes",
      "Jenkins",
    ],
    focus: [
      "Full-stack development",
      "Database architecture",
      "Payment integration",
      "Containerisation",
      "Deployment automation",
    ],
    recognition: "Hackathon team project",
    overview: [
      "Corridor Finance is an AI-powered cross-border remittance platform built for migrant workers as part of a hackathon team. The platform combines a React.js front end, a Node.js back end, a Supabase (PostgreSQL) data layer and Razorpay payment integration, delivered with containerisation and automated deployment.",
      "Within the team, my work concentrated on the data layer, payment integration and the delivery pipeline — from designing the Supabase (PostgreSQL) data layer through to Docker, Kubernetes and Jenkins CI/CD.",
    ],
    problem: [
      "Migrant workers sending money across borders depend on remittance services that are reliable, clear and accessible. Behind a single transfer sits a demanding engineering workflow: recipient and transaction data must be modelled carefully, payments must be integrated cleanly, and the application must be packaged so it can be deployed consistently.",
      "Corridor Finance was built as a hackathon team project to address that workflow for migrant workers.",
    ],
    solution: [
      "The team built a full-stack remittance platform that pairs a React.js front end with a Node.js back end, a Supabase (PostgreSQL) data layer and Razorpay payment integration.",
      "On the delivery side, the application is containerised with Docker, deployed using Kubernetes and automated through Jenkins CI/CD so the build and deployment path is repeatable.",
    ],
    contributionLabel: "My contribution",
    contribution: {
      attribution: "Hackathon team project — individual contributions:",
      items: [
        "Designed the Supabase (PostgreSQL) data layer.",
        "Integrated Razorpay payment functionality.",
        "Worked on containerisation using Docker.",
        "Deployed the application using Kubernetes.",
        "Automated build and deployment workflows through Jenkins CI/CD.",
      ],
    },
    architecture: {
      intro:
        "The stack is organised into five concerns, from the user interface through to delivery automation.",
      layers: [
        { label: "Frontend", items: ["React.js"] },
        { label: "Backend", items: ["Node.js"] },
        { label: "Data layer", items: ["Supabase", "PostgreSQL"] },
        { label: "Payments", items: ["Razorpay"] },
        {
          label: "Delivery",
          items: ["Docker", "Kubernetes", "Jenkins CI/CD"],
        },
      ],
      pipelineTitle: "Build & deployment workflow",
      pipeline: [
        {
          label: "Containerise",
          detail: "Application packaged using Docker.",
        },
        {
          label: "Deploy",
          detail: "Application deployed using Kubernetes.",
        },
        {
          label: "Automate",
          detail:
            "Build and deployment workflows automated through Jenkins CI/CD.",
        },
      ],
      note: "The architecture reflects the confirmed technology stack from the project description. Individual ownership is listed under contributions.",
    },
    technicalDecisions: [
      {
        title: "Supabase & PostgreSQL — data layer",
        body: "Supabase (PostgreSQL) forms the data layer of the platform. I designed the data layer that stores and relates the application's data.",
      },
      {
        title: "Razorpay — payment integration",
        body: "Razorpay provides payment functionality for the platform. I integrated Razorpay payment functionality into the application.",
      },
      {
        title: "Docker — containerisation",
        body: "The application is containerised with Docker so it can be packaged consistently for deployment.",
      },
      {
        title: "Kubernetes — deployment",
        body: "The containerised application is deployed using Kubernetes.",
      },
      {
        title: "Jenkins — CI/CD",
        body: "Build and deployment workflows are automated through Jenkins CI/CD.",
      },
    ],
    validation: {
      intro:
        "Corridor Finance was delivered as a hackathon team project. The scope of the engineering claims is limited to the work actually implemented and described.",
      points: [
        {
          label: "Payment integration",
          body: "Razorpay payment functionality was integrated into the platform.",
        },
        {
          label: "Deployment pipeline",
          body: "The build is containerised with Docker, deployed with Kubernetes and automated through Jenkins CI/CD.",
        },
        {
          label: "Scope of claims",
          body: "No claims are made about live payment processing, security or compliance features beyond what was implemented and tested.",
        },
      ],
    },
    reflection: {
      limitations: [
        "Hackathon team build: Corridor Finance is an engineering prototype rather than a production-certified financial service.",
        "Payment processing, security and compliance scope is limited to what was implemented and tested during the project.",
        "The contributions listed above are individual contributions within a team submission.",
      ],
      improvements: [
        "Expand automated testing around the payment and transfer flows.",
        "Document the data model, architecture and deployment runbooks in more depth.",
        "Harden operational monitoring and failure handling before any real-world deployment.",
      ],
    },
  },
  {
    slug: "ab-testing-decision-engine",
    order: "02",
    title: "A/B Testing Decision Engine",
    subtitle: "Experimentation reliability, from p-value to decision",
    category: "Data science · Statistics · FastAPI",
    summary:
      "A statistical experimentation platform designed to identify unreliable A/B tests before they result in misleading business decisions.",
    stack: [
      "Python",
      "FastAPI",
      "NumPy",
      "Pandas",
      "SciPy",
      "scikit-learn",
      "Jupyter",
    ],
    focus: [
      "Experimentation infrastructure",
      "Statistical reliability",
      "Simulation",
      "Automated decision support",
    ],
    repo: {
      label: "github.com/ak141204/ab-testing-decision-engine",
      href: "https://github.com/ak141204/ab-testing-decision-engine",
    },
    overview: [
      "The A/B Testing Decision Engine is a statistical experimentation platform that goes beyond asking whether a p-value is below 0.05. It tells product teams whether they can trust a result, whether it is safe to stop testing yet, and which users the treatment actually worked for.",
      "The statistics core is fully decoupled from the presentation layer: a FastAPI backend serves an interactive dashboard, so the same decision logic could sit behind a CLI, a Slack bot or a different interface without changes to the core methods.",
    ],
    problem: [
      "Most A/B testing tutorials stop at \"run a t-test, check if p < 0.05\". In practice, that is where real experimentation mistakes begin — and each failure mode misleads teams in a different way.",
    ],
    problemFactors: [
      {
        title: "Sample Ratio Mismatch (SRM)",
        body: "A broken redirect or logging bug skews the traffic split, silently invalidating the whole test.",
      },
      {
        title: "Peeking",
        body: "Teams check dashboards daily and stop at the first significant-looking result, which inflates the true false-positive rate far above the nominal 5%.",
      },
      {
        title: "Averaging away heterogeneity",
        body: "A feature that helps power users and hurts new users can net out to \"no effect\", and a naive average kills a genuinely good feature.",
      },
    ],
    solution: [
      "The engine builds — and proves with simulation and real data — methods that address each failure mode directly, then combines them into one verdict: SHIP, KILL or HOLD.",
      "Its capabilities span statistical power analysis, Sample Ratio Mismatch detection with segment-level diagnostics, frequentist hypothesis testing and confidence intervals, sequential testing, CUPED variance reduction and Conditional Average Treatment Effect (CATE) analysis.",
    ],
    contributionLabel: "Core capabilities",
    contribution: {
      attribution: "Capabilities delivered by the engine:",
      items: [
        "Statistical power analysis.",
        "Sample Ratio Mismatch (SRM) detection, including segment-level diagnostics.",
        "Frequentist hypothesis testing and confidence intervals.",
        "Sequential testing (mSPRT, always-valid inference).",
        "CUPED variance reduction.",
        "Conditional Average Treatment Effect (CATE) analysis.",
      ],
    },
    architecture: {
      intro:
        "The statistics engine is fully decoupled from the presentation layer. The same decision logic could sit behind a CLI, a Slack bot or a different UI without any changes to the core methods.",
      layers: [
        {
          label: "Interface",
          items: [
            "Interactive dashboard (HTML/CSS/JS)",
            "FastAPI backend and /docs",
          ],
        },
        {
          label: "Decision layer",
          items: [
            "decision_engine.py — combines everything into one SHIP / KILL / HOLD verdict",
          ],
        },
        {
          label: "Statistical engine",
          items: [
            "power_analysis.py — sample size and MDE",
            "srm.py — SRM detection and root-cause segmentation",
            "frequentist.py — t-test, chi-square, confidence intervals",
            "sequential.py — mSPRT always-valid testing",
            "cuped.py — variance reduction",
            "cate.py — T-learner uplift and CATE modeling",
          ],
        },
        {
          label: "Data & validation",
          items: [
            "simulator.py — synthetic experiments with known ground-truth effects",
            "methodology_validation.ipynb — simulation and real-data proof",
            "Criteo Uplift dataset (13.9M rows)",
          ],
        },
      ],
      pipelineTitle: "From experiment to decision",
      pipeline: [
        {
          label: "Experiment data",
          detail: "Simulated experiments with known effects or real-world uplift data.",
        },
        {
          label: "Reliability checks",
          detail:
            "SRM detection, power analysis, frequentist hypothesis testing and sequential tests.",
        },
        {
          label: "Variance & segment analysis",
          detail: "CUPED variance reduction and CATE / uplift modeling.",
        },
        {
          label: "Decision verdict",
          detail:
            "decision_engine.py combines the results into a SHIP, KILL or HOLD verdict.",
        },
      ],
    },
    technicalDecisions: [
      {
        title: "Segment-level SRM diagnostics",
        body: "Instead of a yes/no SRM flag, the engine performs automated root-cause segmentation to localise which platform or segment a traffic imbalance concentrates in.",
      },
      {
        title: "Sequential testing with mSPRT",
        body: "Always-valid inference lets teams check results continuously without inflating false positives the way naive daily peeking does.",
      },
      {
        title: "CUPED variance reduction",
        body: "Pre-experiment covariates reduce variance and narrow confidence intervals without collecting additional users; the observed reduction is checked against its theoretical ρ² prediction.",
      },
      {
        title: "CATE / uplift modeling",
        body: "A T-learner estimates Conditional Average Treatment Effects on the Criteo Uplift dataset, ranking users by treatment responsiveness instead of reporting only an average effect.",
      },
      {
        title: "Known-ground-truth simulator",
        body: "A synthetic experiment generator with known ground-truth effects is used to prove each statistical method is correct, not just plausible-looking.",
      },
    ],
    validation: {
      intro:
        "Results from notebooks/methodology_validation.ipynb, which validates each method using simulation and real data:",
      points: [
        {
          value: "22.7% → 1.0%",
          label: "False-positive rate under repeated checking",
          body: "Naive daily-peeking testing showed a 22.7% false-positive rate against a nominal 5%; mSPRT stayed at 1.0% under the same conditions.",
        },
        {
          value: "11.6%",
          label: "Confidence-interval width reduction with CUPED",
          body: "Reduction matched the theoretical ρ² prediction (11.61% observed vs 11.61% predicted). In one demo run this tipped a borderline result from p = 0.0505 to p = 0.0490 without collecting a single additional user.",
        },
        {
          value: "~44%",
          label: "Users with positive predicted uplift (CATE)",
          body: "Trained on the real Criteo Uplift dataset (13.9M rows); only about 44% of targeted users showed positive predicted uplift, meaning ad spend on the remaining ~56% is plausibly wasted.",
        },
        {
          value: "58% vs 50%",
          label: "SRM root-cause isolation",
          body: "Correctly isolated an injected iOS-only traffic-split bug (58% vs 50% expected) while correctly clearing unaffected Android and Web segments in the same experiment.",
        },
      ],
      note: "Figures above are the validated results reported in the project repository.",
    },
    reflection: {
      limitations: [
        "mSPRT's false-positive rate came in below the nominal 5% (conservative), not exactly at it — a known tradeoff of always-valid testing that could be tuned via the tau parameter for better power.",
        "CUPED's variance reduction is modest on binary outcomes (conversion) compared to continuous ones (revenue) — a known, general property of CUPED, not specific to this implementation.",
        "The Qini-like ranking metric used for CATE evaluation is a simplified proxy, not a full Qini curve — sufficient to confirm the model ranks users sensibly, not a publication-grade uplift metric.",
      ],
      improvements: [
        "Tune the mSPRT tau parameter for better power while keeping always-valid error control.",
        "Move from a Qini-like ranking proxy to a full Qini curve for CATE evaluation.",
        "Add more continuous-outcome examples where CUPED's variance reduction is most pronounced.",
      ],
    },
  },
  {
    slug: "hyperspectral-anomaly-detection",
    order: "03",
    title: "Hyperspectral Image Anomaly Detection",
    subtitle: "GoDec-Guided Contamination-Aware Autoencoding — Research",
    category: "Research · AI/ML · Unsupervised detection",
    summary:
      "Research on detecting anomalous regions in hyperspectral images without relying on labelled training data.",
    researchTitle:
      "GoDec-Guided Contamination-Aware Autoencoding for Hyperspectral Anomaly Detection: Training-Set Purification and EVT Threshold Calibration",
    stack: [
      "Python",
      "GoDec decomposition",
      "CNN autoencoder",
      "Extreme Value Theory",
    ],
    focus: [
      "Unsupervised anomaly detection",
      "Hyperspectral imaging",
      "Deep learning",
      "Statistical thresholding",
    ],
    recognition: "Accepted and presented at INCOWO 2026",
    overview: [
      "This research addresses anomaly detection in hyperspectral images without relying on labelled training data. The paper — GoDec-Guided Contamination-Aware Autoencoding for Hyperspectral Anomaly Detection: Training-Set Purification and EVT Threshold Calibration — was accepted and presented at INCOWO 2026.",
      "The method combines low-rank and sparse decomposition, contamination-aware training-set purification, a CNN-based autoencoder and Extreme Value Theory for threshold calibration.",
    ],
    problem: [
      "Hyperspectral imaging captures rich spectral information across many bands, making it valuable for identifying anomalous regions. In real settings, labelled anomalies are scarce, so detectors must learn what is normal without supervised examples of what is anomalous.",
      "In an unsupervised setting, two practical risks stand out: training data may be contaminated by unlabelled anomalies, and the threshold used to flag anomalies must be calibrated reliably.",
    ],
    solution: [
      "The methodology proposes a pipeline that decomposes hyperspectral data with GoDec, purifies the training set in a contamination-aware way, learns normal structure with a CNN-based autoencoder and calibrates the anomaly threshold using Extreme Value Theory.",
      "The stages are connected: GoDec guides the contamination-aware stage, purification prepares the training signal for the autoencoder, and EVT turns anomaly scores into a statistically grounded decision threshold.",
    ],
    contributionLabel: "Recognition & research focus",
    contribution: {
      attribution: "Recognition and scope of the research:",
      items: [
        "Research paper accepted and presented at INCOWO 2026.",
        "Research focus: unsupervised anomaly detection, hyperspectral imaging, deep learning and statistical thresholding.",
        "Problem setting: detect anomalous regions in hyperspectral images without labelled training data.",
        "Core ideas: GoDec decomposition, contamination-aware training-set purification, a CNN-based autoencoder and EVT threshold calibration.",
      ],
    },
    architecture: {
      intro:
        "The methodology is a staged pipeline that moves from raw hyperspectral data to an anomaly decision.",
      layers: [
        { label: "Input", items: ["Hyperspectral image data"] },
        {
          label: "Decomposition",
          items: ["GoDec low-rank and sparse decomposition"],
        },
        {
          label: "Training set",
          items: ["Contamination-aware training-set purification"],
        },
        { label: "Model", items: ["CNN-based autoencoder"] },
        {
          label: "Thresholding",
          items: ["Extreme Value Theory (EVT) calibration"],
        },
        {
          label: "Output",
          items: ["Anomalous regions detected without labelled training data"],
        },
      ],
      pipelineTitle: "Methodology pipeline",
      pipeline: [
        {
          label: "Preprocess",
          detail: "Hyperspectral image preprocessing and normalisation.",
        },
        {
          label: "Decompose",
          detail: "GoDec low-rank and sparse decomposition.",
        },
        {
          label: "Purify",
          detail: "Contamination-aware training-set purification.",
        },
        {
          label: "Learn",
          detail: "CNN-based autoencoder trained on the purified data.",
        },
        {
          label: "Calibrate",
          detail: "Extreme Value Theory (EVT) anomaly threshold calibration.",
        },
        {
          label: "Detect",
          detail:
            "Flag anomalous regions without relying on labelled training data.",
        },
      ],
    },
    technicalDecisions: [
      {
        title: "GoDec decomposition",
        body: "GoDec separates the data into low-rank and sparse components and guides the contamination-aware stage of the pipeline.",
      },
      {
        title: "Contamination-aware purification",
        body: "Unlabelled anomalies can leak into the training set in unsupervised settings; purification reduces that contamination before the autoencoder is trained.",
      },
      {
        title: "CNN-based autoencoder",
        body: "A convolutional autoencoder learns the structure of normal hyperspectral data for reconstruction-based anomaly detection.",
      },
      {
        title: "EVT threshold calibration",
        body: "Extreme Value Theory gives the anomaly threshold a statistical basis instead of relying on an arbitrary cut-off.",
      },
    ],
    validation: {
      intro:
        "The work was accepted and presented at INCOWO 2026, where the research paper was presented.",
      points: [
        {
          label: "Recognition",
          body: "Research paper accepted and presented at INCOWO 2026.",
        },
        {
          label: "Setting",
          body: "Detection of anomalous regions in hyperspectral images without relying on labelled training data.",
        },
        {
          label: "Scope of recognition",
          body: "Acceptance and presentation are confirmed. Publication in proceedings or a journal is not claimed unless confirmed.",
        },
      ],
    },
    reflection: {
      limitations: [
        "Unsupervised setting: the detector does not rely on labelled training data, so behaviour depends on decomposition quality, training-set purity and threshold calibration.",
        "The portfolio documents the methodology and recognition; detailed experimental results belong to the research paper.",
      ],
      improvements: [
        "Evaluate robustness across different hyperspectral datasets and contamination conditions.",
        "Study the sensitivity of anomaly detection to EVT threshold calibration.",
      ],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function projectHref(slug: string): string {
  return `/projects/${slug}`;
}
