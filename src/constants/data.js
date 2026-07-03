import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaLinux,
  FaFigma,
  FaPython,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiRedux,
  SiMui,
  SiExpress,
  SiMongodb,
  SiVsco as SiVisualstudiocode,
  SiFirebase,
  SiJira,
  SiClickup,
} from "react-icons/si";
import { HiOutlineMail } from "react-icons/hi";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/yasirali333", icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com/in/yasiralisarki", icon: FaLinkedin },
  // { label: "Email", href: "yasirsarki512@gmail.com", icon: HiOutlineMail },
];

export const TYPED_ROLES = [
  "React Developer",
  "Frontend Engineer",
  "MERN Stack Developer",
  "Next.js Developer",
];

export const STATS = [
  { label: "Years Experience", value: 2, suffix: "+" },
  { label: "Companies", value: 4, suffix: "+" },
  { label: "Projects", value: 10, suffix: "+" },
  { label: "Passion", value: 100, suffix: "%" },
];

export const SKILLS = {
  Frontend: [
    { name: "React.js", icon: FaReact },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "TypeScript", icon: SiTypescript },
    { name: "JavaScript", icon: SiJavascript },
    { name: "Tailwind CSS", icon: SiTailwindcss },
    { name: "Redux", icon: SiRedux },
    { name: "Material UI", icon: SiMui },
  ],
  Backend: [
    { name: "Node.js", icon: FaNodeJs },
    { name: "Express.js", icon: SiExpress },
    { name: "MongoDB", icon: SiMongodb },
    // { name: "Python", icon: FaPython },
  ],
  Tools: [
    { name: "Git", icon: FaGitAlt },
    { name: "Linux", icon: FaLinux },
    { name: "VS Code", icon: SiVisualstudiocode },
    { name: "Figma", icon: FaFigma },
    { name: "Firebase", icon: SiFirebase },
    { name: "Jira", icon: SiJira },
    { name: "ClickUp", icon: SiClickup },
  ],
};

export const EXPERIENCE = [
  {
    company: "SRP Technologies",
    role: "React Developer",
    period: "Sep 2025 – Present",
    highlights: [
      "Built Sustivious, a carbon emission calculator, from scratch as sole frontend developer.",
      "Developed the Rare Homes Group real estate frontend.",
      "Owned React architecture decisions across multiple products.",
      "Integrated REST APIs with normalized data handling.",
      "Collaborated with the team using Git and ClickUp.",
    ],
  },
  {
    company: "Folio3 Software",
    role: "Software Engineer Intern",
    period: "June 2025 – Aug 2025",
    highlights: [
      "Worked on React Native mobile features.",
      "Integrated AI capabilities using the Groq API.",
      "Followed structured SDLC practices.",
      "Collaborated closely with a cross-functional team.",
    ],
  },
  {
    company: "ANET Cyber Solutions",
    role: "Web Developer",
    period: "Nov 2024 – June 2025",
    highlights: [
      "Built a Student Management Portal.",
      "Automated workflows with Python.",
      "Contributed to government education sector projects.",
    ],
  },
  {
    company: "Algoace",
    role: "Frontend Intern",
    period: "June 2023 – Aug 2023",
    highlights: [
      "Built an admin panel, a book store, and an expense tracker.",
      "Used Redux for state management.",
      "Styled interfaces with Tailwind CSS.",
    ],
  },
];

export const PROJECTS = [
  {
    title: "Sustivious",
    subtitle: "Sustivious is a carbon emission management platform I developed that helps organizations track Scope 1, 2, and 3 emissions, automate regulatory reporting, and gain actionable sustainability insights. I built the complete frontend using React, implemented all CRUD operations, file upload systems, and activity logging for full audit trails.",
    image: "https://placehold.co/640x420/0A0E0C/22E584?text=Sustivious",
    tags: ["React", "Tailwind", "API"],
    liveUrl: "https://carbonx.srptechs.com",
    githubUrl: "#",
  },
  {
    title: "Blast",
    subtitle: "Blast is a Web3 tournament platform that allows users to participate in decentralized gaming competitions.",
    image: "https://placehold.co/640x420/0A0E0C/22E584?text=Blast",
    tags: ["React", "Tailwind"],
    liveUrl: "https://www.blast.gg/",
    githubUrl: "#",
  },
  
  {
    title: "ChitChatAI",
    subtitle: "AI Chat Companion App",
    image: "https://placehold.co/640x420/0A0E0C/16C172?text=ChitChatAI",
    tags: ["React Native", "AI", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Zella Property Platform",
    subtitle: "Real Estate Admin Dashboard",
    image: "https://placehold.co/640x420/0A0E0C/7CFFB2?text=Zella",
    tags: ["Next.js", "TypeScript", "Admin Panel"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Task Tracker Lite",
    subtitle: "Full Stack Task Manager",
    image: "https://placehold.co/640x420/0A0E0C/22C55E?text=Task+Tracker",
    tags: ["MERN", "Authentication", "CRUD"],
    liveUrl: "#",
    githubUrl: "#",
  },
   
  
];

export const EDUCATION = {
  school: "DHA Suffa University",
  degree: "Bachelor of Science in Computer Science",
  period: "2021 – 2025",
};

export const ACHIEVEMENTS = [
  {
    title: "ACM Co Peer Mentor",
    description: "Mentored peers within the ACM student chapter.",
  },
  {
    title: "GDSC Management Team Lead",
    description: "Led the management team for Google Developer Student Clubs.",
  },
  {
    title: "Cisco IT Get Connected",
    description: "Completed Cisco's foundational IT certification program.",
  },
  {
    title: "Introduction to Generative AI",
    description: "Completed a certified course on generative AI fundamentals.",
  },
];
