"use client";
import React from "react";

export const Background = () => {
  return (
    <div className="fixed inset-0 -z-10 h-full w-full bg-[#020617] overflow-hidden pointer-events-none">
      {/* Animated blob 1 */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/20 blur-[120px] animate-blob" />
      
      {/* Animated blob 2 */}
      <div className="absolute top-[20%] right-[-10%] w-[30%] h-[50%] rounded-full bg-purple-600/20 blur-[120px] animate-blob" style={{ animationDelay: '2s' }} />
      
      {/* Animated blob 3 */}
      <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px] animate-blob" style={{ animationDelay: '4s' }} />
      
      {/* Subtle Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
    </div>
  );
};
