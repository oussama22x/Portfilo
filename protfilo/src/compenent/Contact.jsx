import {
  Mail, Phone, MapPin, Linkedin, Instagram, Twitter, Facebook, Send,
} from "lucide-react";
import { useState } from "react";

export const ContactSection = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    try {
      const response = await fetch("https://formspree.io/f/xgvkjzan", {
        method: "POST",
        headers: { 
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        // Reset form
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitted(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 px-4 overflow-hidden">
      {/* Midnight Background with Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-violet-600/5 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Have a project in mind or want to collaborate? Feel free to reach out and let's create something amazing together!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-slate-800/50 backdrop-blur-xl p-8 rounded-2xl border border-slate-700/50 shadow-2xl">
              <h3 className="text-3xl font-bold mb-8 text-white">Contact Info</h3>
              
              <div className="space-y-6">
                {/* Email */}
                <div className="group flex items-start space-x-4 p-4 rounded-xl hover:bg-slate-700/30 transition-all duration-300">
                  <div className="p-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg group-hover:shadow-purple-500/25 group-hover:scale-110 transition-all duration-300">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-white mb-1">Email</h4>
                    <a
                      href="mailto:oussamaelboukhari11@gmail.com"
                      className="text-slate-300 hover:text-purple-400 transition-colors duration-300 break-all"
                    >
                      oussamaelboukhari11@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="group flex items-start space-x-4 p-4 rounded-xl hover:bg-slate-700/30 transition-all duration-300">
                  <div className="p-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg group-hover:shadow-indigo-500/25 group-hover:scale-110 transition-all duration-300">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-white mb-1">Phone</h4>
                    <a
                      href="tel:+212647189080"
                      className="text-slate-300 hover:text-purple-400 transition-colors duration-300"
                    >
                      +212647189080
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="group flex items-start space-x-4 p-4 rounded-xl hover:bg-slate-700/30 transition-all duration-300">
                  <div className="p-4 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 shadow-lg group-hover:shadow-violet-500/25 group-hover:scale-110 transition-all duration-300">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-white mb-1">Location</h4>
                    <p className="text-slate-300">Morocco, Marrakech</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-8 border-t border-slate-700/50 mt-8">
                <h4 className="font-semibold text-white mb-6">Connect With Me</h4>
                <div className="flex space-x-4">
                  <a 
                    href="https://www.linkedin.com/in/oussama-elboukhari-1a031a364/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-slate-700/50 hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-600 text-slate-300 hover:text-white transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-blue-500/25"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a 
                    href="https://x.com/oussamaelboukh6" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-slate-700/50 hover:bg-gradient-to-r hover:from-sky-500 hover:to-sky-600 text-slate-300 hover:text-white transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-sky-500/25"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a 
                    href="https://www.facebook.com/profle.php?id=100016745770265" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-slate-700/50 hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-700 text-slate-300 hover:text-white transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-blue-600/25"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a 
                    href="https://www.instagram.com/boukh_oussa/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-slate-700/50 hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-600 text-slate-300 hover:text-white transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-pink-500/25"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-slate-800/50 backdrop-blur-xl p-8 rounded-2xl border border-slate-700/50 shadow-2xl">
            <h3 className="text-3xl font-bold mb-8 text-white">Send A Message</h3>
            
            <div className="space-y-6">
              {/* Name Field */}
              <div className="group">
                <label className="block text-sm font-semibold mb-3 text-slate-200 group-focus-within:text-purple-400 transition-colors duration-300">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-6 py-4 rounded-xl border border-slate-600/50 bg-slate-700/50 backdrop-blur-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 hover:border-slate-500"
                  placeholder="Oussama El Boukhari"
                />
              </div>

              {/* Email Field */}
              <div className="group">
                <label className="block text-sm font-semibold mb-3 text-slate-200 group-focus-within:text-purple-400 transition-colors duration-300">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-6 py-4 rounded-xl border border-slate-600/50 bg-slate-700/50 backdrop-blur-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 hover:border-slate-500"
                  placeholder="oussamaelboukhari11@gmail.com"
                />
              </div>

              {/* Message Field */}
              <div className="group">
                <label className="block text-sm font-semibold mb-3 text-slate-200 group-focus-within:text-purple-400 transition-colors duration-300">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows="6"
                  className="w-full px-6 py-4 rounded-xl border border-slate-600/50 bg-slate-700/50 backdrop-blur-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 hover:border-slate-500 resize-none"
                  placeholder="Hi, I would like to talk..."
                />
              </div>

              {/* Submit Button */}
              <button
                disabled={isSubmitted}
                onClick={handleSubmit}
                className={`w-full relative overflow-hidden px-8 py-4 rounded-xl font-semibold text-white transition-all duration-500 transform hover:scale-105 shadow-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 hover:from-purple-500 hover:via-pink-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-800 before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/20 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500 ${
                  isSubmitted ? 'opacity-70 cursor-not-allowed transform-none' : ''
                }`}
              >
                <span className="relative flex items-center justify-center gap-3">
                  {isSubmitted ? "Sending..." : "Send Message"}
                  <Send size={18} className={`transition-transform duration-300 ${
                    !isSubmitted ? 'group-hover:translate-x-1' : ''
                  }`} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};