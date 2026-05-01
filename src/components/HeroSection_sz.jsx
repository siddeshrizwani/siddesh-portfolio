// src/components/HeroSection_sz.jsx
import React from "react";
import { ArrowRight, Download, Send } from "lucide-react";

const HeroSection_sz = ({ configInfo_sz }) => {
  return (
    <section
      id="home"
      className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8 scroll-mt-32 pt-12 md:pt-20"
    >
      {/* Left Column: The 10-Second Pitch */}
      <div className="flex-1 space-y-6 text-center lg:text-left z-10">
        {/* 1. Immediate Identity (Roles) */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-3">
          <span className="px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold border border-blue-200">
            Software Engineer
          </span>
          <span className="px-4 py-1.5 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold border border-purple-200">
            AI Enthusiast
          </span>
        </div>

        {/* 2. Name & Clean Headline */}
        <div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-sz_dark tracking-tight leading-tight mb-4">
            Siddesh <span className="text-sz_brand">Rizwani</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-700 font-medium tracking-tight">
            Building scalable software with a touch of AI.
          </h2>
        </div>

        {/* 3. Short Intro */}
        <p className="text-lg text-gray-600 max-w-xl leading-relaxed mx-auto lg:mx-0">
          Passionate about building impactful products using modern web
          technologies (React, Node.js) and integrating intelligent backend
          solutions. Always learning, always creating.
        </p>

        {/* 4. The 3 CTAs */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
          <a
            href="#projects"
            className="btn-premium px-6 py-3 w-full sm:w-auto bg-sz_brand text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30"
          >
            View Projects <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="btn-premium px-6 py-3 w-full sm:w-auto bg-gray-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-all shadow-lg"
          >
            Contact Me <Send className="w-4 h-4" />
          </a>
          <a
            href={configInfo_sz.resumeFileName}
            download
            className="btn-premium px-6 py-3 w-full sm:w-auto border-2 border-gray-200 text-sz_dark rounded-xl font-bold flex items-center justify-center gap-2 hover:border-sz_brand hover:text-sz_brand transition-all bg-white"
          >
            <Download className="w-4 h-4" /> Resume
          </a>
        </div>

        {/* Social Links Sub-Navigation */}
        <div className="pt-6 flex justify-center lg:justify-start gap-5">
          <a
            href={configInfo_sz.github}
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-sz_brand transition-colors p-2 bg-white rounded-full shadow-sm border border-gray-100 hover:scale-110"
          >
            <svg
              width="22"
              height="22"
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
          <a
            href={configInfo_sz.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-sz_brand transition-colors p-2 bg-white rounded-full shadow-sm border border-gray-100 hover:scale-110"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href={configInfo_sz.leetcode}
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-sz_brand transition-colors p-2 bg-white rounded-full shadow-sm border border-gray-100 font-bold font-mono hover:scale-110 flex items-center justify-center w-[40px] h-[40px]"
          >
            {"</>"}
          </a>
        </div>
      </div>

      {/* Right Column: Visual Identity (Circle framing) */}
      <div className="flex-1 flex justify-center lg:justify-end relative">
        <div className="relative w-72 h-72 lg:w-96 lg:h-96 rounded-full border-[10px] border-white shadow-2xl overflow-hidden bg-gray-100 z-10">
          <img
            src={configInfo_sz.profilePicName}
            alt="Siddesh Rizwani"
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/500x500?text=Profile+Image";
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection_sz;
