import type { CaseStudy } from "@/types/project";

export const caseStudies: Record<string, CaseStudy> = {
  "distributed-cache": {
    problem:
      "Applications repeatedly fetch frequently accessed data, increasing database load and response latency.",

    solution:
      "Build a universal caching service that supports multiple projects, isolated cache keys, eviction policies and project-level analytics.",

    architecture: [
      "Client Application",
      "HTTP API",
      "API Key Middleware",
      "Project Cache Service",
      "Cache Store",
      "Metrics Recorder",
      "PostgreSQL",
    ],

    features: [
      "Multi-project cache isolation",
      "API key authentication",
      "Cache eviction policies",
      "Cache size limits",
      "Hit and miss tracking",
      "Persistent metrics history",
    ],

    challenges: [
      "Preventing cache key collisions between projects.",
      "Maintaining correct eviction ordering.",
      "Managing database connection pools.",
      "Separating metrics recording from cache operations.",
    ],

    testing: [
      "Cache store unit tests using Vitest.",
      "HTTP integration tests using Supertest.",
      "Cache size limit validation.",
      "Eviction ordering and prefix deletion tests.",
    ],

    futureImprovements: [
      "TCP protocol support.",
      "Distributed cache replication.",
      "Consistent hashing.",
      "Client SDK development.",
    ],
  },


"review-forge": {
  problem:
    "Manual pull request reviews are time-consuming, inconsistent, and may overlook security vulnerabilities, performance bottlenecks, and code quality issues.",

  solution:
    "Build an AI-powered GitHub Action that automatically analyzes pull request changes, detects potential issues, and posts intelligent inline suggestions with severity levels and risk scores.",

  architecture: [
    "GitHub Actions",
    "Diff Parsing & Filtering",
    "Token-Aware Chunking",
    "AI Review Engine",
    "Finding Deduplication",
    "Risk Scoring Engine",
    "GitHub API Integration",
  ],

  features: [
    "Automated pull request code reviews",
    "AI-powered security vulnerability detection",
    "Performance and code quality analysis",
    "Architectural issue detection",
    "Intelligent inline code suggestions",
    "Severity classification and risk scoring",
    "Configurable review rules",
    "Automated PR review summaries",
    "Exponential backoff and retry mechanism",
  ],

  challenges: [
    "Handling large multi-file pull request diffs.",
    "Managing AI token limits through intelligent chunking.",
    "Mapping AI-generated findings to accurate code lines.",
    "Preventing duplicate review comments.",
    "Handling GitHub and AI API rate limits.",
    "Maintaining reliable and structured AI responses.",
  ],

  testing: [
    "Local testing against real GitHub pull requests.",
    "Diff parsing and filtering validation.",
    "AI-generated response validation.",
    "GitHub inline comment integration testing.",
    "Error handling and retry mechanism validation.",
  ],

  futureImprovements: [
    "Repository-wide contextual code analysis.",
    "Intelligent caching to reduce AI API costs.",
    "Custom review rules for different organizations.",
    "Developer analytics dashboard.",
    "Support for additional AI model providers.",
    "Historical code quality and security tracking.",
  ],
},

"hostel-management-system": {
  problem:
    "Manual hostel administration makes it difficult to manage room availability, student applications, room allocations and administrative records efficiently.",

  solution:
    "Build a centralized full-stack hostel management platform that automates student applications, room allocation and administrative workflows through role-based access and RESTful APIs.",

  architecture: [
    "React Client",
    "Express REST API",
    "JWT Authentication",
    "Controllers & Middleware",
    "Sequelize ORM",
    "PostgreSQL Database",
  ],

  features: [
    "Role-based access for administrators and students",
    "JWT-based authentication and authorization",
    "Hostel and room management",
    "Student application submission and approval",
    "Room allocation and availability tracking",
    "Responsive administrator and student dashboards",
    "RESTful API integration",
    "Centralized relational database management",
  ],

  challenges: [
    "Designing relational database models for students, hostels, rooms and applications.",
    "Maintaining consistent room availability during allocation.",
    "Implementing secure authentication and role-based authorization.",
    "Managing application approval and room allocation workflows.",
    "Handling input validation and API errors.",
    "Configuring database connectivity across development and production environments.",
  ],

  testing: [
    "Verify student and administrator authentication.",
    "Validate role-based access restrictions.",
    "Verify hostel and room management operations.",
    "Validate student application approval and rejection workflows.",
    "Verify room allocation and availability updates.",
    "Test API validation and error handling.",
    "Verify dashboard responsiveness across screen sizes.",
  ],

  futureImprovements: [
    "Automated room allocation based on student preferences.",
    "Online hostel fee payment integration.",
    "Real-time application status notifications.",
    "Digital maintenance and complaint management.",
    "Administrative analytics and reporting.",
    "Audit logging for sensitive administrative operations.",
    "Expanded automated unit and integration test coverage.",
  ],
},
};