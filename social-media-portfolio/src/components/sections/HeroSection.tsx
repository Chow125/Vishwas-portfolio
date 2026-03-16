"use client";

import { motion } from "framer-motion";
import { Youtube, Instagram, Play, BarChart2, TrendingUp, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

const ROLES = [
  "YouTube Strategy",
  "Viral Content",
  "SEO Optimization",
  "Channel Management",
];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid lg:grid-cols-2 gap-12 items-center z-10">
        
        {/* Left Content */}
        <div className="flex flex-col gap-6 text-center lg:text-left items-center lg:items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-youtube-mid/30 bg-youtube-mid/10 text-youtube-mid text-sm font-medium mb-4"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-youtube-mid opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-youtube-mid"></span>
            </span>
            Available for New Projects
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight"
          >
            I Help Channels <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-youtube-start via-youtube-mid to-youtube-end">
              Grow Exponentially
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-3xl font-semibold text-gray-300 h-10 flex items-center gap-3 overflow-hidden"
          >
            <ArrowRight className="text-youtube-mid hidden md:block" />
            <motion.div
              key={roleIndex}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="text-white bg-clip-text text-transparent bg-gradient-to-r from-cyan-start to-cyan-end font-bold"
            >
              {ROLES[roleIndex]}
            </motion.div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mt-4"
          >
            Social Media Manager, YouTube Strategist, and Creative Director specializing in scaling audiences and turning views into loyal communities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto"
          >
            {/* Primary Button */}
            <a href="#portfolio" className="group relative px-8 py-4 bg-gradient-to-r from-youtube-start to-youtube-end rounded-full font-bold text-white overflow-hidden transition-transform hover:scale-105 shadow-[0_0_20px_rgba(255,77,109,0.5)]">
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </a>

            {/* Secondary Button */}
            <a href="#experience" className="relative p-[2px] rounded-full overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-start to-cyan-end animate-[spin_4s_linear_infinite] group-hover:animate-[spin_1s_linear_infinite]" />
              <div className="relative bg-dark-200 hover:bg-dark-300 transition-colors px-8 py-4 rounded-full font-bold text-white flex items-center gap-2 h-full w-full">
                See YouTube Strategy
              </div>
            </a>

            {/* Third Button */}
            <a href="#contact" className="px-8 py-4 rounded-full font-bold text-white border border-cyan-start/50 hover:bg-cyan-start/10 hover:border-cyan-start hover:shadow-[0_0_20px_rgba(0,102,255,0.6)] transition-all flex items-center justify-center">
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* Right Content - Floating Elements */}
        <div className="relative h-[400px] md:h-[600px] w-full hidden lg:block">
          
          {/* Central Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] max-w-md max-h-[36rem] rounded-3xl p-1.5 bg-gradient-to-br from-cyan-start via-youtube-mid to-youtube-end shadow-[0_0_50px_rgba(255,77,109,0.3)] z-10 overflow-hidden"
          >
            <div className="w-full h-full bg-dark-200 rounded-[1.35rem] overflow-hidden relative group">
              <img 
                src="/profile.jpg" 
                alt="Profile" 
                className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-dark-100 to-transparent opacity-90" />
            </div>
          </motion.div>

          {/* Floating Icons */}
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 right-10 w-20 h-20 rounded-2xl bg-gradient-to-br from-youtube-start to-youtube-mid flex items-center justify-center shadow-[0_0_30px_rgba(255,0,0,0.4)] backdrop-blur-md"
          >
            <Youtube size={36} className="text-white" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-20 left-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center shadow-[0_0_30px_rgba(236,72,153,0.3)] backdrop-blur-md"
          >
            <Instagram size={30} className="text-white" />
          </motion.div>

          <motion.div
            animate={{ y: [0, -15, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute top-1/2 -right-4 w-14 h-14 rounded-full bg-dark-200 border border-dark-300 flex items-center justify-center text-white/80 shadow-lg z-20"
          >
            <Play size={24} className="fill-white" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
