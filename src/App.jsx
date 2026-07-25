// src/App.jsx
import React from "react";
import NavigationBar_sz from "./components/NavigationBar_sz";
import HeroSection_sz from "./components/HeroSection_sz";
import AboutSection_sz from "./components/AboutSection_sz";
import ProjectsSection_sz from "./components/ProjectsSection_sz";

import SkillsSection_sz from "./components/SkillsSection_sz";
import CodingStatsSection_sz from "./components/CodingStatsSection_sz";
import RevealOnScroll_sz from "./components/RevealOnScroll_sz";
import ContactSection_sz from "./components/ContactSection_sz";
import { Briefcase, Mail, MapPin, Send } from "lucide-react";

const PortfolioApplication_sz = () => {
  // ==========================================
  // 🔴 CENTRAL CONFIGURATION
  // ==========================================
  const USER_CONFIG_sz = {
    email: "siddeshrizwani@gmail.com",
    github: "https://github.com/siddeshrizwani",
    linkedin: "https://linkedin.com/in/siddesh-rizwani",
    leetcode: "https://leetcode.com/u/siddeshrizwani/",
    resumeFileName: "/Siddesh_Rizwani_Resume.pdf",
    profilePicName: "/profile.png",
  };

  const navLinks_sz = [
    "Home",
    "About",
    "Skills",
    "Coding",
    "Experience",
    "Projects",
    "Contact",
  ];

  // Experience Data
  const careerTimeline_sz = [
    {
      role: "Software Development Intern",
      company: "Ada Insys India Pvt. Ltd.",
      duration: "May 2025 – Jul 2025",
      points: [
        "Architected backend for the No Dues Management System (NDMS) using Node.js, Express.js, and PostgreSQL; designed relational schema and RESTful APIs for clearance workflows covering 2,000+ students.",
        "Engineered OAuth 2.0 authentication and role-based access control (RBAC), and integrated a PDF generation module to streamline administrative certificate processing.",
        "Restructured and optimized PostgreSQL schema and backend logic for a Timetable Automation System (Express.js API layer), implementing conflict-resolution algorithms to reduce manual scheduling effort.",
      ],
    },
  ];

  return (
    <div className="min-h-screen relative">
      {/* 1. Navigation Module */}
      <NavigationBar_sz navigationItems_sz={navLinks_sz} />

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-24 space-y-32">
        {/* 2. Hero Module */}
        <RevealOnScroll_sz delay={0}>
          <HeroSection_sz configInfo_sz={USER_CONFIG_sz} />
        </RevealOnScroll_sz>

        {/* 3. About Module */}
        <RevealOnScroll_sz delay={100}>
          <AboutSection_sz />
        </RevealOnScroll_sz>

        {/* 3.5 Skills & Tech Stack Module */}
        <RevealOnScroll_sz delay={100}>
          <SkillsSection_sz />
        </RevealOnScroll_sz>

        {/* 4. Competitive Programming Stats */}
        <RevealOnScroll_sz delay={100}>
          <CodingStatsSection_sz />
        </RevealOnScroll_sz>

        {/* 5. Experience Section */}
        <RevealOnScroll_sz delay={100}>
          <section id="experience" className="scroll-mt-32">
            <h2 className="text-3xl font-bold text-sz_dark mb-8 flex items-center gap-3">
              <Briefcase className="text-sz_brand" /> Work Experience
            </h2>
            <div className="space-y-6 border-l-2 border-blue-100 pl-6 ml-3">
              {careerTimeline_sz.map((job, idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute w-4 h-4 bg-sz_brand rounded-full -left-[33px] top-1 border-4 border-white group-hover:scale-125 transition-transform duration-300"></div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-2">
                      <h3 className="text-xl font-bold text-sz_dark">
                        {job.role}
                      </h3>
                      <span className="text-sz_brand font-medium text-sm bg-sz_brand_light px-3 py-1 rounded-full mt-2 md:mt-0">
                        {job.duration}
                      </span>
                    </div>
                    <h4 className="font-semibold text-gray-700 mb-4">
                      {job.company}
                    </h4>
                    <ul className="space-y-2 text-gray-600 text-sm">
                      {job.points.map((point, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-sz_brand">•</span> {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </RevealOnScroll_sz>

        {/* 5. Projects Module */}
        <RevealOnScroll_sz delay={100}>
          <ProjectsSection_sz />
        </RevealOnScroll_sz>

        {/* 6. Contact Section */}
        <RevealOnScroll_sz delay={100}>
          {/* 6. Contact Section (Fully Functional) */}
          <RevealOnScroll_sz delay={100}>
            <ContactSection_sz configInfo_sz={USER_CONFIG_sz} />
          </RevealOnScroll_sz>
        </RevealOnScroll_sz>
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-500 text-sm font-medium border-t border-gray-100 bg-white">
        Built with React & Tailwind CSS. © 2026 Siddesh Rizwani.
      </footer>
    </div>
  );
};

export default PortfolioApplication_sz;
