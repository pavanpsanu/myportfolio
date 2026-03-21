import React from "react";
import { portfolioData } from "@/data/portfolio";

export const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-900/50 py-12 relative z-10 w-full">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold text-white mb-2">{portfolioData.hero.name}</h3>
          <p className="text-slate-400 text-sm max-w-md">
            {portfolioData.hero.role}
          </p>
        </div>
        
        <div className="flex items-center gap-6">
          <a href={portfolioData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
            LinkedIn
          </a>
          <a href={portfolioData.contact.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
            GitHub
          </a>
          <a href={`mailto:${portfolioData.contact.email}`} className="text-slate-400 hover:text-cyan-400 transition-colors">
            Email
          </a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
        <p>© {new Date().getFullYear()} {portfolioData.hero.name}. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Built with Next.js & Tailwind CSS</p>
      </div>
    </footer>
  );
};
