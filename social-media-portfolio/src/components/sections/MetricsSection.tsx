"use client";

import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { TrendingUp } from "lucide-react";

function AnimatedCounter({ from, to, suffix = "" }: { from: number, to: number, suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  
  const springValue = useSpring(from, {
    damping: 50,
    stiffness: 100,
    mass: 1
  });

  const display = useTransform(springValue, (current) => {
    // Format numbers with commas or dots nicely. For 3800000, we want 3.8M. 
    // Since we pass to as 3800000, we will define custom formatting outside or just round it.
    // For large numbers like 3800000:
    if (current >= 1000000) {
      return (current / 1000000).toFixed(1) + "M" + suffix;
    }
    if (current >= 1000) {
      return Math.floor(current).toLocaleString() + suffix;
    }
    return Math.floor(current) + suffix;
  });

  useEffect(() => {
    if (inView) {
      springValue.set(to);
    }
  }, [inView, springValue, to]);

  // For the non-number text like "Millions", we just fade it in instead of counting
  if (to === 0) return null;

  return (
    <motion.span ref={ref} className="text-5xl md:text-7xl font-extrabold font-mono tracking-tighter">
      {display}
    </motion.span>
  );
}

export default function MetricsSection() {
  return (
    <section id="metrics" className="py-24 relative z-10 bg-dark-200/50">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-start/50 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-end/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-16 flex flex-col items-center"
        >
           <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-start to-cyan-end flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,229,255,0.4)]">
             <TrendingUp size={32} className="text-white" />
           </div>
           <h2 className="text-4xl md:text-5xl font-bold">
            YouTube <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-start to-cyan-end">Metrics</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-dark-300">
          <div className="flex flex-col items-center pt-8 md:pt-0 pb-8 md:pb-0">
             <div className="text-transparent bg-clip-text bg-gradient-to-r from-youtube-start to-youtube-mid mb-2">
               <AnimatedCounter from={0} to={3800000} suffix="+" />
             </div>
             <p className="text-gray-400 font-medium text-lg uppercase tracking-wider">Subscribers Managed</p>
          </div>
          
          <div className="flex flex-col items-center pt-8 md:pt-0 pb-8 md:pb-0">
             <div className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-start to-cyan-end mb-2">
               <AnimatedCounter from={0} to={100} suffix="+" />
             </div>
             <p className="text-gray-400 font-medium text-lg uppercase tracking-wider">Videos Managed</p>
          </div>

          <div className="flex flex-col items-center pt-8 md:pt-0">
             <div className="text-transparent bg-clip-text bg-gradient-to-r from-youtube-end to-youtube-mid mb-2 text-5xl md:text-7xl font-extrabold font-mono tracking-tighter">
               <motion.span
                 initial={{ opacity: 0, scale: 0.5 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: 0.2 }}
               >
                 Millions
               </motion.span>
             </div>
             <p className="text-gray-400 font-medium text-lg uppercase tracking-wider">Content Reach</p>
          </div>
        </div>
      </div>
    </section>
  );
}
