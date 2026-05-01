// src/components/SkillsSection_sz.jsx
import React from "react";
import { Cpu, LayoutTemplate, Server, Wrench } from "lucide-react";

const SkillsSection_sz = () => {
  const skillCategories_sz = [
    {
      title: "Frontend Engineering",
      icon: <LayoutTemplate className="w-5 h-5 text-blue-500" />,
      skills: ["React.js", "Tailwind CSS", "JavaScript (ES6+)", "HTML5/CSS3"],
    },
    {
      title: "Backend & Architecture",
      icon: <Server className="w-5 h-5 text-purple-500" />,
      skills: [
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "RESTful APIs",
        "OAuth 2.0",
      ],
    },
    {
      title: "Languages & Core Tools",
      icon: <Wrench className="w-5 h-5 text-orange-500" />,
      skills: ["Python", "C++", "Git & GitHub", "Figma", "jsPDF"],
    },
  ];

  return (
    <section id="skills" className="scroll-mt-32">
      <div className="flex items-center gap-3 mb-10">
        <div className="p-3 bg-blue-50 text-sz_brand rounded-xl shadow-sm">
          <Cpu className="w-6 h-6" />
        </div>
        <h2 className="text-3xl font-bold text-sz_dark tracking-tight">
          Technical Arsenal
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Render Skill Categories */}
        {skillCategories_sz.map((category, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gray-50 rounded-lg group-hover:scale-110 transition-transform duration-300">
                {category.icon}
              </div>
              <h3 className="font-bold text-lg text-sz_dark">
                {category.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {category.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-3.5 py-1.5 bg-gray-50 border border-gray-100 text-gray-700 text-sm font-semibold rounded-lg hover:bg-blue-50 hover:text-sz_brand hover:border-blue-200 transition-colors cursor-default shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection_sz;
