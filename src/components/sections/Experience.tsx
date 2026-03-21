"use client";
import React from "react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <SectionHeading title="Experience Timeline" subtitle="My professional journey." />
        
        <div className="relative mt-16 border-l border-cyan-500/30 ml-3 md:ml-0 md:border-none">
          {portfolioData.experience.map((exp: any, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative pl-8 md:pl-0 mb-16 last:mb-0 md:flex md:justify-between items-center w-full"
            >
              {/* Timeline dot (Mobile) */}
              <div className="absolute left-[-5px] top-1 w-3 h-3 bg-cyan-400 rounded-full md:hidden shadow-[0_0_10px_rgba(6,182,212,0.8)]" />

              {/* Timeline Center Line (Desktop) */}
              <div className="hidden md:absolute md:left-1/2 md:top-0 md:-bottom-16 md:-translate-x-1/2 md:w-px md:bg-cyan-500/30 md:block last:md:bottom-0" />
              <div className="hidden md:absolute md:left-1/2 md:top-6 md:-translate-x-1/2 md:w-10 md:h-10 md:bg-slate-900 md:border md:border-cyan-500/50 md:rounded-full md:flex md:items-center md:justify-center md:shadow-[0_0_15px_rgba(6,182,212,0.5)] z-10">
                <Briefcase size={16} className="text-cyan-400" />
              </div>

              {/* Left Side (Desktop) */}
              <div className={`md:w-[45%] ${idx % 2 === 0 ? 'md:text-right' : 'md:hidden'} hidden md:block`}>
                {idx % 2 === 0 && (
                  <>
                    <div className="mb-3">
                       <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 text-xs font-semibold text-cyan-300 border border-cyan-500/30 uppercase tracking-widest">{exp.stage}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                    <h4 className="text-cyan-400 text-lg font-medium mt-1">{exp.company}</h4>
                    <span className="inline-block px-3 py-1 rounded-full bg-slate-800 text-sm text-slate-300 mt-4 border border-white/5">{exp.duration}</span>
                  </>
                )}
              </div>

              {/* Right Side (Desktop) / Main Box (Mobile) */}
              <div className={`md:w-[45%] ${idx % 2 !== 0 ? 'md:text-left' : ''}`}>
                <div className="glass-panel p-6 md:p-8 rounded-3xl hover:border-cyan-500/50 transition-colors group">
                  {/* Content shown structurally different on mobile vs desktop */}
                  <div className="md:hidden">
                    <div className="mb-3">
                       <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 text-xs font-semibold text-cyan-300 border border-cyan-500/30 uppercase tracking-widest">{exp.stage}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <h4 className="text-cyan-400 text-base font-medium mb-2">{exp.company}</h4>
                    <span className="inline-block px-3 py-1 rounded-full bg-slate-800 text-xs text-slate-300 mb-4 border border-white/5">{exp.duration}</span>
                  </div>

                  {idx % 2 !== 0 && (
                     <div className="hidden md:block mb-4">
                       <div className="mb-3">
                         <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 text-xs font-semibold text-cyan-300 border border-cyan-500/30 uppercase tracking-widest">{exp.stage}</span>
                       </div>
                       <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                       <h4 className="text-cyan-400 text-lg font-medium mt-1">{exp.company}</h4>
                       <span className="inline-block px-3 py-1 rounded-full bg-slate-800 text-sm text-slate-300 mt-2 border border-white/5">{exp.duration}</span>
                     </div>
                  )}

                  <p className="text-slate-300 leading-relaxed mb-4">{exp.summary}</p>
                  
                  {exp.achievements && (
                    <ul className="list-disc list-inside text-slate-400 text-sm mb-4 space-y-1">
                      {exp.achievements.map((ach: string, aIdx: number) => (
                        <li key={aIdx}>{ach}</li>
                      ))}
                    </ul>
                  )}
                  
                  <div className="flex flex-wrap gap-2 mt-4">
                    {exp.tools.map((tool: string, tIdx: number) => (
                      <span key={tIdx} className="text-xs font-medium text-purple-300 bg-purple-500/10 px-2.5 py-1 rounded-md border border-purple-500/20">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
