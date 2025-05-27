import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const skills = [
  { name: "HTML & CSS", level: 85, category: "Frontend", icon: "🎨" },
  { name: "JavaScript", level: 80, category: "Frontend", icon: "⚡" },
  { name: "React", level: 80, category: "Frontend", icon: "⚛️" },
  { name: "Node.js", level: 80, category: "Backend", icon: "🚀" },
  { name: "Django REST API", level: 80, category: "Backend", icon: "🐍" },
  { name: "C/C++", level: 85, category: "Software Development", icon: "⚙️" },
  { name: "Docker", level: 70, category: "Tools", icon: "🐳" },
  { name: "Git & GitHub", level: 80, category: "Tools", icon: "📚" }
];

const categories = [
  { name: "all", label: "All Skills", color: "from-purple-500 to-pink-500" },
  { name: "Backend", label: "Backend", color: "from-green-500 to-emerald-500" },
  { name: "Frontend", label: "Frontend", color: "from-blue-500 to-cyan-500" },
  { name: "Software Development", label: "Software Dev", color: "from-orange-500 to-red-500" },
  { name: "Tools", label: "Tools", color: "from-indigo-500 to-purple-500" }
];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  const getSkillColor = (level) => {
    if (level >= 80) return "from-emerald-400 to-green-500";
    if (level >= 70) return "from-yellow-400 to-orange-500";
    return "from-blue-400 to-purple-500";
  };

  return (
    <section id="Skills" className="relative min-h-screen py-24 px-4 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div className={cn(
          "text-center mb-16 transition-all duration-1000 transform",
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        )}>
          <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent">
            My <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Crafting digital experiences with modern technologies and creative problem-solving
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-8 rounded-full"></div>
        </div>

        {/* Category Filter */}
        <div className={cn(
          "flex flex-wrap justify-center gap-3 mb-16 transition-all duration-1000 delay-300 transform",
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        )}>
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(category.name)}
              className={cn(
                "relative px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 group overflow-hidden",
                activeCategory === category.name
                  ? `bg-gradient-to-r ${category.color} text-white shadow-2xl`
                  : "bg-white/5 text-gray-300 hover:bg-white/10 border border-white/20"
              )}
            >
              <span className="relative z-10">{category.label}</span>
              {activeCategory !== category.name && (
                <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
              )}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSkills.map((skill, index) => (
            <div
              key={index}
              className={cn(
                "group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2",
                "shadow-xl hover:shadow-2xl hover:shadow-purple-500/25",
                isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
              )}
              style={{
                transitionDelay: `${index * 100 + 500}ms`
              }}
            >
              {/* Skill Icon */}
              <div className="flex items-center justify-between mb-6">
                <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
                <div className="text-right">
                  <span className={cn(
                    "text-2xl font-bold bg-gradient-to-r bg-clip-text text-transparent",
                    getSkillColor(skill.level)
                  )}>
                    {skill.level}%
                  </span>
                </div>
              </div>

              {/* Skill Name */}
              <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-200 transition-colors duration-300">
                {skill.name}
              </h3>

              {/* Category Badge */}
              <div className="mb-6">
                <span className="inline-block px-3 py-1 text-xs font-medium bg-white/10 text-gray-300 rounded-full border border-white/20">
                  {skill.category}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="relative">
                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                  <div
                    className={cn(
                      "h-full rounded-full bg-gradient-to-r transition-all duration-1000 ease-out relative overflow-hidden",
                      getSkillColor(skill.level)
                    )}
                    style={{
                      width: isVisible ? `${skill.level}%` : '0%',
                      transitionDelay: `${index * 100 + 800}ms`
                    }}
                  >
                    {/* Animated shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                  </div>
                </div>
                
                {/* Skill level indicator */}
                <div 
                  className="absolute -top-8 bg-black/80 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none"
                  style={{
                    left: `${skill.level}%`,
                    transform: 'translateX(-50%)'
                  }}
                >
                  {skill.level}%
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-t-2 border-transparent border-t-black/80"></div>
                </div>
              </div>

              {/* Hover gradient border */}
              <div className={cn(
                "absolute inset-0 rounded-2xl bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10",
                getSkillColor(skill.level)
              )}></div>
            </div>
          ))}
        </div>

        {/* Footer Stats */}
        <div className={cn(
          "mt-20 text-center transition-all duration-1000 delay-1000 transform",
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        )}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <div className="text-3xl font-bold text-white mb-2">{skills.length}+</div>
              <div className="text-gray-400">Technologies</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <div className="text-3xl font-bold text-white mb-2">{Math.round(skills.reduce((acc, skill) => acc + skill.level, 0) / skills.length)}%</div>
              <div className="text-gray-400">Average Proficiency</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <div className="text-3xl font-bold text-white mb-2">{new Set(skills.map(skill => skill.category)).size}</div>
              <div className="text-gray-400">Specializations</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};