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
      identifier: "proj_nodues",
      title: "No-Dues Management System",
      shortDesc:
        "Automated clearance workflow application reducing university processing bottlenecks.",
      techStack: ["Node.js", "PostgreSQL", "React.js"],
      repoLink: "https://github.com/yourusername/no-dues",
      liveLink: "#",
      details: {
        problem:
          "University clearance involved massive manual bottlenecks, causing severe administrative delays for over 2,000 graduating students.",
        solution:
          "Architected a centralized, role-based access control (RBAC) web application with automated multi-department approval workflows.",
        decisions:
          "Chose PostgreSQL over MongoDB to enforce strict relational integrity for student states, and implemented OAuth 2.0 for secure login.",
        impact:
          "Achieved a 30% reduction in processing time for university staff and successfully adopted by 2000+ students.",
      },
    },
    {
      identifier: "proj_timetable",
      title: "Timetable Automation Engine",
      shortDesc:
        "Algorithmic scheduling system designed to eliminate university class conflicts.",
      techStack: ["React.js", "Express.js", "PostgreSQL"],
      repoLink: "https://github.com/yourusername/timetable-engine",
      liveLink: "#",
      details: {
        problem:
          "Manual timetable generation across 15+ departments led to pervasive scheduling conflicts and inefficient resource allocation.",
        solution:
          "Engineered a modular backend with advanced algorithmic conflict-resolution logic, paired with an interactive drag-and-drop frontend.",
        decisions:
          "Designed an optimized schema for rapid conflict detection and utilized a decoupled Express/React architecture for maximum scalability.",
        impact:
          "Projected to reduce manual scheduling effort by 40% and virtually eliminate inter-departmental conflicts.",
      },
    },
    // Add a 3rd project here so the 3-column desktop grid looks full!
    {
      identifier: "proj_ai_agent",
      title: "Algorithmic Trading Agent",
      shortDesc:
        "LLM-powered financial analysis tool utilizing real-time market data.",
      techStack: ["Python", "LangChain", "LangGraph"],
      repoLink: "https://github.com/yourusername/trading-agent",
      liveLink: "#",
      details: {
        problem:
          "Analyzing high volumes of technical indicators across multiple Indian stocks manually was too slow to act on market trends.",
        solution:
          "Built an autonomous AI agent capable of pulling real-time ticker data, running technical analysis, and generating summarized trade signals.",
        decisions:
          "Implemented LangGraph to create cyclical agent workflows, allowing the model to self-correct its analysis before outputting the final report.",
        impact:
          "Reduced manual chart analysis time by 80% and successfully simulated a profitable paper-trading strategy.",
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
