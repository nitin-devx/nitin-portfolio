import type { Project } from "@/types/project";
export const projects: Project[] = [
  {
    id: "distributed-cache",
    title: "Universal Distributed Cache",
    category: "Backend Engineering",
    description:
      "A multi-tenant caching service with API-key isolation, configurable eviction policies and project-level metrics.",
    technologies: [
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Vitest",
    ],
  },
  {
    id: "hostel-management-system",
    title: "Hostel Management System",
    category: "Full Stack",
    description:
      "A full-stack hostel management platform that simplifies student applications, room allocation and administrative workflows through secure role-based access.",
    technologies: [
        "React",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "Sequelize",
  "JWT",
  "Tailwind CSS",
    ],
    github: "https://github.com/nitin-devx/Hostel_management_system",
    liveUrl: "https://hostel-management-frontend-eta.vercel.app/",
  },
  {
    id: "review-forge",
    title: "AI-powered pull request reviewer",
    category: "AI / DevTools",
    description:
      "An AI-powered GitHub Action that analyzes pull request changes and provides contextual, inline code review feedback.",
    technologies: [
      "Node.js",
      "Github Actions",
      "developer-tools",
      "google-gemini",
    ],
    github: "https://github.com/nitin-devx/ReviewForge",
  },
];