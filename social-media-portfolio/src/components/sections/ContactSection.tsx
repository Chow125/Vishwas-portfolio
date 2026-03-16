"use client";

import { motion } from "framer-motion";
import { Mail, Send, Youtube, Linkedin, Twitter } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-5 gap-16 items-center">
          
          {/* Left Side: Text & Socials */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex flex-col gap-8 text-center lg:text-left items-center lg:items-start"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-start/30 bg-cyan-start/10 text-cyan-start text-sm font-medium mb-6">
                <Mail size={16} /> Let&apos;s Connect
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-start to-youtube-mid">Grow</span> Your Channel?
              </h2>
              <p className="text-gray-400 text-lg">
                Whether you need a full-time strategist, a channel audit, or a viral content plan, I&apos;m here to help you scale.
              </p>
            </div>

            <div className="space-y-4 w-full">
              <h3 className="text-white font-semibold">Connect Globally</h3>
              <div className="flex gap-4 justify-center lg:justify-start">
                <a href="https://www.youtube.com/channel/UC1tX4O73d7XzdbZfAx5HS3w" target="_blank" rel="noopener noreferrer" className="group w-14 h-14 rounded-full bg-dark-200 border border-dark-300 flex items-center justify-center text-gray-400 hover:text-white hover:border-youtube-start transition-all">
                  <Youtube size={24} className="group-hover:drop-shadow-[0_0_8px_rgba(255,0,0,0.8)]" />
                </a>
                <a href="https://www.linkedin.com/in/vishwas-matam-697057393/" target="_blank" rel="noopener noreferrer" className="group w-14 h-14 rounded-full bg-dark-200 border border-dark-300 flex items-center justify-center text-gray-400 hover:text-white hover:border-cyan-end transition-all">
                  <Linkedin size={24} className="group-hover:drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]" />
                </a>
                <a href="#" className="group w-14 h-14 rounded-full bg-dark-200 border border-dark-300 flex items-center justify-center text-gray-400 hover:text-white hover:border-cyan-start transition-all">
                  <Twitter size={24} className="group-hover:drop-shadow-[0_0_8px_rgba(0,102,255,0.8)]" />
                </a>
                <a href="mailto:workwithvishwass@gmail.com" className="group w-14 h-14 rounded-full bg-dark-200 border border-dark-300 flex items-center justify-center text-gray-400 hover:text-white hover:border-youtube-end transition-all">
                  <Mail size={24} className="group-hover:drop-shadow-[0_0_8px_rgba(123,44,191,0.8)]" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 w-full relative"
          >
            {/* Background Glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-start via-youtube-mid to-youtube-end rounded-[2.5rem] blur-2xl opacity-20 pointer-events-none" />
            
            <div className="relative bg-dark-200/90 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 md:p-12 shadow-2xl">
              <form 
                className="flex flex-col gap-6" 
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const name = (form.elements.namedItem('name') as HTMLInputElement).value;
                  const email = (form.elements.namedItem('email') as HTMLInputElement).value;
                  const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;

                  const subject = encodeURIComponent(`New Portfolio Lead: ${name}`);
                  const body = encodeURIComponent(
                    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
                  );
                  
                  window.location.href = `mailto:workwithvishwass@gmail.com?subject=${subject}&body=${body}`;
                }}
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-gray-400 font-medium ml-1">Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      placeholder="MrBeast"
                      className="bg-dark-300/50 border border-dark-300 rounded-xl px-5 py-4 focus:outline-none focus:border-cyan-start/50 focus:ring-1 focus:ring-cyan-start/50 transition-all text-white placeholder-gray-600"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-gray-400 font-medium ml-1">Your Email</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      placeholder="jimmy@gmail.com"
                      className="bg-dark-300/50 border border-dark-300 rounded-xl px-5 py-4 focus:outline-none focus:border-youtube-mid/50 focus:ring-1 focus:ring-youtube-mid/50 transition-all text-white placeholder-gray-600"
                    />
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-400 font-medium ml-1">Message</label>
                  <textarea 
                    name="message"
                    required
                    rows={5}
                    placeholder="I need help managing my main channel..."
                    className="bg-dark-300/50 border border-dark-300 rounded-xl px-5 py-4 focus:outline-none focus:border-youtube-start/50 focus:ring-1 focus:ring-youtube-start/50 transition-all text-white placeholder-gray-600 resize-none"
                  />
                </div>

                <button type="submit" className="group relative w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-white overflow-hidden transition-all mt-4">
                   <div className="absolute inset-0 bg-gradient-to-r from-cyan-start to-youtube-mid opacity-90 group-hover:opacity-100 transition-opacity" />
                   <span className="relative z-10 flex items-center gap-2">
                     Send through Gmail <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                   </span>
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
