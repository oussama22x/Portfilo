import { ArrowDown } from "lucide-react"

export const HeroSection = () => {
  return (
    <section
      id="here"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden"
    >
      {/* Simple but stunning background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950/50 to-slate-900"></div>
      
      {/* Floating orbs - minimal but beautiful */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-violet-500/30 to-purple-500/30 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-gradient-to-r from-cyan-400/40 to-blue-500/40 rounded-full blur-lg animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

      <div className="container max-w-4xl mx-auto text-center z-10 relative">
        <div className="space-y-8">
          {/* Clean, impactful text */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="block text-white/90 opacity-0 animate-fade-up">Hi, I'm</span>
              <span className="block text-transparent bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text opacity-0 animate-fade-up-delay-1 hover:from-cyan-400 hover:to-violet-400 transition-all duration-1000 cursor-default">
                Oussama El Boukhari
              </span>
            </h1>
          </div>
          
          {/* Clean subtitle */}
     <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto opacity-0 animate-fade-up-delay-2 leading-relaxed">
      A <span className="text-emerald-400 font-semibold">1337 School</span> graduate with experience in 
      <span className="text-orange-400 font-semibold"> C/C++</span> and
      <span className="text-purple-400 font-semibold"> Software Development / </span>
      <span className="text-cyan-400 font-semibold">Web Technologies</span>
      </p>

          
          {/* Stunning button */}
          <div className="pt-6 opacity-0 animate-fade-up-delay-3">
            <a href="#projects" className="group relative inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold text-white rounded-full overflow-hidden transition-all duration-500 hover:scale-105">
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-cyan-600 transition-all duration-500 group-hover:from-cyan-600 group-hover:to-violet-600"></div>
              
              {/* Subtle glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-violet-400/50 to-cyan-400/50 blur-xl opacity-0 group-hover:opacity-75 transition-all duration-500"></div>
              
              {/* Content */}
              <span className="relative z-10">View My Work</span>
              
              {/* Animated shine */}
              <div className="absolute inset-0 -inset-y-2 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </a>
          </div>
        </div>
      </div>
      
      {/* Clean scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 animate-fade-up-delay-4">
        <div className="flex flex-col items-center text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer">
          <span className="text-sm mb-2">Scroll</span>
          <ArrowDown className="h-5 w-5 animate-bounce" />
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-up {
          animation: fade-up 0.8s ease-out forwards;
        }
        
        .animate-fade-up-delay-1 {
          animation: fade-up 0.8s ease-out 0.3s forwards;
        }
        
        .animate-fade-up-delay-2 {
          animation: fade-up 0.8s ease-out 0.6s forwards;
        }
        
        .animate-fade-up-delay-3 {
          animation: fade-up 0.8s ease-out 0.9s forwards;
        }
        
        .animate-fade-up-delay-4 {
          animation: fade-up 0.8s ease-out 1.2s forwards;
        }
      `}</style>
    </section>
  );
};