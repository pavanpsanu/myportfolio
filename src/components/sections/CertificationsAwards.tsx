"use client";
import React from "react";
import { portfolioData } from "@/data/portfolio";
import { motion } from "framer-motion";
import { Award, ShieldCheck } from "lucide-react";

export const CertificationsAwards = () => {
  return (
    <section id="recognition" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16">
        
        {/* Certifications */}
        <div>
          <div className="flex items-center gap-4 mb-10">
            <div className="p-3 bg-cyan-500/10 rounded-xl border border-cyan-500/30">
              <ShieldCheck className="text-cyan-400" size={28} />
            </div>
            <h2 className="text-3xl font-bold text-white">Certifications</h2>
          </div>
          
          <div className="grid gap-6">
            {portfolioData.certifications.map((cert, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel p-6 rounded-2xl border-l-4 border-l-cyan-500 hover:bg-slate-800/80 transition-colors"
              >
                <h3 className="text-xl font-bold text-white">{cert.name}</h3>
                <div className="flex justify-between items-center mt-3 text-slate-400">
                  <span className="font-medium text-cyan-300/80">{cert.issuer}</span>
                  <span className="text-sm bg-slate-800 px-3 py-1 rounded-full">{cert.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Awards */}
        <div>
          <div className="flex items-center gap-4 mb-10">
            <div className="p-3 bg-purple-500/10 rounded-xl border border-purple-500/30">
              <Award className="text-purple-400" size={28} />
            </div>
            <h2 className="text-3xl font-bold text-white">Awards</h2>
          </div>
          
          <div className="grid gap-6">
            {portfolioData.awards.map((award, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel p-6 rounded-2xl border-l-4 border-l-purple-500 hover:bg-slate-800/80 transition-colors"
              >
                <h3 className="text-xl font-bold text-white">{award.title}</h3>
                <div className="flex justify-between items-center mt-3 text-slate-400">
                  <span className="font-medium text-purple-300/80">{award.organization}</span>
                  <span className="text-sm bg-slate-800 px-3 py-1 rounded-full">{award.year}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
