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
            Hello! I'm <strong className="text-sz_dark">Siddesh</strong>, an
            Electronics and Communication Engineering undergraduate at IIIT
            Allahabad. While my academic roots give me a deep understanding of
            hardware and signal processing, my true passion lies in building
            scalable, intelligent software systems.
          </p>
          <p>
            I specialize in bridging the gap between complex backend
            architectures and seamless user experiences. Whether I'm designing a
            normalized PostgreSQL database for 2000+ university students or
            training Vision Transformers on a cluster of GPUs, I focus on
            writing clean, maintainable, and highly optimized code.
          </p>
          <p>
            Beyond standard web development, I am deeply interested in the
            intersection of AI and finance—specifically building algorithmic
            trading agents using tools like LangChain and LangGraph. When I'm
            not building applications, you can usually find me grinding
            algorithmic puzzles on LeetCode or competing in AI hackathons.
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
                Frontend Engineering
              </h3>
              <p className="text-sm text-gray-500">
                Building responsive, state-driven interfaces using React and
                modern CSS frameworks.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex gap-4 hover:border-sz_brand/30 transition-colors">
            <div className="mt-1 bg-blue-50 p-2 text-sz_brand rounded-lg h-fit">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sz_dark mb-1">
                Backend Architecture
              </h3>
              <p className="text-sm text-gray-500">
                Designing secure REST APIs, implementing OAuth/JWT, and
                optimizing relational databases.
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex gap-4 hover:border-sz_brand/30 transition-colors">
            <div className="mt-1 bg-blue-50 p-2 text-sz_brand rounded-lg h-fit">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sz_dark mb-1">Machine Learning</h3>
              <p className="text-sm text-gray-500">
                Deploying deep learning pipelines and integrating LLM agents
                into production environments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection_sz;
