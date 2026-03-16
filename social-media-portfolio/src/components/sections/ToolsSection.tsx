"use client";

import { motion } from "framer-motion";
import { Cpu, Bot, PencilRuler, Sparkles, MessageSquare, Video, Wand2 } from "lucide-react";

export default function ToolsSection() {
  const tools = [
    { name: "ChatGPT", icon: <MessageSquare size={32} />, color: "from-green-400 to-green-600", delay: 0.1 },
    { name: "Claude", icon: <Bot size={32} />, color: "from-orange-400 to-red-500", delay: 0.2 },
    { name: "Gemini", icon: <Sparkles size={32} />, color: "from-blue-400 to-purple-500", delay: 0.3 },
    { name: "Canva AI", icon: <PencilRuler size={32} />, color: "from-cyan-400 to-blue-600", delay: 0.4 },
    { name: "Grok", icon: <Cpu size={32} />, color: "from-gray-300 to-gray-600", delay: 0.5 },
    { name: "Veo", icon: <Video size={32} />, color: "from-pink-500 to-rose-600", delay: 0.6 },
    { name: "Nano Banana", icon: <Wand2 size={32} />, color: "from-yellow-400 to-orange-500", delay: 0.7 },
  ];

  return (
    <section className="py-24 relative z-10 bg-dark-200/50">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-youtube-end/30 bg-youtube-end/10 text-youtube-end text-sm font-medium mb-4">
            <Bot size={16} /> AI Stack
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            Social Media <span className="text-transparent bg-clip-text bg-gradient-to-r from-youtube-mid to-youtube-end">Tools</span>
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {tools.map((tool) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: tool.delay, type: "spring", stiffness: 200, damping: 15 }}
              whileHover={{ 
                y: -15, 
                rotate: [-2, 2, -2, 0],
                transition: { rotate: { repeat: Infinity, duration: 2 } }
              }}
              className="group relative"
            >
              {/* Glow Effect */}
              <div className={`absolute -inset-2 bg-gradient-to-br ${tool.color} opacity-0 group-hover:opacity-40 blur-xl transition-opacity duration-500 rounded-[2rem]`} />
              
              <div className="relative w-36 h-40 bg-dark-200 border border-dark-300 rounded-[2rem] flex flex-col items-center justify-center gap-4 transition-all duration-300 group-hover:border-white/20 transform-gpu overflow-hidden">
                {/* Gradient background hover ring */}
                <div className={`absolute top-0 w-full h-1 bg-gradient-to-r ${tool.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
                
                <div className={`text-gray-400 group-hover:text-white transition-colors duration-300`}>
                  {/* To give the icon itself the gradient, we use a simple trick with text colors or wrapper */}
                  <div className="relative">
                    <div className={`absolute inset-0 bg-gradient-to-br ${tool.color} blur-md opacity-0 group-hover:opacity-50 transition-opacity`} />
                    <div className="relative z-10 text-white">
                      {tool.icon}
                    </div>
                  </div>
                </div>
                <span className="font-bold text-gray-300 group-hover:text-white transition-colors text-sm text-center px-2">
                  {tool.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
