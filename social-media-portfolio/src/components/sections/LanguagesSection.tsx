"use client";

import { motion } from "framer-motion";
import { Globe } from "lucide-react";

export default function LanguagesSection() {
  const languages = [
    { name: "English", level: "Native / Fluent", progress: 100, color: "#ff0000" }, // youtube-start
    { name: "Telugu", level: "Native", progress: 100, color: "#00e5ff" }, // cyan-end
    { name: "Hindi", level: "Fluent", progress: 90, color: "#7b2cbf" }, // youtube-end
  ];

  return (
    <section className="py-24 relative z-10">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-sm font-medium mb-4">
            <Globe size={16} /> Communication
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-youtube-start to-youtube-end">Languages</span> Known
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-12 md:gap-24">
          {languages.map((lang, index) => {
            const radius = 60;
            const circumference = 2 * Math.PI * radius;
            const strokeDashoffset = circumference - (lang.progress / 100) * circumference;

            return (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, type: "spring", stiffness: 100 }}
                className="flex flex-col items-center gap-6"
              >
                <div className="relative w-40 h-40 flex items-center justify-center">
                  {/* Background Circle */}
                  <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 140 140">
                    <circle
                      cx="70"
                      cy="70"
                      r={radius}
                      fill="none"
                      stroke="rgba(255,255,255,0.05)"
                      strokeWidth="10"
                    />
                    {/* Animated Progress Circle */}
                    <motion.circle
                      cx="70"
                      cy="70"
                      r={radius}
                      fill="none"
                      stroke={lang.color}
                      strokeWidth="10"
                      strokeLinecap="round"
                      initial={{ strokeDashoffset: circumference }}
                      whileInView={{ strokeDashoffset }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: index * 0.2, ease: "easeOut" }}
                      style={{ strokeDasharray: circumference }}
                    />
                  </svg>
                  
                  {/* Inner Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-2xl font-bold text-white">{lang.name}</span>
                    <span className="text-xs text-gray-400 font-medium">{lang.progress}%</span>
                  </div>
                </div>
                
                <div className="bg-dark-200 border border-dark-300 px-4 py-2 rounded-full text-sm font-medium text-gray-300 shadow-lg">
                  {lang.level}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
