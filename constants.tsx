import { Experience, Project, Skill, SkillCategory } from './types';
import { 
  Code2, 
  Database, 
  Server, 
  Cloud, 
  Terminal, 
  Globe, 
  Cpu, 
  Layout, 
  GitBranch,
  FunctionSquare // For Lambda
} from 'lucide-react';
import React from 'react';

// Profile Data
export const PROFILE = {
  name: "Manthan Sharma",
  role: "Software Developer",
  location: "Bangalore, Karnataka, India",
  phone: "+91 9829590098",
  email: "manthansharma154@gmail.com",
  linkedin: "www.linkedin.com/in/manthan-sharma-in",
  // INSTRUCTION: Rename your photo to 'profile.jpg' and put it in the 'public' folder of your project
  avatarUrl: "/profile.jpg", 
  about: "I engineer robust backend infrastructure that powers high-volume applications. With a rigorous mathematical foundation from IIT Goa and deep expertise in Go and Python, I specialize in architecting distributed systems, optimizing concurrency patterns, and deploying resilient cloud-native solutions."
};

// Experience Data
export const EXPERIENCES: Experience[] = [
  {
    company: "Nouveau Labs",
    role: "Software Developer",
    duration: "Nov 2024 - Present",
    location: "Bangalore, India",
    points: [
      "Integrated AWS Lambda for post-processing of recordings, automating workflows and enhancing system efficiency.",
      "Achieved a 50% reduction in post-processing time, improving overall processing speed.",
      "Introduced device-specific presence state management to refine user activity tracking and real-time status updates.",
      "Designed and implemented a scalable Redis Stream–based event processing pipeline with a worker-pool pattern, enabling efficient and reliable handling of high-volume events.",
      "Developed a robust worker pool system using Go concurrency patterns for campaign call management, featuring hierarchical goroutine control.",
      "Implemented advanced goroutine lifecycle management with parent-child control patterns, enabling fine-grained orchestration of concurrent call processing workflows."
    ]
  },
  {
    company: "Truminds Software Systems",
    role: "Software Development Engineer",
    duration: "Sep 2023 - Oct 2024",
    location: "Gurugram, India",
    points: [
      "Developed a crime area word cloud visualization tool using Python, enabling police officials to analyze crime frequency by area with interactive filters.",
      "Incorporated a ping feature in the router through Python and Busybox, achieving remarkable latency reduction from 100 ms to 0.1 ms.",
      "Integrated the Tcpdump service with the CloudShark API using the Producer-Consumer pattern, boosting network analysis efficiency by 50%."
    ]
  }
];

// Projects Data
export const PROJECTS: Project[] = [
  {
    title: "Ovochub Plan International",
    tech: ["Node.js", "Express.js", "MySQL", "Firebase"],
    description: [
      "Constructed a CMS dashboard optimizing website management processes, leading to a 30% boost in operational efficiency.",
      "Implemented content editing with an approval workflow, reducing turnaround time by 30%.",
      "Designed and deployed a client-server architecture handling 1000+ requests daily."
    ],
    link: "https://ovochub.org/"
  },
  {
    title: "Suraksha Chakra",
    tech: ["React JS", "Node.js", "Express.js", "MySQL"],
    description: [
      "Developed a React JS-based landing page and full website for the Martha Farrell Foundation, driving social impact.",
      "Created a robust backend using Node JS and Express JS connecting client-side and server-side.",
      "Built a CMS Dashboard using MySQL to enable efficient content management for administrators."
    ],
    link: "https://surakshachakra.myambar.org/"
  },
  {
    title: "Third I App",
    tech: ["React JS", "Responsive Design", "Animations"],
    description: [
      "Developed an interactive Portfolio website for Adivid Technologies showcasing impressive works.",
      "Ensured responsive design, smooth animations, and optimal performance.",
      "Elevated the company's online presence, effectively attracting new clients."
    ],
    link: "https://thirdi.app/"
  }
];

// Skills Data
export const SKILLS: Skill[] = [
  { name: "Go (Golang)", category: SkillCategory.LANGUAGES, level: 95, featured: true, icon: <div className="text-cyan-600 dark:text-cyan-400 font-bold text-lg">GO</div> },
  { name: "Python", category: SkillCategory.LANGUAGES, level: 90, featured: true, icon: <div className="text-yellow-500 dark:text-yellow-400 font-bold text-lg">PY</div> },
  { name: "C++", category: SkillCategory.LANGUAGES, level: 80, icon: <Code2 size={20} /> },
  { name: "JavaScript", category: SkillCategory.LANGUAGES, level: 85, icon: <Globe size={20} /> },
  { name: "SQL", category: SkillCategory.LANGUAGES, level: 85, icon: <Database size={20} /> },
  
  { name: "Gin", category: SkillCategory.FRAMEWORKS, level: 90, icon: <Server size={20} /> },
  { name: "SqlBoiler", category: SkillCategory.FRAMEWORKS, level: 80, icon: <Database size={20} /> },
  { name: "React JS", category: SkillCategory.FRAMEWORKS, level: 75, icon: <Layout size={20} /> },
  { name: "Node/Express", category: SkillCategory.FRAMEWORKS, level: 85, icon: <Server size={20} /> },
  { name: "Flask", category: SkillCategory.FRAMEWORKS, level: 80, icon: <Code2 size={20} /> },

  { name: "Concurrency Patterns", category: SkillCategory.BACKEND, level: 95, featured: true, icon: <Cpu size={20} /> },
  { name: "Redis", category: SkillCategory.BACKEND, level: 85, icon: <Database size={20} /> },
  { name: "MySQL", category: SkillCategory.BACKEND, level: 90, featured: true, icon: <Database size={20} /> },
  { name: "MongoDB", category: SkillCategory.BACKEND, level: 80, icon: <Database size={20} /> },
  { name: "Worker Pools", category: SkillCategory.BACKEND, level: 90, icon: <Cpu size={20} /> },

  { name: "AWS Lambda", category: SkillCategory.DEVOPS, level: 85, featured: true, icon: <FunctionSquare size={20} /> },
  { name: "AWS / GCP", category: SkillCategory.DEVOPS, level: 75, icon: <Cloud size={20} /> },
  { name: "Docker / Kubernetes", category: SkillCategory.DEVOPS, level: 80, icon: <Cloud size={20} /> },
  { name: "Git / GitHub", category: SkillCategory.DEVOPS, level: 90, icon: <GitBranch size={20} /> },
  { name: "Linux", category: SkillCategory.DEVOPS, level: 85, icon: <Terminal size={20} /> },
];

export const EDUCATION = {
  institute: "Indian Institute of Technology, Goa",
  degree: "Bachelor of Technology, Mathematics and Computer Science",
  duration: "Aug 2019 - May 2023",
  cgpa: "8.2",
  courses: "Machine Learning, Data Structures and Algorithms, Probability and Statistics, Algorithm Design"
};