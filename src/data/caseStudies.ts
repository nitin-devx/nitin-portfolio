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
      "Real-time communication requires efficient message transmission and mechanisms for protecting message contents.",

    solution:
      "Develop a WebSocket-based messaging application with rooms, message delivery states and ECDH key exchange.",

    architecture: [
      "Client A",
      "WebSocket Server",
      "Room Management",
      "Client B",
    ],

    features: [
      "Real-time communication",
      "Room-based messaging",
      "Typing indicators",
      "Message delivery states",
      "ECDH key exchange",
    ],

    challenges: [
      "Maintaining WebSocket connections.",
      "Managing multiple chat rooms.",
      "Coordinating cryptographic key exchange.",
      "Maintaining message delivery states.",
    ],

    testing: [
      "Verify room isolation.",
      "Verify message delivery.",
      "Verify key exchange behavior.",
    ],

    futureImprovements: [
      "Persistent message storage.",
      "Horizontal scaling.",
      "Connection reconnection strategies.",
      "Security audit.",
    ],
  },
};