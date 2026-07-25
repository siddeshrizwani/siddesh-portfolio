// src/components/AboutSection_sz.jsx
import React from "react";
import { User, Code, Database, BrainCircuit } from "lucide-react";

const AboutSection_sz = () => {
  return (
    <section id="about" className="scroll-mt-32">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-blue-50 text-sz_brand rounded-xl">
          <User className="w-6 h-6" />
        </div>
        <h2 className="text-3xl font-bold text-sz_dark">About Me</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: The Narrative (Who & Why) */}
        <div className="lg:col-span-7 space-y-6 text-lg text-gray-600 leading-relaxed">
          <p>
            Hey, I'm <strong className="text-sz_dark">Siddesh</strong> — a
            backend-focused full-stack engineer and ECE undergraduate at{" "}
            <strong className="text-sz_dark">IIIT Allahabad (Class of 2027)</strong>.
            I specialize in designing REST APIs, relational schemas,
            authentication systems, and real-time backends that actually hold up
            under load.
          </p>
          <p>
            I recently interned at{" "}
            <strong className="text-sz_dark">Ada Insys India</strong> where I
            architected the backend for a No Dues Management System used by 2,000+
            students — building OAuth 2.0 auth, RBAC workflows, and PostgreSQL
            schemas from scratch. I also restructured their Timetable Automation
            System with conflict-resolution algorithms.
          </p>
          <p>
            Beyond backend work, I compete in ML challenges — ranked{" "}
            <strong className="text-sz_dark">AIR 17 at Amazon ML Challenge 2025</strong>{" "}
            out of 3,000+ teams, placed Top 5 at Eudia x IIITA HackerFest, and
            selected in the top 1% of 86,000+ teams at Smart India Hackathon 2024.
            I've also solved 400+ problems on LeetCode, Codeforces, and CodeChef.
          </p>
        </div>

        {/* Right Column: Core Focus Areas (What I Do) */}
        <div className="lg:col-span-5 grid grid-cols-1 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex gap-4 hover:border-sz_brand/30 transition-colors">
            <div className="mt-1 bg-blue-50 p-2 text-sz_brand rounded-lg h-fit">
              <Code className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sz_dark mb-1">
                Backend Engineering
              </h3>
              <p className="text-sm text-gray-500">
                REST APIs, WebSockets, JWT & OAuth 2.0 auth, and
                real-time systems using Node.js and Express.js.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex gap-4 hover:border-sz_brand/30 transition-colors">
            <div className="mt-1 bg-blue-50 p-2 text-sz_brand rounded-lg h-fit">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sz_dark mb-1">
                Database Architecture
              </h3>
              <p className="text-sm text-gray-500">
                PostgreSQL schema design, query optimization, indexing, and
                transactional integrity with MongoDB.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex gap-4 hover:border-sz_brand/30 transition-colors">
            <div className="mt-1 bg-blue-50 p-2 text-sz_brand rounded-lg h-fit">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sz_dark mb-1">ML & Competitions</h3>
              <p className="text-sm text-gray-500">
                Transformer-based models, ensemble ML (LightGBM, XGBoost),
                and top placements at Amazon ML Challenge & hackathons.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection_sz;
