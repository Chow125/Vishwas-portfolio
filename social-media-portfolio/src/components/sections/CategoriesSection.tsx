"use client";

import { motion } from "framer-motion";
import { Gamepad2, Users, Dog, Laptop } from "lucide-react";
import React, { useState } from "react";

const CategoryCard = ({ 
  title, 
  icon, 
  gradient,
  delay
}: { 
  title: string; 
  icon: React.ReactNode; 
  gradient: string;
  delay: number;
}) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    
    // Calculate rotation (-15 to 15 degrees)
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    
    setRotateX(((y - centerY) / centerY) * -15);
    setRotateY(((x - centerX) / centerX) * 15);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      style={{ perspective: 1000 }}
      className="w-full h-full"
    >
      <motion.div
        className="w-full h-full relative group cursor-pointer"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX, rotateY }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <div className={`absolute -inset-1 bg-gradient-to-br ${gradient} rounded-3xl opacity-0 group-hover:opacity-30 blur-lg transition-opacity duration-300`} />
        
        <div className="relative w-full h-full min-h-[220px] bg-dark-200 border border-dark-300 rounded-3xl p-8 flex flex-col items-center justify-center gap-6 overflow-hidden">
          {/* Subtle background glow element */}
          <div className={`absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${gradient} opacity-20 blur-2xl group-hover:scale-150 transition-transform duration-700`} />
          
          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg transform group-hover:-translate-y-2 group-hover:scale-110 transition-all duration-300`}>
            {icon}
          </div>
          
          <h3 className="text-xl font-bold text-center z-10">{title}</h3>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function CategoriesSection() {
  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-youtube-mid/30 bg-youtube-mid/10 text-youtube-mid text-sm font-medium mb-4">
            <span className="relative flex h-2 w-2 rounded-full bg-youtube-mid animate-ping"></span>
            Niches Explored
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            Categories <span className="text-transparent bg-clip-text bg-gradient-to-r from-youtube-start to-youtube-mid">Worked In</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <CategoryCard 
            title="Gaming" 
            icon={<Gamepad2 size={32} className="text-white" />} 
            gradient="from-youtube-start to-youtube-end"
            delay={0.1}
          />
          <CategoryCard 
            title="People & Blogs" 
            icon={<Users size={32} className="text-white" />} 
            gradient="from-cyan-start to-cyan-end"
            delay={0.2}
          />
          <CategoryCard 
            title="Pets & Animals" 
            icon={<Dog size={32} className="text-white" />} 
            gradient="from-orange-400 to-red-500"
            delay={0.3}
          />
          <CategoryCard 
            title="Science & Tech" 
            icon={<Laptop size={32} className="text-white" />} 
            gradient="from-green-400 to-emerald-600"
            delay={0.4}
          />
        </div>
      </div>
    </section>
  );
}
