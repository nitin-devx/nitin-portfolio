import type { Project } from "@/types/project";
export const projects: Project[] = [
  {
    id: "distributed-cache",
    title: "Universal Distributed Cache",
    category: "Backend Engineering",
    description:
      "A multi-project caching service with API-key isolation, eviction policies and metrics tracking.",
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
      "Hostel Management System built using React, Node.js, Express.js, PostgreSQL, and Sequelize ORM. Features include role-based authentication, hostel and room management, room allocation, student application approval, JWT security, responsive dashboards, and RESTful API integration for admins and students.",
    technologies: [
        "Express.js",
      "React",
      "TypeScript",
      "PostgreSQL",
    ],
    github: "https://github.com/nitin-devx/Hostel_management_system",
    liveUrl: "https://hostel-management-frontend-eta.vercel.app/",
  },
  {
    id: "review-forge",
    title: "AI-powered pull request reviewer",
    category: "AI / DevTools",
    description:
      "An AI-powered GitHub Action that automatically reviews pull requests like a senior engineer — posting intelligent inline comments directly on your PR diff.",
    technologies: [
      "Node.js",
      "Github Actions",
      "developer-tools",
      "google-gemini",
    ],
    github: "https://github.com/nitin-devx/ReviewForge",
  },
];