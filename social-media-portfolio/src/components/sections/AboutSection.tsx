"use client";

import { motion } from "framer-motion";
import { Youtube, TrendingUp, Users, Target } from "lucide-react";

export default function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-16 items-center text-center"
        >
          {/* Top Content - Text Content */}
          <div className="flex flex-col gap-6 items-center">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-end/30 bg-cyan-end/10 text-cyan-end text-sm font-medium w-fit">
              About Me
            </motion.div>
            
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold">
              Turning Views Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-start to-cyan-end">Loyal Communities</span>
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-gray-400 text-lg leading-relaxed max-w-3xl">
              I am a Social Media Manager specializing in <span className="text-white font-medium">YouTube growth strategy, SEO optimization, content planning, and audience engagement</span>.
            </motion.p>
            
            <motion.p variants={itemVariants} className="text-gray-400 text-lg leading-relaxed max-w-3xl">
              Experienced in managing high-performing gaming channels and creating viral content strategies that scale audiences and engagement consistently. I don&apos;t just chase views; I build sustainable digital ecosystems for creators.
            </motion.p>
          </div>

          {/* Bottom Column - Stats/Expertise Grid */}
          <motion.div variants={itemVariants} className="w-full relative group perspective-1000 mt-4">
            <div className="absolute -inset-1 bg-gradient-to-r from-youtube-start via-youtube-mid to-youtube-end rounded-[2rem] blur opacity-20 transition-opacity" />
            
            <div className="relative bg-dark-200 border border-dark-300 rounded-[2rem] p-8 md:p-12 w-full flex flex-col items-center overflow-hidden transform-gpu">
              <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-youtube-start to-youtube-end opacity-10" />
              
              <h3 className="text-2xl font-bold mb-2 z-10">My Core Expertise</h3>
              <p className="text-youtube-mid font-medium mb-10 z-10">Social Media Manager & Strategist</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full z-10">
                <div className="bg-dark-300/50 p-6 rounded-2xl flex flex-col items-center gap-4 hover:bg-dark-300 transition-colors">
                  <TrendingUp className="text-cyan-end w-8 h-8" />
                  <span className="font-semibold text-center">Growth Strategy</span>
                </div>
                <div className="bg-dark-300/50 p-6 rounded-2xl flex flex-col items-center gap-4 hover:bg-dark-300 transition-colors">
                  <Users className="text-youtube-mid w-8 h-8" />
                  <span className="font-semibold text-center">Audience Building</span>
                </div>
                <div className="bg-dark-300/50 p-6 rounded-2xl flex flex-col items-center gap-4 hover:bg-dark-300 transition-colors">
                  <Youtube className="text-youtube-start w-8 h-8" />
                  <span className="font-semibold text-center">Channel Management</span>
                </div>
                <div className="bg-dark-300/50 p-6 rounded-2xl flex flex-col items-center gap-4 hover:bg-dark-300 transition-colors">
                  <Target className="text-cyan-start w-8 h-8" />
                  <span className="font-semibold text-center">SEO Optimization</span>
                </div>
              </div>
            </div>
          </motion.div>
          
        </motion.div>
      </div>
    </section>
  );
}
