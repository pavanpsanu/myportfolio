"use client";
import React from "react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading title="Featured Work" subtitle="A showcase of automation workflows, AI integrations, and cloud architectures." />
        
        <div className="grid md:grid-cols-2 gap-10 mt-16">
          {portfolioData.projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative rounded-3xl overflow-hidden glass-panel flex flex-col h-full"
            >
              {/* Image Container with Hover Effect */}
              <div className="relative h-64 w-full overflow-hidden bg-slate-900 shrink-0">
                <div className="absolute inset-0 bg-cyan-900/20 group-hover:bg-transparent transition-colors z-10" />
                {project.image && (
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-100"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                )}
                {!project.image && (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-700">
                    <span className="text-4xl">🚀</span>
                  </div>
                )}
              </div>
              
              {/* Content */}
              <div className="p-8 relative z-20 bg-slate-900/90 backdrop-blur-md border-t border-white/5 group-hover:border-cyan-500/30 transition-colors flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  {project.link !== "#" && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
                
                <p className="text-slate-300 mb-6 line-clamp-3 flex-1">
                  {project.description}
                </p>
                
                {project.impact && (
                  <p className="text-xs font-medium text-cyan-300 mb-6 bg-cyan-500/10 inline-block px-3 py-1.5 rounded-full border border-cyan-500/20 w-fit">
                    Leading Impact: {project.impact}
                  </p>
                )}
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.techStack.map((tech, tIdx) => (
                    <span key={tIdx} className="text-xs font-medium text-slate-300 bg-slate-800 px-3 py-1 rounded-full border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
