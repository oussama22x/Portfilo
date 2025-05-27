import { Briefcase, Code, User, Star, Sparkles, Zap } from "lucide-react";
import { useState, useEffect } from "react";

export const AboutSection = () => {
  const [activeCard, setActiveCard] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate floating particles
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
    }));
    setParticles(newParticles);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const cards = [
    {
      icon: Code,
      title: "Software Development",
      description: "Creating responsive, efficient, and scalable applications using modern tools and technologies",
      gradient: "from-purple-500 via-pink-500 to-red-500",
      glow: "shadow-purple-500/25",
    },
    {
      icon: User,
      title: "Teamwork & Collaboration",
      description: "Experienced in agile environments, pair programming, and clear communication with cross-functional teams.",
      gradient: "from-blue-500 via-cyan-500 to-teal-500",
      glow: "shadow-blue-500/25",
    },
    {
      icon: Briefcase,
      title: "Software Craftsmanship",
      description: "Writing clean, maintainable code and applying best practices to build reliable, scalable applications.",
      gradient: "from-orange-500 via-yellow-500 to-green-500",
      glow: "shadow-orange-500/25",
    },
  ];

  return (
    <section 
      id="about" 
      className="py-24 px-4 relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Floating Particles */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animation: `float ${particle.duration}s ease-in-out infinite ${particle.delay}s alternate`,
            }}
          />
        ))}
        
        {/* Dynamic Gradient Orb */}
        <div
          className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl transition-all duration-1000 ease-out"
          style={{
            background: `radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, rgba(219, 39, 119, 0.2) 50%, transparent 70%)`,
            left: `${mousePosition.x}%`,
            top: `${mousePosition.y}%`,
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Animated Title */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="h-6 w-6 text-yellow-400 animate-pulse" />
            <span className="text-sm font-medium text-yellow-400 tracking-wider uppercase">
              Get to know me
            </span>
            <Sparkles className="h-6 w-6 text-yellow-400 animate-pulse" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
            About <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Me</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Enhanced About Text */}
          <div className="space-y-8">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg blur-sm" />
              <div className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                    <Star className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Passionate Web Developer</h3>
                </div>
                
                <div className="space-y-4 text-slate-300">
                  <p className="leading-relaxed">
                    I'm a software developer with a deep interest in both system-level programming and 
                    <span className="text-purple-400 font-semibold"> full-stack web development</span>. 
                    My journey started at 1337 School, where I gained hands-on experience building scalable and efficient solutions from scratch.
                  </p>
                  <p className="leading-relaxed">
                    I love solving real-world problems through code and continuously expanding my knowledge across different 
                    <span className="text-pink-400 font-semibold"> technologies and tools</span>.
                  </p>
                </div>

                {/* Stats */}
              </div>
            </div>

            {/* Enhanced Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25 hover:scale-105 text-center">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Zap className="h-4 w-4" />
                  Get In Touch
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-pink-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
              
              <a
                href="Projects/CV.pdf"
                download
                className="group px-8 py-4 rounded-full border-2 border-purple-500/50 text-purple-300 hover:text-white hover:bg-purple-500/10 transition-all duration-300 font-semibold backdrop-blur-sm text-center"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Right: Interactive Feature Cards */}
          <div className="space-y-6">
            {cards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={index}
                  className={`group relative cursor-pointer transition-all duration-500 hover:scale-105 ${
                    activeCard === index ? 'scale-105' : ''
                  }`}
                  onMouseEnter={() => setActiveCard(index)}
                  onMouseLeave={() => setActiveCard(null)}
                >
                  {/* Card Glow Effect */}
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${card.gradient} rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-500`} />
                  
                  {/* Card Content */}
                  <div className="relative bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 group-hover:bg-slate-800/90 transition-all duration-500">
                    <div className="flex items-start gap-4">
                      {/* Animated Icon */}
                      <div className={`relative p-4 rounded-full bg-gradient-to-r ${card.gradient} group-hover:rotate-12 transition-all duration-500`}>
                        <Icon className="h-6 w-6 text-white" />
                        {activeCard === index && (
                          <div className="absolute inset-0 rounded-full animate-ping bg-white/20" />
                        )}
                      </div>
                      
                      {/* Card Text */}
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-white mb-2 group-hover:text-purple-200 transition-colors duration-300">
                          {card.title}
                        </h4>
                        <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
                          {card.description}
                        </p>
                      </div>
                    </div>
                    
                    {/* Progress Bar Animation */}
                    <div className="mt-4 h-0.5 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${card.gradient} transform transition-all duration-1000 ${
                          activeCard === index ? 'translate-x-0' : '-translate-x-full'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </section>
  );
};