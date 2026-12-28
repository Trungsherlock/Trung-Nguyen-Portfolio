// All the text on the site lives here. Edit this file to update the portfolio.

export interface Project {
  title: string;
  description: string;
  result: string;
  tags: string[];
  href?: string;
  linkLabel?: "Website" | "GitHub" | "Marketplace";
  /** Still image, 16:9. Also shown while the video loads. */
  image?: string;
  /** Short silent clip that loops in the card, 16:9. */
  video?: string;
  /** Full-length video. Opens in a large player when the clip is clicked. */
  demo?: string;
  /** Looping illustration, used only when there is no video or image. */
  art?: "search" | "feed" | "agents" | "blocks";
}

export interface Role {
  company: string;
  href?: string;
  title: string;
  dates: string;
  /** What the role was about. Always visible. */
  summary: string;
  /** Results. Hidden until the visitor opens the job. */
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
    href: "https://github.com/Trungsherlock/mail-sherlock",
    linkLabel: "GitHub",
    image: "/assets/projects/mailsherlock-poster.webp",
    video: "/assets/projects/mailsherlock-loop.mp4",
    demo: "/assets/projects/mailsherlock-demo.mp4",
    art: "search",
  },
  {
    title: "Moey",
    description:
      "Product discovery platform with personalized feeds, ranking, and search.",
    result:
      "Makers get a dashboard of views, skips, saves, and prototype opens.",
    tags: ["Django", "PostgreSQL", "Redis", "Celery", "Terraform"],
    href: "https://github.com/Trungsherlock/moey",
    linkLabel: "GitHub",
    image: "/assets/projects/moey-poster.webp",
    video: "/assets/projects/moey-loop.mp4",
    demo: "/assets/projects/moey-demo.mp4",
    art: "feed",
  },
  {
    title: "AgentDock",
    description:
      "VS Code extension that shows each AI coding agent's status, memory, and cost in one panel.",
    result: "170+ installs.",
    tags: ["TypeScript", "Node.js", "React", "VS Code API"],
    href: "https://marketplace.visualstudio.com/items?itemName=trungsherlock2002.agentdock",
    linkLabel: "Marketplace",
    image: "/assets/projects/agentdock-poster.webp",
    video: "/assets/projects/agentdock-loop.mp4",
    demo: "/assets/projects/agentdock-demo.mp4",
    art: "agents",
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
    art: "blocks",
  },
];

export const moreProjects = [
  {
    title: "Sales Signal Agent",
    description:
      "Turns product usage into sales tasks and email drafts that a person reviews in Slack.",
    stack: "Python",
    href: "https://github.com/Trungsherlock/sales-signal-agent",
  },
  {
    title: "Caching Reverse Proxy",
    description: "Cut p99 latency from 103 ms to 16 ms in local load tests.",
    stack: "Go, Redis",
    href: "https://github.com/Trungsherlock/high-performance-api-gateway",
  },
  {
    title: "Trade Event Processor",
    description: "Validates and stores trade events streamed from Kafka.",
    stack: "C#, .NET",
    href: "https://github.com/Trungsherlock/trading-event-processor",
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
      "Building AI tools for stock research: a research agent, a stock screener, and the AWS pipelines that keep them fast and reliable.",
    details: [
      "Shipped an AI research agent that cut research time from 2 hours to 30 seconds for 100+ users.",
      "Built an LLM stock screener used 500+ times a week, with 94% accuracy on 500 held-out queries.",
      "Cut AI service p95 latency from 6.2 s to 3.8 s with timeouts and fallback across five LLM providers.",
      "Raised backtest completion from 87% to 99.5%, across 2,000 jobs a month.",
      "Designed usage billing on DynamoDB with zero duplicate charges in 500K+ requests.",
      "Automated daily updates for 7,000 tickers, saving 90 hours a month.",
    ],
  },
  {
    company: "LiteLLM",
    href: "https://github.com/BerriAI/litellm",
    title: "Open Source Contributor",
    dates: "Dec 2026",
    summary:
      "Making a popular open-source LLM gateway faster and its billing more accurate, in Python and Rust.",
    details: [
      "Cut median proxy overhead 98.6%, from 8.8 s to 126 ms, at 500 deployments.",
      "Cut requests slower than 4 s from 66 of 66 to none in an 11-minute multi-worker test.",
      "Fixed a deadlock that happened when scheduled prices took effect.",
      "Fixed a billing bug that logged $0 for hosted vLLM rerank requests.",
      "Added per-deployment cost discounts in Python and Rust.",
    ],
  },
  {
    company: "Human-Centered Robotics Lab, UMass Amherst",
    title: "Robotics Simulation Research Intern",
    dates: "Jun – Sep 2025",
    summary:
      "Taught simulated robots to work together with reinforcement learning, and wrote perception and control for a robot that follows people.",
    details: [
      "Built a multi-agent environment in PettingZoo and Pymunk where two Unitree Go1 robots push an object together.",
      "Trained the cooperative pushing policies with PPO, using OpenRL and RSL-RL.",
      "Wrote ROS perception and control for a Triton robot: person detection, hand gestures, following, and obstacle avoidance.",
    ],
  },
  {
    company: "CYOBot",
    href: "https://www.cyobot.com/",
    title: "Backend Engineer Intern",
    dates: "Jun – Sep 2024",
    summary:
      "Worked on the portal where students program robots, and on the backend behind it, from signups and in-app currency to deploys.",
    details: [
      "Added features to a portal that turns Blockly blocks into Python run on robots, in 4 languages.",
      "Cut signup p95 latency from 1.2 s to 180 ms by moving Shopify and email syncs to a transactional outbox.",
      "Modeled in-app currency as a PostgreSQL ledger handling 120K+ transactions a month.",
      "Wrote services for student code submissions, streaks, and grading.",
      "Introduced staging and blue/green deploys, cutting deploy downtime from 10 minutes to zero.",
    ],
  },
  {
    company: "UMass Amherst",
    title: "Undergraduate Research Volunteer",
    dates: "Jun – Sep 2023",
    summary:
      "Studied where BERT uses memory during fine-tuning, and what it takes to run it on mobile devices.",
    details: [
      "Wrote PyTorch GPU profiling tools to find memory bottlenecks in LoRA fine-tuning of BERT.",
      "Ran gradient experiments and studied memory and performance trade-offs for mobile devices.",
      "Presented the findings and proposed optimization strategies to the research group.",
    ],
  },
  {
    company: "FPT Software",
    title: "Software Engineer Intern",
    dates: "Jun – Sep 2022",
    summary:
      "Built hiring tools for recruiters, from assessments to interview scheduling, and sped up deploys.",
    details: [
      "Created a role-based assessment generator that cut setup time from 15 minutes to under 30 seconds.",
      "Moved interview scheduling to RabbitMQ background jobs, reducing latency 65%.",
      "Sped up deploys 12% across 20+ microservices with parallel GitLab CI builds and Docker layer caching.",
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
  { label: "Languages", items: ["Python", "TypeScript", "Go", "C++", "SQL"] },
  { label: "AI", items: ["LangGraph", "RAG", "LLM evaluation", "PyTorch"] },
  { label: "Backend", items: ["FastAPI", "Node.js", "PostgreSQL", "Redis", "Kafka"] },
  { label: "Cloud", items: ["AWS", "Docker", "Kubernetes", "Terraform"] },
  { label: "Frontend", items: ["React", "Next.js"] },
];
