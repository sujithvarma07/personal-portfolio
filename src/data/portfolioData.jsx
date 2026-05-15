import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaCode,
  FaHtml5,
  FaCss3Alt,
  FaJava,
  FaDocker,
} from "react-icons/fa";
import {
  SiExpress,
  SiMongodb,
  SiJavascript,
  SiCplusplus,
  SiSpringboot,
  SiPostman,
  SiPython,
  SiTypescript,
  SiGit,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiKubernetes,
  SiPrometheus,
  SiGooglecloud,
  SiLangchain,
  SiOpenai,
  SiTensorflow,
} from "react-icons/si";

export const personalInfo = {
  name: "Sujith Kakarlapudi",
  title: "Backend-Focused Software Engineer",
  email: "sujithvarma07@gmail.com",
  phone: "+1 (408) 772-6842",
  location: "San Jose, CA",
  linkedin: "https://www.linkedin.com/in/sujithkakarlapudi/",
  github: "https://github.com/sujithkakarlapudi",
  resumeLink: "/SujithKakarlapudiResume.pdf",
  bio: "Backend-focused Software Engineer with 3+ years of experience building distributed, high-throughput systems using Java, Spring Boot, and Kafka. MSCS graduate (GPA 3.80) from San José State University with proven expertise in microservices architecture, database optimization, CI/CD automation, and applied AI/ML. Passionate about designing scalable systems that handle massive concurrency and real-world complexity.",
  shortBio: "I build scalable backend systems.",
};

export const education = [
  {
    institution: "San José State University",
    degree: "Master of Science in Computer Science",
    duration: "Aug 2023 – May 2025",
    score: "GPA: 3.80/4.00",
  },
  {
    institution: "Siddhartha University",
    degree: "Bachelor of Technology in Computer Science",
    duration: "June 2017- May 2021",
    score: "CGPA - 9.1/10",
  },
];

export const projects = [
  {
    title: "Event-Driven Microservices Platform",
    tech: [
      "Java",
      "Spring Boot",
      "Kafka",
      "Docker",
      "Kubernetes",
      "Prometheus",
      "Grafana",
    ],
    description: [
      "Built a 3-service distributed system (Order, Inventory, Notification) with Kafka message brokering.",
      "Containerized via Docker Compose, deployed on Kubernetes with full Prometheus/Grafana observability stack.",
      "Validated sub-300ms p95 latency under 500 concurrent users via JMeter load tests.",
    ],
    date: "2025",
    githubLink: "https://github.com/sujithvarma07/distributed-event-driven-ecommerce-platform.git",
    liveLink: "",
    category: "Backend & DevOps",
    icon: <FaCode size={24} className="text-accent-1" />,
    image: "/E-commerce-project-UI.png",
  },
  {
    title: "RAG Document Q&A API",
    tech: ["Python", "FastAPI", "LangChain", "OpenAI API", "ChromaDB", "React"],
    description: [
      "Developed a retrieval-augmented generation API ingesting PDFs, embedding text into ChromaDB.",
      "Reduced irrelevant context window usage by 60% using semantic chunking vs. naive fixed-size splitting.",
      "Deployed on Render with a React frontend for end-to-end LangChain and vector database demonstration.",
    ],
    date: "2025",
    githubLink: "https://github.com/sujithvarma07/research-agent-project.git",
    liveLink: "",
    category: "AI/ML & Full Stack",
    icon: <SiLangchain size={24} className="text-accent-1" />,
    image: "/Research-agent-project-UI.png",
  },
];

export const skills = {
  languages: [
    { name: "Java", icon: <FaJava /> },
    { name: "Python", icon: <SiPython /> },
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "TypeScript", icon: <SiTypescript /> },
    { name: "SQL", icon: <FaDatabase /> },
    { name: "Bash", icon: <FaCode /> },
    { name: "C/C++", icon: <SiCplusplus /> },
  ],
  frameworksAndLibraries: [
    { name: "Spring Boot", icon: <SiSpringboot /> },
    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "Express.js", icon: <SiExpress /> },
    { name: "React.js", icon: <FaReact /> },
    { name: "Next.js", icon: <FaReact /> },
    { name: "HTML5", icon: <FaHtml5 /> },
    { name: "CSS3", icon: <FaCss3Alt /> },
  ],
  toolsAndPlatforms: [
    { name: "PostgreSQL", icon: <SiPostgresql /> },
    { name: "MySQL", icon: <SiMysql /> },
    { name: "MongoDB", icon: <SiMongodb /> },
    { name: "Redis", icon: <SiRedis /> },
    { name: "Docker", icon: <FaDocker /> },
    { name: "Kubernetes", icon: <SiKubernetes /> },
    { name: "Apache Kafka", icon: <FaCode /> },
    { name: "Prometheus", icon: <SiPrometheus /> },
    { name: "Git", icon: <SiGit /> },
    { name: "Postman", icon: <SiPostman /> },
    { name: "Google Cloud", icon: <SiGooglecloud /> },
  ],
  coreCompetencies: [
    "Distributed Systems",
    "Microservices Architecture",
    "Database Optimization",
    "CI/CD Automation",
    "Performance Engineering",
    "System Design",
    "Agile Methodologies",
    "Problem Solving",
    "Team Leadership",
    "Technical Mentoring",
  ],
};

export const experience = [
  {
    role: "Software Engineer",
    organization: "Community Dreams Foundation",
    duration: "Sep 2025 – Present",
    points: [
      "Architected Spring Boot microservices for account, transaction, and reporting domains via REST and gRPC, sustaining 15K+ daily requests with 35% increase in backend throughput through optimized concurrency.",
      "Optimized PostgreSQL schemas with Hibernate ORM and composite indexes, reducing query response times to under 350ms and maintaining SLA compliance during 2× traffic spikes.",
      "Designed Kafka-based async pipelines for audit logging, notifications, and data sync — processing 80K+ events/day while offloading 30% of synchronous API load.",
      "Established Jenkins + Docker CI/CD pipelines with automated unit and performance tests, cutting rollback incidents by 25% and achieving consistent zero-downtime deployments.",
    ],
  },
  {
    role: "Software Engineer",
    organization: "Kaar Technologies",
    duration: "May 2021 – Jun 2023",
    points: [
      "Engineered RESTful APIs for inventory and order management, integrating OAuth 2.0 with RBAC to secure endpoints and reducing unauthorized access incidents by 50%.",
      "Refactored PostgreSQL query plans and indexing strategy for high-traffic endpoints, lowering server resource consumption by 20% during peak load.",
      "Re-architected concurrency model for batch migration of 90M+ records, increasing throughput by 20% while preserving data integrity under parallel execution.",
      "Implemented Prometheus metrics and Grafana dashboards across microservices, reducing mean time to resolution by 30% through real-time alerting.",
      "Built Employee Self-Service Portal (React + Spring Boot) automating HR workflows — 40% reduction in support tickets with 30% faster page load times via React Suspense lazy loading.",
    ],
  },
  {
    role: "Software Engineer Intern",
    organization: "Exposys Data Labs",
    duration: "Aug 2020 – Oct 2020",
    points: [
      "Built reusable React.js components and secure Spring Boot REST/GraphQL APIs, reducing integration errors by 25%.",
      "Optimized MongoDB schemas for 50K+ daily records with comprehensive JUnit and JMeter test coverage.",
      "Configured WebRTC signaling server with Node.js and Socket.IO for real-time peer-to-peer video conferencing with dynamic bitrate adjustment.",
    ],
  },
];

export const socialLinks = {
  linkedin: { url: personalInfo.linkedin, icon: <FaLinkedin size={24} /> },
  github: { url: personalInfo.github, icon: <FaGithub size={24} /> },
  email: {
    url: `mailto:${personalInfo.email}`,
    icon: <FaEnvelope size={24} />,
  },
};
