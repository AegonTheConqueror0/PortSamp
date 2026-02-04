
import { Project, Skill, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-Commerce Reimagined",
    description: "A minimalist shopping experience focused on clarity and speed, built with React and Headless CMS.",
    image: "https://picsum.photos/seed/project1/800/600",
    tags: ["React", "Tailwind", "Next.js"]
  },
  {
    id: 2,
    title: "Analytics Dashboard",
    description: "Complex data simplified through intuitive visualizations and a clean interface design.",
    image: "https://picsum.photos/seed/project2/800/600",
    tags: ["D3.js", "TypeScript", "UI/UX"]
  },
  {
    id: 3,
    title: "Minimalist Blog",
    description: "A reading-focused platform that prioritizes typography and whitespace for distraction-free content.",
    image: "https://picsum.photos/seed/project3/800/600",
    tags: ["Node.js", "Markdown", "PostgreSQL"]
  },
  {
    id: 4,
    title: "Task Orchestrator",
    description: "Workflow management tool for creative teams, featuring real-time collaboration and dark mode support.",
    image: "https://picsum.photos/seed/project4/800/600",
    tags: ["Socket.io", "React", "State Management"]
  }
];

export const SKILLS: Skill[] = [
  { name: "React & Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Tailwind CSS", category: "Design" },
  { name: "Node.js", category: "Backend" },
  { name: "Figma", category: "Design Tool" },
  { name: "PostgreSQL", category: "Database" },
  { name: "GraphQL", category: "API" },
  { name: "Docker", category: "DevOps" }
];
