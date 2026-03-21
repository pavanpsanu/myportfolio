"use client";
import React from "react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { Cloud, Cpu, Server } from "lucide-react";

export const About = () => {
  const { title, description } = portfolioData.about;

  const stats = [
    { icon: <Cloud className="text-cyan-400" size={32} />, label: "Cloud Systems", desc: "Azure & AWS" },
    { icon: <Server className="text-purple-400" size={32} />, label: "DevOps", desc: "CI/CD & IaC" },
    { icon: <Cpu className="text-blue-400" size={32} />, label: "AI Integration", desc: "LLMs & RAG" },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading title={title} subtitle="Blending cloud infrastructure with intelligent systems." />
        
        <div className="grid md:grid-cols-2 gap-12 items-center mt-12">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="glass-panel p-8 md:p-10 rounded-3xl relative overflow-hidden h-full flex flex-col justify-center"
          >
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/20 rounded-full blur-[60px]" />
            <h3 className="text-2xl font-semibold text-white mb-6">Building The Future</h3>
            <p className="text-slate-300 text-lg leading-relaxed">
              {description}
            </p>
          </motion.div>
          
          {/* Visual Cards */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid gap-6"
          >
            {stats.map((stat, idx) => (
              <div 
                key={idx} 
                className="glass-panel p-6 rounded-2xl flex items-center gap-6 hover:bg-slate-800/50 transition-colors border border-white/5 hover:border-cyan-500/30 group"
              >
                <div className="p-4 bg-slate-900 rounded-xl shadow-inner group-hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all">
                  {stat.icon}
                </div>
                <div>
                  <h4 className="text-xl font-medium text-white group-hover:text-cyan-300 transition-colors">{stat.label}</h4>
                  <p className="text-slate-400 text-sm mt-1">{stat.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
