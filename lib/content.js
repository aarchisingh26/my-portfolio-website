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
    name: "Perfume Recommendation",
    illustration: "similarity",
    description:
      "A content-based recommender over a curated dataset of 46 fragrances. Enter any popular perfume and it returns the closest matches by notes and fragrance family.",
    tags: ["Python", "Flask", "scikit-learn", "TF-IDF"],
    href: "https://perfume-recommendation.up.railway.app",
    source: "https://github.com/aarchisingh26/Perfume-Recommendation",
  },
  {
    name: "Skincare Label Scanner",
    illustration: "scanner",
    description:
      "Scan a product label to get ingredient insights. OCR extracts the ingredient list and NLP with fuzzy matching flags potentially harmful and beneficial ingredients.",
    tags: ["Python", "Docker", "Streamlit", "OCR"],
    href: "https://skincare-label-scanner.up.railway.app",
    source: "https://github.com/aarchisingh26/Skincare-Label-Scanner",
  },
  {
    name: "Student Grade Tracker",
    illustration: "weights",
    description:
      "A MERN application for tracking courses and assessments. Enter grades and marking-scheme weights and see your current average update in real time.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    href: "https://student-grade-tracker-frontend.onrender.com",
    source: "https://github.com/aarchisingh26/student-grade-tracker",
  },
  {
    name: "AuraGlass",
    illustration: "mirror",
    description:
      "A team-built smart mirror with a real-time Spotify player, daily news, weather, date and time, an alarm clock, and Google Assistant.",
    tags: ["JavaScript", "Raspberry Pi"],
    href: "https://git.uwaterloo.ca/a254sing/auraglass-sourcecode",
    hrefLabel: "View source on GitLab",
  },
];

/**
 * Research & writing. The section renders only when this list is non-empty.
 * Shape: { title, status, date?, abstract, href? }
 */
export const writing = [];

/**
 * Skills, grouped. `icon` is optional (concepts have none); `brand` is the
 * original colour revealed on hover — icons are monochrome by default.
 */
export const stack = [
  {
    category: "Languages",
    items: [
      { name: "Python", icon: "SiPython", brand: "#3776AB" },
      { name: "JavaScript", icon: "SiJavascript", brand: "#E4C200" },
      { name: "TypeScript", icon: "SiTypescript", brand: "#3178C6" },
      { name: "C++", icon: "SiCplusplus", brand: "#00599C" },
      { name: "C", icon: "SiC", brand: "#5C6BC0" },
      { name: "SQL", icon: "TbSql", brand: "rgb(var(--rgb-ink))" },
      { name: "Bash", icon: "SiGnubash", brand: "#4EAA25" },
      { name: "PowerShell", icon: "TbBrandPowershell", brand: "#5391FE" },
      { name: "Go", icon: "SiGo", brand: "#00ADD8" },
      { name: "Java", icon: "FaJava", brand: "#E76F00" },
      { name: "Swift", icon: "SiSwift", brand: "#F05138" },
    ],
  },
  {
    category: "Full-stack development",
    items: [
      { name: "React.js", icon: "SiReact", brand: "#149ECA" },
      { name: "Node.js", icon: "SiNodedotjs", brand: "#5FA04E" },
      { name: "Express.js", icon: "SiExpress", brand: "rgb(var(--rgb-ink))" },
      { name: "Flask", icon: "SiFlask", brand: "rgb(var(--rgb-ink))" },
      { name: "FastAPI", icon: "SiFastapi", brand: "#009688" },
      { name: "MySQL", icon: "SiMysql", brand: "#4479A1" },
      { name: "PostgreSQL", icon: "SiPostgresql", brand: "#4169E1" },
      { name: "Postman", icon: "SiPostman", brand: "#FF6C37" },
      { name: "HTTP" },
      { name: "JSON", icon: "SiJson", brand: "rgb(var(--rgb-ink))" },
      { name: "MongoDB", icon: "SiMongodb", brand: "#47A248" },
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      { name: "AWS", icon: "SiAmazonwebservices", brand: "#FF9900" },
      { name: "Azure", icon: "VscAzure", brand: "#0078D4" },
      { name: "GCP", icon: "SiGooglecloud", brand: "#4285F4" },
      { name: "Oracle Cloud Infrastructure", icon: "SiOracle", brand: "#F80000" },
      { name: "Docker", icon: "SiDocker", brand: "#2496ED" },
      { name: "Kubernetes", icon: "SiKubernetes", brand: "#326CE5" },
      { name: "Terraform", icon: "SiTerraform", brand: "#844FBA" },
      { name: "Linux", icon: "SiLinux", brand: "rgb(var(--rgb-ink))" },
      { name: "Git", icon: "SiGit", brand: "#F05032" },
      { name: "CI/CD" },
    ],
  },
  {
    category: "Systems & reliability",
    items: [
      { name: "Datadog", icon: "SiDatadog", brand: "#632CA6" },
      { name: "Server Telemetry" },
      { name: "Distributed Monitoring" },
      { name: "Logging" },
      { name: "Autoscaling" },
      { name: "Automated Job Scheduling" },
      { name: "Resource Allocation" },
      { name: "State Management Systems" },
      { name: "Metrics Pipelines" },
    ],
  },
  {
    category: "AI & ML",
    items: [
      { name: "Scikit-learn", icon: "SiScikitlearn", brand: "#F7931E" },
      { name: "Pandas", icon: "SiPandas", brand: "rgb(var(--rgb-ink))" },
      { name: "NumPy", icon: "SiNumpy", brand: "#4DABCF" },
      { name: "Feature Engineering" },
      { name: "Computer Vision" },
      { name: "NLP" },
      { name: "Classification" },
      { name: "Regression" },
    ],
  },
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
