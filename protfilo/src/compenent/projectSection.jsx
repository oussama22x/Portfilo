import { ArrowRight, ExternalLink, Github, Star, Calendar, Code } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const projects = [
    
  {
    id: 1,
    title: "Ft_Transcendence",
    description: "A full-stack web application for multiplayer Pong with user authentication, matchmaking, and game history.",
    image: "Projects/okaay.jpg",
    tags: ["Django REST API", "Javascript", "WebSockets", "PostgreSQL", "Docker"],
    demourl: "https://unique-smakager-9627e1.netlify.app/",
    githuburl: "https://github.com/oussama22x/ft_transcendence",
    category: "Full-Stack",
    featured: true,
    status: "Live"
  },
  {
    id: 2,
    title: "Minishell",
    description: "A simplified Unix shell that supports basic commands, piping, redirections, and environment variables.",
    image: "Projects/nice.png",
    tags: ["C", "Shell", "Unix", "Signals"],
    demourl: "Projects/minishell.pdf",
    githuburl: "https://github.com/oussama22x/minishell",
    category: "Systems",
    featured: false,
    status: "Completed"
  },
  {
    id: 3,
    title: "IRC Protocol (ft_irc)",
    description: "A multi-client IRC server implementation using the RFC 1459 standard. Includes channel management allows Client to communicate.",
    image: "Projects/IRC2.webp",
    tags: ["C++", "Networking", "Sockets"],
    demourl: "Projects/irc.pdf",
    githuburl: "https://github.com/oussama22x/IRC-",
    category: "Systems",
    featured: true,
    status: "Completed"
  },
  {
    id: 4,
    title: "Inception",
    description: "Project that sets up a secure WordPress server using Docker containers and Nginx reverse proxy and MariaDB as Database.",
    image: "Projects/DOCKER.png",
    tags: ["Docker", "Nginx", "WordPress", "Security"],
    demourl: "Projects/inception.pdf",
    githuburl: "https://github.com/oussama22x/inception",
    category: "DevOps",
    featured: false,
    status: "Completed"
  },
  {
    id: 5,
    title: "Movie App",
    description: "A modern frontend app to browse, search, and display movie information using an external API like TMDB.",
    image: "Projects/movieapp.jpg",
    tags: ["React", "API", "Frontend", "UI/UX"],
    demourl: "https://movie-app2-tau-two.vercel.app/",
    githuburl: "https://github.com/oussama22x/movie-app",
    category: "Frontend",
    featured: false,
    status: "Live"
  }
];

const categories = ["All", "Full-Stack", "Frontend", "Systems", "DevOps"];

export const ProjectSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredProject, setHoveredProject] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const filteredProjects = projects.filter(
    project => activeCategory === "All" || project.category === activeCategory
  );

  const getStatusColor = (status) => {
    switch (status) {
      case "Live": return "from-green-500 to-emerald-500";
      case "Completed": return "from-blue-500 to-cyan-500";
      default: return "from-gray-500 to-slate-500";
    }
  };

  return (
    <section id="projects" className="relative min-h-screen py-24 px-4 bg-gradient-to-br from-slate-900 via-blue-900/10 to-slate-900 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <div className={cn(
          "text-center mb-16 transition-all duration-1000 transform",
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        )}>
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-white/5 rounded-full border border-white/10">
            <Code size={20} className="text-cyan-400" />
            <span className="text-cyan-400 font-medium">My Portfolio</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
            Featured <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Here are some recent projects reflecting my experience in software development,
            from system-level tools to web applications.
          </p>
          
          <div className="flex items-center justify-center gap-6 text-gray-400">
            <div className="flex items-center gap-2">
              <Star size={16} className="text-yellow-400" />
              <span>{projects.filter(p => p.featured).length} Featured</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-green-400" />
              <span>{projects.filter(p => p.status === "Live").length} Live Projects</span>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className={cn(
          "flex flex-wrap justify-center gap-3 mb-16 transition-all duration-1000 delay-300 transform",
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        )}>
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "relative px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 group overflow-hidden",
                activeCategory === category
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-2xl shadow-cyan-500/25"
                  : "bg-white/5 text-gray-300 hover:bg-white/10 border border-white/20 hover:border-cyan-500/50"
              )}
            >
              <span className="relative z-10">{category}</span>
              {activeCategory !== category && (
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              )}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={cn(
                "group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-4",
                "shadow-xl hover:shadow-2xl hover:shadow-cyan-500/25",
                project.featured && "ring-2 ring-yellow-500/50",
                isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
              )}
              style={{
                transitionDelay: `${index * 150 + 500}ms`
              }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Featured Badge */}
              {project.featured && (
                <div className="absolute top-4 left-4 z-20 flex items-center gap-1 px-3 py-1 bg-yellow-500/90 text-black text-xs font-bold rounded-full">
                  <Star size={12} />
                  Featured
                </div>
              )}

              {/* Status Badge */}
              <div className="absolute top-4 right-4 z-20">
                <div className={cn(
                  "px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r text-white",
                  getStatusColor(project.status)
                )}>
                  {project.status}
                </div>
              </div>

              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Overlay with links */}
                <div className={cn(
                  "absolute inset-0 bg-black/70 flex items-center justify-center gap-4 transition-all duration-300",
                  hoveredProject === project.id ? "opacity-100" : "opacity-0"
                )}>
                  <a
                    href={project.demourl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-300 transform hover:scale-110"
                  >
                    <ExternalLink size={16} />
                    Demo
                  </a>
                  <a
                    href={project.githuburl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-300 transform hover:scale-110"
                  >
                    <Github size={16} />
                    Code
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                {/* Category & Title */}
                <div className="mb-4">
                  <span className="text-xs font-medium text-cyan-400 mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-200 transition-colors duration-300">
                    {project.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 text-xs font-medium bg-white/10 text-gray-300 rounded-full border border-white/20 hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-3">
                    <a
                      href={project.demourl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 transform hover:scale-110"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githuburl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 transform hover:scale-110"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                  
                  <div className="text-xs text-gray-500">
                    #{project.id.toString().padStart(2, '0')}
                  </div>
                </div>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className={cn(
          "text-center mt-20 transition-all duration-1000 delay-1000 transform",
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        )}>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Want to see more?
            </h3>
            <p className="text-gray-300 mb-6">
              Check out my GitHub for more projects and contributions to open source.
            </p>
            <a
              href="https://github.com/oussama22x"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium rounded-full hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl hover:shadow-cyan-500/25"
            >
              <Github size={20} />
              Explore My GitHub
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};