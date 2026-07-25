// src/components/ProjectsSection_sz.jsx
import React, { useState, useEffect } from "react";
import {
  Code2,
  Target,
  Lightbulb,
  Wrench,
  TrendingUp,
  ExternalLink,
  ArrowRight,
  X,
} from "lucide-react";

const ProjectsSection_sz = () => {
  const [activeModal_sz, setActiveModal_sz] = useState(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (activeModal_sz) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [activeModal_sz]);

  const projectArchive_sz = [
    {
      identifier: "proj_sports",
      title: "Live Sports Dashboard",
      shortDesc:
        "Real-time WebSocket broadcast engine for live match scores and commentary.",
      techStack: ["Node.js", "Express.js", "PostgreSQL", "WebSockets", "Docker"],
      repoLink: "https://github.com/siddeshrizwani/sports-websockets",
      liveLink: "#",
      details: {
        problem:
          "Delivering live match state and commentary to concurrent clients requires a persistent, low-latency connection — polling-based REST is too slow and resource-heavy.",
        solution:
          "Engineered a native WebSocket server (ws library) handling handshake, message parsing, and heartbeat ping/pong to prevent ghost connections, alongside a REST API for state initialization.",
        decisions:
          "Built a hybrid architecture: a persistent TCP WebSocket pipe for real-time broadcast and an Express.js REST API with 4 endpoints. PostgreSQL via Drizzle ORM stores `matches` and `commentary` entities. Containerized with Docker.",
        impact:
          "Handles 3 core connection lifecycle events with zero ghost connections. Clean separation between stateful WebSocket layer and stateless REST layer makes the system trivially scalable.",
      },
    },
    {
      identifier: "proj_ledger",
      title: "Ledger — Bank Transaction System",
      shortDesc:
        "Concurrency-safe financial backend with atomic multi-step transaction processing.",
      techStack: ["Node.js", "Express.js", "MongoDB", "Mongoose"],
      repoLink: "https://github.com/siddeshrizwani/Ledger",
      liveLink: "#",
      details: {
        problem:
          "Financial systems face race conditions and partial failure risks — a debit without a corresponding credit leaves accounts in an inconsistent state.",
        solution:
          "Built a multi-layered transaction engine with 10 sequential validation steps (balance checks, active account status, idempotency keys) and MongoDB Sessions to group all financial operations atomically.",
        decisions:
          "Designed 4 MongoDB collections (Users, Accounts, Transactions, Ledgers) with ObjectId references for relational integrity. Used `startSession()` + transactions to guarantee 100% rollback on any partial failure.",
        impact:
          "Zero partial-failure scenarios in testing. Idempotency keys prevent duplicate transaction execution on retries, a production-grade requirement for payment systems.",
      },
    },
    {
      identifier: "proj_nodues",
      title: "No-Dues Management System",
      shortDesc:
        "Role-based clearance workflow platform built during internship at Ada Insys.",
      techStack: ["Node.js", "Express.js", "PostgreSQL", "OAuth 2.0"],
      repoLink: "https://github.com/siddeshrizwani/no-dues-app",
      liveLink: "#",
      details: {
        problem:
          "University clearance for 2,000+ graduating students involved massive manual coordination across departments, causing severe administrative delays.",
        solution:
          "Architected a centralized RBAC web application with automated multi-department approval workflows, OAuth 2.0 authentication, and a PDF generation module for clearance certificates.",
        decisions:
          "Chose PostgreSQL over MongoDB to enforce strict relational integrity for student clearance states. Implemented RBAC so each department only sees and acts on their own pending approvals.",
        impact:
          "Deployed and adopted by 2,000+ students. Reduced clearance processing time significantly and eliminated inter-department coordination overhead.",
      },
    },
    {
      identifier: "proj_chat",
      title: "Real-Time Chat Application",
      shortDesc:
        "Full-stack MERN chat app with Socket.IO and a personal AI chatbot.",
      techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.IO"],
      repoLink: "https://github.com/siddeshrizwani/real-time-chat-application",
      liveLink: "#",
      details: {
        problem:
          "Building a feature-complete real-time messaging platform that handles concurrent users, message persistence, and intelligent responses in one cohesive system.",
        solution:
          "Built a full MERN stack application with Socket.IO for real-time bi-directional messaging, JWT-based auth, and an integrated personal AI chatbot for automated responses.",
        decisions:
          "Socket.IO over raw WebSockets for its fallback support and room-based broadcasting. MongoDB for flexible message schema. React frontend with real-time state sync via socket events.",
        impact:
          "Supports real-time group and private messaging with message history persistence and an AI chatbot companion — covering the full feature set of modern social chat applications.",
      },
    },
    {
      identifier: "proj_amazonml",
      title: "Amazon ML Challenge 2025",
      shortDesc:
        "Price prediction transformer — AIR 17 out of 3,000+ teams nationally.",
      techStack: ["Python", "PyTorch", "Transformers", "Jupyter"],
      repoLink: "https://github.com/siddeshrizwani/AmazonML-Price-Prediction-Transformer",
      liveLink: "#",
      details: {
        problem:
          "Accurately predicting product entity values (dimensions, weights, voltages) from product images is a critical e-commerce automation challenge with a massive, noisy real-world dataset.",
        solution:
          "Designed and trained a multimodal Transformer-based pipeline that extracts structured numeric attributes from product images, achieving a score of 41.10 on the official leaderboard.",
        decisions:
          "Used a pre-trained vision transformer backbone for image feature extraction, combined with custom regression heads for each entity type. Applied ensemble techniques to reduce variance across predictions.",
        impact:
          "Ranked AIR 17 out of 3,000+ competing teams nationally in Amazon ML Challenge 2025. Repository has 29 stars on GitHub.",
      },
    },
    {
      identifier: "proj_ai_resume",
      title: "AI Resume Analyzer",
      shortDesc:
        "Matches candidates to job listings with ATS scoring and AI-generated feedback.",
      techStack: ["React.js", "React Router", "Puter.js", "JavaScript"],
      repoLink: "https://github.com/siddeshrizwani/AI-Resume-Analyzer",
      liveLink: "#",
      details: {
        problem:
          "Job seekers struggle to understand how well their resume aligns with specific job descriptions, and recruiters need automated screening at scale.",
        solution:
          "Built a React application with seamless auth, resume upload/storage via Puter.js, and an AI evaluation engine that matches candidates to job listings and generates custom ATS scores.",
        decisions:
          "Used Puter.js for serverless file storage and auth, keeping the architecture entirely frontend-driven. React Router for multi-view navigation. AI model evaluates resume content against job description semantics.",
        impact:
          "Provides per-listing ATS scores and tailored improvement feedback, giving candidates actionable signals to improve interview call rates.",
      },
    },
  ];

  return (
    <section id="projects" className="scroll-mt-32">
      <div className="flex items-center gap-3 mb-10">
        <div className="p-3 bg-blue-50 text-sz_brand rounded-xl">
          <Code2 className="w-6 h-6" />
        </div>
        <h2 className="text-3xl font-bold text-sz_dark tracking-tight">
          Featured Projects
        </h2>
      </div>

      {/* 1. The Minimal Grid (1 col mobile, 2 col tablet, 3 col desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projectArchive_sz.map((project) => (
          <div
            key={project.identifier}
            className="flex flex-col h-full bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-blue-100 transition-all duration-300 group cursor-pointer"
            onClick={() => setActiveModal_sz(project)}
          >
            {/* Top: Title & Tags */}
            <div>
              <h3 className="text-xl font-bold text-sz_dark mb-3 group-hover:text-sz_brand transition-colors line-clamp-1">
                {project.title}
              </h3>
              <p className="text-gray-500 text-sm mb-5 line-clamp-2 leading-relaxed">
                {project.shortDesc}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 text-[11px] font-bold text-sz_brand bg-sz_brand_light rounded-md border border-blue-100/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom: Links & CTA (Pushed to bottom using mt-auto) */}
            <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {project.repoLink && (
                  <a
                    href={project.repoLink}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 text-gray-400 hover:text-sz_dark transition-colors"
                    title="View Source Code"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.17A5.02 5.02 0 0 0 19 5.5a5.02 5.02 0 0 0-.2-3.1s-1.5-.25-5 2.1a15.3 15.3 0 0 0-9 0C1.5 2.15 0 2.4 0 2.4a5.02 5.02 0 0 0-.2 3.1 5.02 5.02 0 0 0 1.5 3.7c0 5.75 3.35 6.78 6.5 7.17A4.8 4.8 0 0 0 7 18v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                  </a>
                )}
                {project.liveLink !== "#" && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 text-gray-400 hover:text-sz_brand transition-colors"
                    title="View Live Demo"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
              <span className="text-sm font-bold text-sz_dark group-hover:text-sz_brand flex items-center gap-1 transition-colors">
                View Details{" "}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* 2. The Modal Popup */}
      {activeModal_sz && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-sz_dark/60 backdrop-blur-sm transition-opacity"
            onClick={() => setActiveModal_sz(null)}
          ></div>

          {/* Modal Content Box */}
          <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-[fadeUp_0.3s_ease-out]">
            {/* Modal Header (Sticky) */}
            <div className="flex items-center justify-between p-6 md:p-8 border-b border-gray-100 bg-white z-10">
              <div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-sz_dark mb-2">
                  {activeModal_sz.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {activeModal_sz.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-bold text-gray-600 bg-gray-100 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setActiveModal_sz(null)}
                className="p-2 bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-sz_dark rounded-full transition-colors absolute top-6 right-6"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="p-6 md:p-8 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-2xl">
                  <h4 className="font-bold text-sz_dark flex items-center gap-2 mb-3 text-sm uppercase tracking-wider">
                    <Target className="w-4 h-4 text-red-500" /> Problem
                  </h4>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                    {activeModal_sz.details.problem}
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl">
                  <h4 className="font-bold text-sz_dark flex items-center gap-2 mb-3 text-sm uppercase tracking-wider">
                    <Lightbulb className="w-4 h-4 text-yellow-500" /> Solution
                  </h4>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                    {activeModal_sz.details.solution}
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl">
                  <h4 className="font-bold text-sz_dark flex items-center gap-2 mb-3 text-sm uppercase tracking-wider">
                    <Wrench className="w-4 h-4 text-gray-500" /> Architecture
                  </h4>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                    {activeModal_sz.details.decisions}
                  </p>
                </div>

                <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100/50">
                  <h4 className="font-bold text-sz_dark flex items-center gap-2 mb-3 text-sm uppercase tracking-wider">
                    <TrendingUp className="w-4 h-4 text-green-600" /> Business
                    Impact
                  </h4>
                  <p className="text-gray-800 font-medium text-sm md:text-base leading-relaxed">
                    {activeModal_sz.details.impact}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer (Sticky) */}
            <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-4 justify-end">
              {activeModal_sz.repoLink && (
                <a
                  href={activeModal_sz.repoLink}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 bg-white border border-gray-200 text-sz_dark rounded-xl font-bold flex items-center gap-2 hover:bg-gray-50 transition-colors"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.17A5.02 5.02 0 0 0 19 5.5a5.02 5.02 0 0 0-.2-3.1s-1.5-.25-5 2.1a15.3 15.3 0 0 0-9 0C1.5 2.15 0 2.4 0 2.4a5.02 5.02 0 0 0-.2 3.1 5.02 5.02 0 0 0 1.5 3.7c0 5.75 3.35 6.78 6.5 7.17A4.8 4.8 0 0 0 7 18v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                  View Code
                </a>
              )}
              {activeModal_sz.liveLink !== "#" && (
                <a
                  href={activeModal_sz.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 bg-sz_brand text-white rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all"
                >
                  Live Demo <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectsSection_sz;
