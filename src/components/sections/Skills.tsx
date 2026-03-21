"use client";
import React from "react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";

export const Skills = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background glow for skills */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-purple-600/10 blur-[150px] rounded-full pointer-events-none -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading title="Skills Universe" subtitle="Technologies and tools I orchestrate to build intelligent systems." />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {portfolioData.skills.map((skillGroup, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-6 md:p-8 rounded-3xl hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all group"
            >
              <h3 className="text-xl font-semibold text-white mb-6 group-hover:text-cyan-300 transition-colors">
                {skillGroup.category}
              </h3>
              
              <div className="flex flex-wrap gap-2.5">
                {skillGroup.items.map((skill, sIdx) => (
                  <span 
                    key={sIdx}
                    className="px-3 py-1.5 text-sm font-medium text-slate-300 bg-slate-800/80 rounded-lg border border-white/5 group-hover:bg-slate-800 group-hover:border-cyan-500/30 transition-all cursor-default hover:!text-white hover:!border-cyan-400 hover:scale-105"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
