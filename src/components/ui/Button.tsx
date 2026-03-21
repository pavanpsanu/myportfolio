"use client";
import React from "react";
import { cn } from "@/utils/cn";
import { motion } from "framer-motion";

import { HTMLMotionProps } from "framer-motion";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: "primary" | "secondary" | "outline";
  href?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", href, children, ...props }, ref) => {
    const baseStyle = "relative inline-flex items-center justify-center px-8 py-3.5 font-semibold tracking-wide transition-all duration-300 rounded-full overflow-hidden group";
    
    const variants = {
      primary: "bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.7)]",
      secondary: "bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.7)]",
      outline: "glass-panel bg-transparent border-cyan-500/50 hover:border-cyan-400 text-cyan-50 hover:text-white shadow-[0_0_15px_rgba(6,182,212,0.1)] hover:shadow-[0_0_25px_rgba(6,182,212,0.3)]"
    };

    const content = (
      <>
        <span className="relative z-10 flex items-center gap-2">{children as React.ReactNode}</span>
        {variant !== "outline" && (
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out rounded-full" />
        )}
      </>
    );

    if (href) {
      return (
        <motion.a 
          href={href}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={cn(baseStyle, variants[variant], className)}
        >
          {content}
        </motion.a>
      );
    }

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className={cn(baseStyle, variants[variant], className)}
        {...props}
      >
        {content}
      </motion.button>
    );
  }
);
Button.displayName = "Button";
