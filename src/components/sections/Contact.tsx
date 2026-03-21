"use client";
import React from "react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";

export const Contact = () => {
  const { contact } = portfolioData;

  return (
    <section id="contact" className="py-32 relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="glass-panel p-10 md:p-16 rounded-[3rem] border border-cyan-500/20 relative overflow-hidden"
        >
          {/* subtle glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />
          
          <SectionHeading 
            title="Let's Build Something Great" 
            subtitle={contact.closingStatement}
            className="mb-10 relative z-10"
          />
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-12 relative z-10">
            <Button href={`mailto:${contact.email}`} variant="primary" className="w-full md:w-auto flex items-center gap-2">
              <Mail size={18} />
              Drop an Email
            </Button>
            <Button href={`tel:${contact.phone}`} variant="outline" className="w-full md:w-auto flex items-center gap-2 text-cyan-50">
              <Phone size={18} />
              {contact.phone}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
