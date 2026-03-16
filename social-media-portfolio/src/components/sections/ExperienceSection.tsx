"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, Youtube, ExternalLink, Play } from "lucide-react";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative z-10 bg-dark-200/50 border-y border-dark-300">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-youtube-mid/30 bg-youtube-mid/10 text-youtube-mid text-sm font-medium mb-4">
            <Briefcase size={16} />
            Professional Journey
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-youtube-start to-youtube-end">Experience</span>
          </h2>
        </motion.div>

        {/* Company Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-dark-200 border border-dark-300 rounded-2xl p-6 md:p-8 mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-youtube-start/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-youtube-start/20 transition-colors" />
          
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-16 h-16 rounded-xl bg-dark-300 flex items-center justify-center shrink-0 border border-dark-300">
              <Play className="fill-white text-white" size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Munna Bhai Gaming</h3>
              <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1.5"><MapPin size={16} className="text-youtube-mid"/> Eluru, AP, India</span>
                <span className="flex items-center gap-1.5"><Briefcase size={16} className="text-cyan-end"/> Full-time</span>
                <span className="flex items-center gap-1.5"><Calendar size={16} className="text-youtube-start"/> 2 Yrs 10 Mos</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative pl-8 md:pl-0">
          {/* Timeline Line */}
          <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-0.5 bg-dark-300 md:-translate-x-1/2" />
          
          {/* Role 1 */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-12 relative flex flex-col md:flex-row items-center justify-between w-full md:even:flex-row-reverse group"
          >
            {/* Timeline Dot */}
            <div className="absolute left-[-4px] md:left-1/2 w-4 h-4 rounded-full bg-youtube-start border-4 border-dark-100 md:-translate-x-1/2 mt-6 md:mt-0 z-10 group-hover:scale-150 group-hover:shadow-[0_0_15px_rgba(255,0,0,0.6)] transition-all" />
            
            <div className="w-full md:w-[45%] bg-dark-200 border border-dark-300 rounded-2xl p-6 group-hover:border-youtube-start/50 transition-colors relative">
               <div className="absolute w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-r-[10px] border-dark-200 right-full top-6 md:hidden"></div>
               <div className="hidden md:block absolute w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-l-[10px] border-dark-200 left-full top-1/2 -translate-y-1/2"></div>
               
               <h4 className="text-xl font-bold text-youtube-start mb-4">Team Manager</h4>
               <ul className="space-y-3">
                 {["Managed creator workflow", "Coordinated video publishing", "Managed production pipeline", "Supervised content operations"].map((item, i) => (
                   <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                     <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-youtube-start shrink-0" />
                     {item}
                   </li>
                 ))}
               </ul>
            </div>
            <div className="hidden md:block w-[45%]" />
          </motion.div>

          {/* Role 2 */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-12 relative flex flex-col md:flex-row items-center justify-between w-full md:flex-row-reverse group"
          >
            {/* Timeline Dot */}
            <div className="absolute left-[-4px] md:left-1/2 w-4 h-4 rounded-full bg-cyan-end border-4 border-dark-100 md:-translate-x-1/2 mt-6 md:mt-0 z-10 group-hover:scale-150 group-hover:shadow-[0_0_15px_rgba(0,229,255,0.6)] transition-all" />
            
            <div className="w-full md:w-[45%] bg-dark-200 border border-dark-300 rounded-2xl p-6 group-hover:border-cyan-end/50 transition-colors relative">
               <div className="absolute w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-r-[10px] border-dark-200 right-full top-6 md:hidden"></div>
               <div className="hidden md:block absolute w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-r-[10px] border-dark-200 right-full top-1/2 -translate-y-1/2"></div>
               
               <h4 className="text-xl font-bold text-cyan-end mb-4">Content Manager</h4>
               <ul className="space-y-3">
                 {["Managed day-to-day content planning", "Coordinated creators and editors", "Executed YouTube content strategy", "Managed uploads and scheduling"].map((item, i) => (
                   <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                     <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-end shrink-0" />
                     {item}
                   </li>
                 ))}
               </ul>
            </div>
            <div className="hidden md:block w-[45%]" />
          </motion.div>
        </div>

        {/* Skills Used Tags */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mt-8 flex flex-wrap gap-3 justify-center"
        >
          {["Marketing", "Content Management", "Production Management", "Search Engine Optimization (SEO)"].map((skill, i) => (
            <span key={i} className="px-4 py-2 rounded-full bg-dark-300 border border-dark-300 text-sm text-gray-300 hover:border-youtube-mid transition-colors cursor-default">
              {skill}
            </span>
          ))}
        </motion.div>

        {/* Portfolio Section Card inside Experience */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ y: -5 }}
          className="mt-16 bg-gradient-to-r from-dark-200 to-dark-300 border border-dark-300 rounded-2xl p-8 relative overflow-hidden group hover:shadow-[0_0_30px_rgba(255,77,109,0.15)] transition-all duration-300"
        >
          {/* Animated background glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-youtube-start via-youtube-mid to-youtube-end opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3 justify-center md:justify-start">
                <Youtube className="text-youtube-start" size={28} />
                <h3 className="text-2xl font-bold text-white">YT Jobs Portfolio</h3>
              </div>
              <p className="text-gray-400">
                Detailed portfolio showcasing YouTube growth campaigns, analytics breakdowns, and successful strategies completed for multiple creators.
              </p>
            </div>
            <a href="#" className="flex-shrink-0 group/btn relative px-8 py-4 bg-white/5 border border-white/10 rounded-full font-bold text-white overflow-hidden transition-all hover:border-youtube-mid hover:shadow-[0_0_20px_rgba(255,77,109,0.3)] flex items-center gap-2">
               <span className="relative z-10 flex items-center gap-2">View Portfolio <ExternalLink size={18} /></span>
               <div className="absolute inset-0 bg-gradient-to-r from-youtube-start to-youtube-end translate-y-full group-hover/btn:translate-y-0 opacity-20 transition-transform duration-300 ease-out" />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
