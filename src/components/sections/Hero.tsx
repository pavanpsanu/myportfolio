"use client";
import React from "react";
import { portfolioData } from "@/data/portfolio";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

export const Hero = () => {
  const { name, role, subtitle, cta1, cta2 } = portfolioData.hero;

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-center z-10 w-full">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-sm font-medium w-fit shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            Welcome to my universe
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
            Hi, I&apos;m <br />
            <span className="text-gradient drop-shadow-[0_0_20px_rgba(6,182,212,0.4)]">{name}</span>
          </h1>
          
          <h2 className="text-2xl md:text-3xl font-semibold text-slate-300">
            {role}
          </h2>
          
          <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
            {subtitle}
          </p>
          
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <Button href="#projects" variant="primary">
              {cta1}
            </Button>
            <Button href="#contact" variant="outline">
              {cta2}
            </Button>
          </div>
          
          <div className="flex items-center gap-5 mt-6 border-t border-white/10 pt-6">
            <a href={portfolioData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-slate-800/50 border border-white/5 hover:border-cyan-500/50 hover:bg-cyan-500/10 text-slate-400 hover:text-cyan-400 transition-all shadow-lg">
              <Linkedin size={20} />
            </a>
            <a href={portfolioData.contact.github} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-slate-800/50 border border-white/5 hover:border-cyan-500/50 hover:bg-cyan-500/10 text-slate-400 hover:text-cyan-400 transition-all shadow-lg">
              <Github size={20} />
            </a>
            <a href={`mailto:${portfolioData.contact.email}`} className="p-3 rounded-full bg-slate-800/50 border border-white/5 hover:border-cyan-500/50 hover:bg-cyan-500/10 text-slate-400 hover:text-cyan-400 transition-all shadow-lg">
              <Mail size={20} />
            </a>
          </div>
        </motion.div>

        {/* Right Visual / Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative flex justify-center lg:justify-end mt-12 lg:mt-0"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            {/* Glowing Rings behind image */}
            <div className="absolute inset-0 rounded-full border-4 border-cyan-500/20 blur-[2px] animate-[pulse_3s_ease-in-out_infinite]" />
            <div className="absolute inset-4 rounded-full border border-purple-500/30 animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-8 rounded-full border border-cyan-400/30 animate-[spin_15s_linear_infinite_reverse]" />
            
            {/* Profile Image Container */}
            <div className="absolute inset-12 rounded-full overflow-hidden border-2 border-white/10 bg-slate-800 shadow-[0_0_50px_rgba(6,182,212,0.2)] glass-panel z-10 flex items-center justify-center">
              {/* Fallback avatar if no image - replace this img tag to use actual image */}
              <img src={portfolioData.hero.image} alt={name} className="w-full h-full object-cover opacity-80" onError={(e) => {
                e.currentTarget.style.display = 'none';
              }} />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 -z-10">
                <span className="text-4xl">👨‍💻</span>
                <span className="text-xs uppercase tracking-widest mt-2">{name}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a 
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400 hover:text-cyan-400 transition-colors animate-bounce"
      >
        <ArrowDown size={28} />
      </motion.a>
    </section>
  );
};
