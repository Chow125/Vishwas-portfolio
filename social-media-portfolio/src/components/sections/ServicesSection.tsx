"use client";

import { motion } from "framer-motion";
import { LayoutDashboard, TrendingUp, Image as ImageIcon, PenTool, Flame, Share2 } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      title: "YouTube Channel Management",
      icon: <LayoutDashboard size={28} />,
      desc: "End-to-end management of your channel. From upload scheduling, metadata optimization to community tab engagement.",
      gradient: "from-youtube-start to-youtube-mid"
    },
    {
      title: "YouTube SEO Optimization",
      icon: <TrendingUp size={28} />,
      desc: "Data-driven keyword research, title A/B testing, and description optimization to maximize organic search traffic.",
      gradient: "from-cyan-start to-cyan-end"
    },
    {
      title: "Thumbnail Strategy",
      icon: <ImageIcon size={28} />,
      desc: "High CTR thumbnail conceptualization and strategy. I know what makes viewers click in competitive niches.",
      gradient: "from-orange-400 to-red-500"
    },
    {
      title: "Content Planning",
      icon: <PenTool size={28} />,
      desc: "Developing content calendars, scripting outlines, and ideating videos structured for maximum audience retention.",
      gradient: "from-purple-500 to-fuchsia-600"
    },
    {
      title: "Viral Video Strategy",
      icon: <Flame size={28} />,
      desc: "Analyzing trends, packaging ideas, and crafting hooks that give your videos the highest chance of algorithmic success.",
      gradient: "from-youtube-mid to-youtube-end"
    },
    {
      title: "Social Media Growth",
      icon: <Share2 size={28} />,
      desc: "Cross-platform audience building. Repurposing long-form content into viral shorts and reels for omni-channel presence.",
      gradient: "from-green-400 to-emerald-500"
    }
  ];

  return (
    <section className="py-24 relative z-10 bg-dark-200/50 border-y border-dark-300">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-youtube-mid/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-youtube-start/30 bg-youtube-start/10 text-youtube-start text-sm font-medium mb-4">
            <Share2 size={16} /> What I Do
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-youtube-start to-youtube-mid">Services</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.03 }}
              className="group relative h-full"
            >
              {/* Animated Glow Border */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${service.gradient} rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500`} />
              
              <div className="relative h-full bg-dark-200 border border-dark-300 rounded-2xl p-8 flex flex-col gap-6 transform transition duration-500 z-10">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white shadow-lg`}>
                  {service.icon}
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {service.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
