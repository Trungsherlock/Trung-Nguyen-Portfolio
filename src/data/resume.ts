// All the text on the site lives here. Edit this file to update the portfolio.

export interface Project {
  title: string;
  description: string;
  result: string;
  tags: string[];
  href?: string;
  linkLabel?: "Website" | "GitHub";
  /** Still image, 16:9. Also shown while the video loads. */
  image?: string;
  /** Short silent clip, 16:9, e.g. "/assets/projects/moey.mp4". */
  video?: string;
}

export interface Role {
  company: string;
  href?: string;
  title: string;
  dates: string;
  summary: string;
  details: string[];
}

export const profile = {
  name: "Trung Nguyen",
  headline: "I build AI agents and the backend systems behind them.",
  now: "Software engineer intern at ValueGlance. M.S. in Computer Science from UMass Amherst.",
  avatar: "/assets/avatar.webp",
  resume: "/assets/Trung_Nguyen_Resume.pdf",
  email: "trungnguyenquochn2202@gmail.com",
  github: "https://github.com/Trungsherlock",
  linkedin: "https://www.linkedin.com/in/trung-nguyen-hn2202/",
};

export const projects: Project[] = [
  {
    title: "MailSherlock",
    description:
      "AI email assistant that answers plain-English questions from your inbox. 160+ users.",
    result:
      "Raised correct answers from 17% to 92% on a 52-question synthetic benchmark.",
    tags: ["Python", "FastAPI", "LangGraph", "Claude API", "MongoDB"],
    href: "https://mailsherlock.space",
    linkLabel: "Website",
  },
  {
    title: "Moey",
    description:
      "Product discovery platform with personalized feeds, ranking, and search.",
    result:
      "Hybrid search on pgvector embeddings, with duplicate detection built in.",
    tags: ["Django", "PostgreSQL", "pgvector", "Celery", "Terraform"],
    href: "https://moeyhub.com",
    linkLabel: "Website",
  },
  {
    title: "AgentDock",
    description:
      "VS Code extension that shows each AI coding agent's status, memory, and cost in one panel.",
    result: "100+ installs.",
    tags: ["TypeScript", "Node.js", "React", "VS Code API"],
  },
  {
    title: "CYOBot Portal",
    description:
      "Browser editor where students program real robots with visual blocks or Python.",
    result: "Available in English, Vietnamese, French, and Chinese.",
    tags: ["Next.js", "TypeScript", "Blockly", "i18n"],
    href: "https://portal-ruddy-seven.vercel.app/",
    linkLabel: "Website",
    image: "/assets/projects/cyobot-portal.webp",
  },
];

export const moreProjects = [
  {
    title: "Sales Signal Agent",
    description:
      "Turns product usage into sales tasks, with a person approving every AI action.",
    stack: "Python",
  },
  {
    title: "Caching Reverse Proxy",
    description: "Cut p99 latency from 103 ms to 16 ms in local load tests.",
    stack: "Go, Redis",
  },
  {
    title: "LSM-Tree Storage Engine",
    description:
      "Key-value store with a write-ahead log and crash-safe compaction.",
    stack: "C++",
  },
  {
    title: "Trade Event Processor",
    description: "Validates and stores trade events streamed from Kafka.",
    stack: "C#, .NET",
  },
  {
    title: "Distributed Text Analytics",
    description: "Clusters and searches large document collections.",
    stack: "Python, Spark",
    href: "https://github.com/Trungsherlock/distributed-text-analytics",
  },
  {
    title: "Datahotpot",
    description:
      "Data marketplace that placed top 5 at the FVM Space Warp hackathon.",
    stack: "Next.js, IPFS",
    href: "https://github.com/Trungsherlock/datahotpot",
  },
];

export const experience: Role[] = [
  {
    company: "ValueGlance",
    href: "https://valueglance.com",
    title: "Software Engineer Intern",
    dates: "Apr 2026 – Present",
    summary:
      "Shipped an AI research agent that cut stock research from 2 hours to 30 seconds for 100+ users.",
    details: [
      "Built an LLM stock screener used 500+ times a week, with 94% accuracy on 500 held-out queries.",
      "Cut AI service p95 latency from 6.2 s to 3.8 s with timeouts and fallback across five LLM providers.",
      "Designed usage billing on DynamoDB with zero duplicate charges in 500K+ requests.",
      "Raised backtest completion from 87% to 99.5%, across 2,000 jobs a month.",
    ],
  },
  {
    company: "LiteLLM",
    href: "https://github.com/BerriAI/litellm",
    title: "Open Source Contributor",
    dates: "Dec 2026",
    summary:
      "Cut median proxy overhead 98.6%, from 8.8 s to 126 ms, at 500 deployments.",
    details: [
      "Cut requests slower than 4 s from 66 of 66 to none in an 11-minute multi-worker test.",
      "Fixed a billing bug that logged $0 for hosted vLLM rerank requests.",
      "Added per-deployment cost discounts in Python and Rust.",
    ],
  },
  {
    company: "Human-Centered Robotics Lab, UMass Amherst",
    title: "Robotics Simulation Research Intern",
    dates: "Jun – Sep 2025",
    summary:
      "Trained two simulated Unitree Go1 robots to push an object together, using PPO.",
    details: [
      "Built the multi-agent reinforcement learning environment with PettingZoo and Pymunk.",
      "Wrote ROS perception and control for a Triton robot: person detection, hand gestures, following, and obstacle avoidance.",
    ],
  },
  {
    company: "CYOBot",
    href: "https://www.cyobot.com/",
    title: "Backend Engineer Intern",
    dates: "Jun – Sep 2024",
    summary:
      "Cut signup p95 latency from 1.2 s to 180 ms and deploy downtime from 10 minutes to zero.",
    details: [
      "Added features to a portal that turns Blockly blocks into Python run on robots.",
      "Modeled in-app currency as a PostgreSQL ledger handling 120K+ transactions a month.",
    ],
  },
  {
    company: "UMass Amherst",
    title: "Undergraduate Research Volunteer",
    dates: "Jun – Sep 2023",
    summary:
      "Wrote PyTorch GPU profiling tools to find memory bottlenecks in LoRA fine-tuning of BERT.",
    details: [
      "Studied memory and performance trade-offs of BERT on mobile devices and presented the findings to the group.",
    ],
  },
  {
    company: "FPT Software",
    title: "Software Engineer Intern",
    dates: "Jun – Sep 2022",
    summary:
      "Cut recruiters' assessment setup from 15 minutes to under 30 seconds with a role-based generator.",
    details: [
      "Moved interview scheduling to RabbitMQ background jobs, reducing latency 65%.",
      "Sped up deploys 12% across 20+ microservices with parallel GitLab CI builds.",
    ],
  },
];

export const education = [
  {
    title: "M.S. Computer Science",
    place: "University of Massachusetts Amherst",
    date: "Dec 2025",
  },
  {
    title: "B.S. Computer Science and Mathematics, cum laude",
    place: "University of Massachusetts Amherst",
    date: "Feb 2025",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    place: "Amazon Web Services",
    date: "Oct 2025",
  },
];

export const skills = [
  "Python",
  "TypeScript",
  "Go",
  "C++",
  "React",
  "FastAPI",
  "LangGraph",
  "PyTorch",
  "PostgreSQL",
  "Kafka",
  "AWS",
  "Docker",
];
