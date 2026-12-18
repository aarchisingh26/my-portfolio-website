/**
 * Single source of truth for site copy and data.
 * Everything here is drawn from the existing site and résumé.
 * To add a new role, project, article or tool, edit this file only.
 */

export const site = {
  name: "Aarchi Singh",
  shortName: "Aarchi",
  url: "https://aarchisingh.com",
  description:
    "Aarchi Singh is a software engineer studying Computer Science at the University of Waterloo, working on infrastructure, automation and systems.",
  location: "Toronto, Ontario",
  timeZone: "America/Toronto",
  email: "a254sing@uwaterloo.ca",
  links: {
    github: "https://github.com/aarchisingh26",
    githubRepos: "https://github.com/aarchisingh26?tab=repositories",
    linkedin: "https://www.linkedin.com/in/aarchisingh/",
  },
};

export const hero = {
  eyebrow: "Portfolio — 2026",
  intro:
    "Computer Science at the University of Waterloo. Interested in building resilient systems at the intersection of infrastructure, low-level computing, and quantitative engineering.",
};

/** Rendered as typographic wordmarks in the affiliation strip. */
export const affiliations = [
  { name: "Scotiabank", style: "sans" },
  { name: "Pinkbyte Inc.", style: "sans" },
  { name: "University of Waterloo", style: "serif" },
];

/**
 * Company logo shown in the experience tile. The image files live in
 * public/logos/ (gitignored); when a file is missing the monogram is shown.
 * The whole image is shown in the square tile; `crop` (optional) shows just one
 * region of it instead, given in source pixels and scaled by `scale`.
 */
const pinkbyteLogo = {
  src: "/logos/pinkbyte.jpeg",
  size: 200, // source image is 200×200
};

const scotiabankLogo = {
  src: "/logos/scotiabank.jpg",
  size: 736, // source image is 736×736
  // Square around the red "S" mark, trimming the white margin so it fills the tile.
  crop: { x: 132, y: 131, w: 470, h: 470, scale: 34 / 470 },
};

export const experience = [
  {
    company: "Scotiabank",
    team: "Global Banking & Markets and Wealth Management Technology",
    monogram: "S",
    logo: scotiabankLogo,
    role: "Software Engineer Intern",
    dates: "Sept – Dec 2026",
    bullets: [
      "Engineered a deterministic multi-factor ranking algorithm in Python, applying closed-form normalization and weighted scoring to 20+ financial features across 4 models to prioritize high-urgency clients and surface AUM growth opportunities.",
      "First-authoring an IEEE-format research paper (in progress) that derives analytical sensitivity bounds and shows 92–98% top-50 client retention across 1,000 simulated clients per model under ±10% weight perturbations.",
    ],
    tags: ["Python", "Multi-factor modeling", "Closed-form modeling", "Sensitivity bounds", "Perturbation analysis", "Rank correlation", "Look-through portfolio analysis"],
  },
  {
    company: "Pinkbyte Inc.",
    monogram: "Pb",
    logo: pinkbyteLogo,
    role: "Software Engineer Intern",
    dates: "Jan – Apr 2026",
    bullets: [
      "Engineered an ML-driven infrastructure autoscaling controller in Python: a Random Forest classifier over Datadog CPU, memory and network telemetry, reaching 95% validation accuracy across scale-up, scale-down and hold decisions.",
      "Deployed the inference services on Kubernetes across 10+ production environments, with stateful safeguards (cooldown windows, rollback logic, minimum-server constraints) that cut unnecessary scaling events by 90%.",
    ],
    tags: ["Python", "scikit-learn", "Datadog", "Kubernetes", "MySQL", "OCI"],
  },
  {
    company: "Pinkbyte Inc.",
    monogram: "Pb",
    logo: pinkbyteLogo,
    role: "Software Engineer Intern",
    dates: "May – Aug 2025",
    bullets: [
      "Automated OCI infrastructure provisioning and MySQL–Microsoft Access data synchronization with Terraform and Python, reducing manual setup by 90% and processing time by 80%, and eliminating 20+ hours of manual work weekly.",
    ],
    tags: ["Terraform", "OCI", "Python", "MySQL"],
  },
];

/**
 * `illustration` selects a monochrome SVG in components/ProjectIllustration.js.
 * `href` is the primary destination (live demo when one exists, otherwise source).
 */
export const projects = [
  {
    name: "KueueLite",
    subtitle: "Kubernetes scheduler",
    illustration: "scheduler",
    description:
      "A Kubernetes admission controller in Go with hierarchical quotas, resource borrowing, gang scheduling and preemption for multi-tenant CPU, memory and GPU allocation. A deterministic discrete-event simulator with weighted Dominant Resource Fairness benchmarks 4 scheduling policies across 2,000 workloads.",
    tags: ["Go", "Kubernetes", "client-go", "CRDs", "Prometheus"],
    href: "https://github.com/aarchisingh26/Kueue-lite",
    hrefLabel: "View source on GitHub",
  },
  {
    name: "QuantKernel",
    subtitle: "Derivatives pricing & risk engine",
    status: "In development",
    illustration: "montecarlo",
    description:
      "A cross-asset derivatives pricing and stochastic risk engine: a C++20 numerical core (Black-Scholes, Garman-Kohlhagen, Black-76, Monte Carlo, Greeks) bound to Python for VaR, Expected Shortfall and constrained hedge optimization of a Canadian airline’s joint fuel and USD/CAD exposure.",
    tags: ["C++20", "Python", "pybind11", "OpenMP", "CVXPY"],
    href: "https://github.com/aarchisingh26/QuantKernel",
    hrefLabel: "View source on GitHub",
  },
];

/**
 * Research & writing. The section renders only when this list is non-empty.
 * Shape: { title, status, date?, abstract, href? }
 */
export const writing = [];

/**
 * Skills, grouped. Each category is a comma-separated list (no commas inside a skill).
 * Skills named in `skillIcons` render with their logo — monochrome, brand colour on hover.
 */
const skills = (list) => list.split(", ");

export const skillIcons = {
  Python: { icon: "SiPython", brand: "#3776AB" },
  "C++": { icon: "SiCplusplus", brand: "#00599C" },
  Go: { icon: "SiGo", brand: "#00ADD8" },
  C: { icon: "SiC", brand: "#5C6BC0" },
  TypeScript: { icon: "SiTypescript", brand: "#3178C6" },
  SQL: { icon: "TbSql", brand: "rgb(var(--rgb-ink))" },
  Bash: { icon: "SiGnubash", brand: "#4EAA25" },
  NumPy: { icon: "SiNumpy", brand: "#4DABCF" },
  Pandas: { icon: "SiPandas", brand: "rgb(var(--rgb-ink))" },
  SciPy: { icon: "SiScipy", brand: "#8CAAE6" },
  "Scikit-learn": { icon: "SiScikitlearn", brand: "#F7931E" },
  AWS: { icon: "SiAmazonwebservices", brand: "#FF9900" },
  GCP: { icon: "SiGooglecloud", brand: "#4285F4" },
  Azure: { icon: "VscAzure", brand: "#0078D4" },
  OCI: { icon: "SiOracle", brand: "#F80000" },
  Docker: { icon: "SiDocker", brand: "#2496ED" },
  Kubernetes: { icon: "SiKubernetes", brand: "#326CE5" },
  Terraform: { icon: "SiTerraform", brand: "#844FBA" },
  "GitHub Actions": { icon: "SiGithubactions", brand: "#2088FF" },
  Datadog: { icon: "SiDatadog", brand: "#632CA6" },
  PostgreSQL: { icon: "SiPostgresql", brand: "#4169E1" },
  MySQL: { icon: "SiMysql", brand: "#4479A1" },
  FastAPI: { icon: "SiFastapi", brand: "#009688" },
  "Node.js": { icon: "SiNodedotjs", brand: "#5FA04E" },
  React: { icon: "SiReact", brand: "#149ECA" },
};

export const stack = [
  { category: "Languages", items: skills("Python, C++, Go, C, TypeScript, SQL, Bash") },
  { category: "Quantitative Finance", items: skills("Derivatives Pricing, Option Greeks, Monte Carlo Simulation, VaR & Expected Shortfall, Multi-Factor Modeling, Portfolio Analytics, Stress Testing") },
  { category: "Statistics & ML", items: skills("Statistical Modeling, Rank Correlation, Sensitivity Analysis, Model Validation, Random Forests, Feature Engineering") },
  { category: "Numerical Libraries", items: skills("NumPy, Pandas, SciPy, Scikit-learn, QuantLib, CVXPY, pybind11, OpenMP") },
  { category: "Systems", items: skills("Kubernetes Internals, Distributed Scheduling, Linux Namespaces & cgroups, Concurrent Programming, Memory Management, Fault Tolerance") },
  { category: "Cloud & DevOps", items: skills("AWS, GCP, Azure, OCI, Docker, Kubernetes, Terraform, GitHub Actions, Datadog") },
  { category: "Backend & Data", items: skills("PostgreSQL, MySQL, FastAPI, Node.js, React, REST APIs, ETL Pipelines") },
];

export const about = {
  paragraphs: [
    "I started writing code in a grade-eight Computers & Technology class, where a page of hand-typed HTML was enough to get me hooked. Since then my attention has drifted further down the stack — to how servers get provisioned, how a system decides when to scale, and what keeps it standing when nobody is watching.",
    "I study Computer Science at the University of Waterloo, and I like software that quietly makes someone’s day a little easier. Away from the keyboard, I’m usually reading.",
  ],
  facts: [
    { label: "Studying", value: "Honours Computer Science (Co-op), University of Waterloo" },
    { label: "Graduating", value: "2029" },
    { label: "Interests", value: "Infrastructure, low-level systems, quantitative engineering" },
    { label: "Off the clock", value: "Reading" },
  ],
};
