"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export default function SkillsSection() {
  const skills = [
    { name: "YouTube SEO", percentage: 95, color: "from-youtube-start to-youtube-mid" },
    { name: "Content Strategy", percentage: 90, color: "from-cyan-start to-cyan-end" },
    { name: "Social Media Growth", percentage: 95, color: "from-youtube-mid to-youtube-end" },
    { name: "Viral Content Research", percentage: 90, color: "from-youtube-end to-cyan-start" },
    { name: "Video Publishing Workflow", percentage: 90, color: "from-cyan-end to-cyan-start" },
    { name: "Audience Analytics", percentage: 85, color: "from-cyan-start to-youtube-mid" },
  ];

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-start/30 bg-cyan-start/10 text-cyan-start text-sm font-medium mb-4">
            <Zap size={16} />
            Core Competencies
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            Social Media <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-start to-cyan-end">Skills</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
          {skills.map((skill, index) => (
            <div key={skill.name} className="flex flex-col gap-3">
              <div className="flex justify-between items-center text-sm font-semibold">
                <span className="text-white">{skill.name}</span>
                <span className="text-gray-400">{skill.percentage}%</span>
              </div>
              <div className="w-full h-3 bg-dark-300 rounded-full overflow-hidden flex relative">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: index * 0.1, ease: "easeOut" }}
                  className={`h-full rounded-full bg-gradient-to-r ${skill.color} relative`}
                >
                  <div className="absolute top-0 right-0 w-10 h-full bg-white/30 blur-[2px] rounded-full" />
                </motion.div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
