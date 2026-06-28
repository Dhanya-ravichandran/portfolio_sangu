export const profile = {
  name: "Sangamithra Mayilsamy",
  role: "Entry-Level IT Professional · AI & Full-Stack",
  tagline:
    "ECE graduate building scalable web apps, FPGA-based real-time systems, and Agentic RAG solutions.",
  email: "sangamithramailsamy@gmail.com",
  phone: "+91 6381147062",
  location: "Tamil Nadu, India",
  resumeUrl: "/resume.pdf",
};

export const socials = {
  github: "https://github.com/sangamithramailsamy",
  linkedin: "https://linkedin.com/in/sangamithra-mailsamy",
  leetcode: "https://leetcode.com/u/qBmxH1QJvk/",
  portfolio: "https://grindgram.in/profile/sangamithramailsamy",
};

export const stats = [
  { label: "Projects Shipped", value: 12 },
  { label: "Technologies", value: 18 },
  { label: "Months of Hands-on", value: 14 },
  { label: "Certifications", value: 3 },
];

export const experience = [
  {
    role: "Python Full Stack Intern",
    company: "NANO NINO",
    period: "Jun 2025 – Jul 2025",
    location: "Coimbatore, India",
    points: [
      "Built a dynamic Flask portfolio app with RESTful routing and Jinja templating, improving page load efficiency by 30%.",
      "Designed responsive UIs with HTML, CSS, and Bootstrap, achieving 95%+ mobile compatibility.",
      "Streamlined Git/GitHub workflows, reducing code conflicts by 40%.",
    ],
  },
];

export const education = [
  {
    school: "Paavai Engineering College · Anna University",
    degree: "B.E. Electronics & Communication Engineering",
    period: "Nov 2022 – May 2026",
    detail: "CGPA: 8.4 / 10",
  },
];

export const certifications = [
  { name: "Python Full Stack", issuer: "PYspiders", year: "2026" },
  { name: "Internet of Things — ELITE", issuer: "NPTEL", year: "2024" },
];

export const achievements = [
  "Silver Medal — Hockey India Junior Women South Zone Championship 2023",
  "Team Captain · South Zone University Hockey (2 consecutive years)",
  "All India University Cross Country 10K — National Level",
];

export const projects = [
  {
    title: "Agentic RAG Compliance Analyzer",
    desc: "Multi-agent LangGraph system that autonomously analyzes GDPR / EU AI Act docs with self-correcting loops, cutting legal review by 70–80%.",
    tags: ["Python", "LangGraph", "Pinecone", "Machine Learning"],
    github: "https://github.com/sangamithramailsamy",
    demo: "#",
    accent: "bronze",
  },
  {
    title: "Airborne Threat Warning Firmware",
    desc: "FPGA firmware at DRDO — parallel pipelines reduced latency from 45 ms to 12 ms with 96.5% multisensor fusion accuracy.",
    tags: ["VHDL", "FPGA", "Embedded"],
    github: "https://github.com/sangamithramailsamy",
    demo: "#",
    accent: "teal",
  },
  {
    title: "Flask Portfolio Engine",
    desc: "Server-rendered Flask app with Jinja templating, REST endpoints, and a Bootstrap UI tuned for 95%+ mobile compatibility.",
    tags: ["Python", "Flask", "React"],
    github: "https://github.com/sangamithramailsamy",
    demo: "#",
    accent: "cream",
  },
  {
    title: "Compliance Vector Search",
    desc: "Sentence-transformer embeddings on Pinecone with a Streamlit UI delivering 100% source-cited reports with page-level traceability.",
    tags: ["Python", "Data Science", "Machine Learning"],
    github: "https://github.com/sangamithramailsamy",
    demo: "#",
    accent: "bronze",
  },
  {
    title: "Multisensor Data Fusion",
    desc: "Camera Link / SFPDP + DDR pipeline hitting 2.4 Gbps throughput with zero frame loss and <1µs synchronization.",
    tags: ["VHDL", "FPGA", "Embedded"],
    github: "https://github.com/sangamithramailsamy",
    demo: "#",
    accent: "teal",
  },
  {
    title: "REST API Toolkit",
    desc: "Reusable Flask + SQLAlchemy starter with Oracle SQL integration, validation, and OpenAPI docs out of the box.",
    tags: ["Python", "Flask"],
    github: "https://github.com/sangamithramailsamy",
    demo: "#",
    accent: "cream",
  },
];

export const projectFilters = [
  "All",
  "React",
  "Python",
  "Flask",
  "Machine Learning",
  "Data Science",
  "FPGA",
  "Embedded",
];

export const skillGroups = [
  {
    name: "Programming",
    skills: [
      { name: "Python", level: 90 },
      { name: "SQL (Oracle)", level: 80 },
      { name: "JavaScript", level: 72 },
      { name: "VHDL", level: 78 },
    ],
  },
  {
    name: "Web & Frontend",
    skills: [
      { name: "HTML / CSS", level: 88 },
      { name: "Bootstrap", level: 82 },
      { name: "React", level: 70 },
      { name: "Streamlit", level: 80 },
    ],
  },
  {
    name: "Backend & APIs",
    skills: [
      { name: "Flask", level: 85 },
      { name: "REST APIs", level: 84 },
      { name: "Jinja", level: 80 },
    ],
  },
  {
    name: "AI / ML",
    skills: [
      { name: "LangChain", level: 78 },
      { name: "LangGraph", level: 80 },
      { name: "RAG / Pinecone", level: 82 },
      { name: "LLMs / NLP", level: 76 },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git / GitHub", level: 88 },
      { name: "VS Code", level: 92 },
      { name: "Intel Quartus", level: 75 },
    ],
  },
];

export const articles = [
  {
    title: "Designing Agentic RAG Workflows with LangGraph",
    desc: "How planner-retriever-critic loops cut hallucinations by 30% in a real compliance pipeline.",
    date: "2026-02-10",
    category: "AI",
    cover: "agentic",
  },
  {
    title: "From 45ms to 12ms: Pipelining on FPGA",
    desc: "Lessons from parallelizing a real-time threat-warning pipeline at DRDO.",
    date: "2026-01-22",
    category: "Embedded",
    cover: "fpga",
  },
  {
    title: "Shipping a Flask App that Scores 95+ on Mobile",
    desc: "Practical Jinja, REST, and Bootstrap patterns I learned during my NANO NINO internship.",
    date: "2025-09-04",
    category: "Web",
    cover: "flask",
  },
  {
    title: "Pinecone + Sentence Transformers in Production",
    desc: "Embedding strategy, chunking, and source-citation that delivered 100% traceable answers.",
    date: "2025-07-18",
    category: "AI",
    cover: "pinecone",
  },
];

export const articleCategories = ["All", "AI", "Web", "Embedded"];

export const codingProfiles = [
  {
    name: "GitHub",
    user: "sangamithramailsamy",
    url: "https://github.com/sangamithramailsamy",
    stats: [{ k: "Repos", v: "20+" }, { k: "Stars", v: "—" }],
  },
  {
    name: "LeetCode",
    user: "qBmxH1QJvk",
    url: "https://leetcode.com/u/qBmxH1QJvk/",
    stats: [{ k: "Solved", v: "150+" }, { k: "Rank", v: "Active" }],
  },
  {
    name: "Portfolio",
    user: "grindgram.in",
    url: "https://grindgram.in/profile/sangamithramailsamy",
    stats: [{ k: "Live", v: "Yes" }],
  },
  {
    name: "LinkedIn",
    user: "Sangamithra Mailsamy",
    url: "https://linkedin.com/in/sangamithra-mailsamy",
    stats: [{ k: "Network", v: "Growing" }],
  },
];
