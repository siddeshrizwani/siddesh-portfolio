// src/components/CodingStatsSection_sz.jsx
import React from "react";
import { Code2, Flame, Trophy, Target, ExternalLink } from "lucide-react";

const CodingStatsSection_sz = () => {
  // Overall stats
  const overallStats_sz = [
    { label: "Problems Solved", value: "691", icon: <Target className="w-5 h-5" />, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Active Days", value: "233", icon: <Flame className="w-5 h-5" />, color: "text-orange-500", bg: "bg-orange-50" },
    { label: "Max Streak", value: "43", icon: <Flame className="w-5 h-5" />, color: "text-red-500", bg: "bg-red-50" },
    { label: "Contests Entered", value: "35", icon: <Trophy className="w-5 h-5" />, color: "text-yellow-600", bg: "bg-yellow-50" },
  ];

  // Platform ratings
  const platformRatings_sz = [
    {
      name: "LeetCode",
      handle: "siddeshrizwani",
      rating: "1540",
      maxRating: "Max: 1582",
      rank: null,
      color: "text-orange-500",
      border: "border-orange-100",
      bg: "bg-orange-50",
      link: "https://leetcode.com/u/siddeshrizwani/",
      icon: "LC",
      iconBg: "bg-orange-500",
    },
    {
      name: "CodeChef",
      handle: "sidd0305",
      rating: "1599",
      maxRating: "Max: 1599",
      rank: null,
      color: "text-amber-600",
      border: "border-amber-100",
      bg: "bg-amber-50",
      link: "https://www.codechef.com/users/sidd0305",
      icon: "CC",
      iconBg: "bg-amber-500",
    },
    {
      name: "Codeforces",
      handle: "sidd0305",
      rating: "1246",
      maxRating: "Max: 1246",
      rank: "Pupil",
      color: "text-green-600",
      border: "border-green-100",
      bg: "bg-green-50",
      link: "https://codeforces.com/profile/sidd0305",
      icon: "CF",
      iconBg: "bg-green-600",
    },
  ];

  // DSA difficulty breakdown (from LeetCode + GFG combined)
  const difficulty_sz = [
    { label: "Easy", count: 159, color: "bg-green-400", text: "text-green-700", bg: "bg-green-50" },
    { label: "Medium", count: 338, color: "bg-yellow-400", text: "text-yellow-700", bg: "bg-yellow-50" },
    { label: "Hard", count: 56, color: "bg-red-400", text: "text-red-700", bg: "bg-red-50" },
  ];
  const totalDSA_sz = 553;

  // Top DSA topics
  const topics_sz = [
    { name: "Arrays", count: 276 },
    { name: "Strings", count: 112 },
    { name: "Hash Map / Set", count: 103 },
    { name: "Dynamic Programming", count: 84 },
    { name: "Math", count: 61 },
    { name: "Sorting", count: 61 },
    { name: "Greedy", count: 57 },
    { name: "Trees", count: 51 },
  ];
  const maxTopicCount_sz = topics_sz[0].count;

  return (
    <section id="coding" className="scroll-mt-32">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-10">
        <div className="p-3 bg-blue-50 text-sz_brand rounded-xl shadow-sm">
          <Code2 className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-sz_dark tracking-tight">
            Competitive Programming
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">
            Aggregated stats from LeetCode, CodeChef, Codeforces & GFG
          </p>
        </div>
      </div>

      {/* Row 1: Overall Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {overallStats_sz.map((stat, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className={`w-fit p-2 rounded-lg ${stat.bg} ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-3xl font-extrabold text-sz_dark">{stat.value}</p>
              <p className="text-sm text-gray-500 font-medium mt-0.5">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Platform Ratings */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-sz_dark text-base mb-5 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-yellow-500" /> Contest Ratings
          </h3>
          <div className="space-y-4">
            {platformRatings_sz.map((p, i) => (
              <a
                key={i}
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className={`flex items-center justify-between p-4 rounded-xl border ${p.border} ${p.bg} hover:shadow-sm transition-all group`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 ${p.iconBg} text-white rounded-lg flex items-center justify-center text-xs font-extrabold`}>
                    {p.icon}
                  </div>
                  <div>
                    <p className="font-bold text-sz_dark text-sm">{p.name}</p>
                    <p className="text-xs text-gray-500">@{p.handle}</p>
                  </div>
                </div>
                <div className="text-right flex items-center gap-2">
                  <div>
                    <p className={`text-xl font-extrabold ${p.color}`}>{p.rating}</p>
                    <p className="text-xs text-gray-400">{p.rank ? p.rank + " · " : ""}{p.maxRating}</p>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover:text-sz_brand transition-colors" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* DSA Difficulty Breakdown */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-sz_dark text-base mb-5 flex items-center gap-2">
            <Target className="w-4 h-4 text-blue-500" /> DSA Problems — {totalDSA_sz} Solved
          </h3>

          {/* Stacked progress bar */}
          <div className="flex rounded-full overflow-hidden h-3 mb-5 gap-0.5">
            {difficulty_sz.map((d, i) => (
              <div
                key={i}
                className={`${d.color} transition-all`}
                style={{ width: `${(d.count / totalDSA_sz) * 100}%` }}
                title={`${d.label}: ${d.count}`}
              />
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            {difficulty_sz.map((d, i) => (
              <div key={i} className={`${d.bg} rounded-xl p-3 text-center`}>
                <p className={`text-2xl font-extrabold ${d.text}`}>{d.count}</p>
                <p className="text-xs text-gray-500 font-semibold mt-0.5">{d.label}</p>
              </div>
            ))}
          </div>

          {/* Topic bars */}
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Top Topics</h4>
          <div className="space-y-2">
            {topics_sz.map((t, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs text-gray-500 w-36 shrink-0 truncate">{t.name}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-1.5 bg-sz_brand rounded-full"
                    style={{ width: `${(t.count / maxTopicCount_sz) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-gray-600 w-7 text-right">{t.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Codolio profile link */}
      <div className="flex justify-center">
        <a
          href="https://codolio.com/profile/siddesh0305"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-sz_dark rounded-xl text-sm font-bold hover:border-sz_brand hover:text-sz_brand transition-all shadow-sm"
        >
          View Full Stats on Codolio <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
};

export default CodingStatsSection_sz;
