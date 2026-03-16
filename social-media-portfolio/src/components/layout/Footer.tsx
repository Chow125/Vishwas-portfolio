import { Youtube, Instagram, Linkedin, Twitter, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-dark-200 border-t border-dark-300 py-12 px-6 md:px-12 relative overflow-hidden">
      {/* Background subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-youtube-mid/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col items-center relative z-10">
        <div className="flex items-center gap-2 mb-8 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-youtube-start via-youtube-mid to-youtube-end flex items-center justify-center text-white">
            <Youtube size={24} />
          </div>
          <div className="font-bold text-xl tracking-tight">
            <span className="text-white">Social</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-youtube-mid to-youtube-end">Manager</span>
          </div>
        </div>

        <p className="text-gray-400 text-center max-w-md mb-8">
          Helping creators scale their channels, optimize their content, and build powerful digital brands.
        </p>

        <div className="flex gap-6 mb-12">
          <a href="https://www.youtube.com/channel/UC1tX4O73d7XzdbZfAx5HS3w" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-gray-400 hover:text-white hover:bg-youtube-mid/20 hover:border hover:border-youtube-mid/50 hover:shadow-[0_0_15px_rgba(255,77,109,0.3)] transition-all">
            <Youtube size={20} />
          </a>
          <a href="https://www.linkedin.com/in/vishwas-matam-697057393/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-gray-400 hover:text-white hover:bg-cyan-end/20 hover:border hover:border-cyan-end/50 hover:shadow-[0_0_15px_rgba(0,229,255,0.3)] transition-all">
            <Linkedin size={20} />
          </a>
          <a href="#" className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-gray-400 hover:text-white hover:bg-youtube-start/20 hover:border hover:border-youtube-start/50 hover:shadow-[0_0_15px_rgba(255,0,0,0.3)] transition-all">
            <Instagram size={20} />
          </a>
          <a href="#" className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-gray-400 hover:text-white hover:bg-cyan-start/20 hover:border hover:border-cyan-start/50 hover:shadow-[0_0_15px_rgba(0,102,255,0.3)] transition-all">
            <Twitter size={20} />
          </a>
          <a href="#" className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-gray-400 hover:text-white hover:bg-youtube-end/20 hover:border hover:border-youtube-end/50 hover:shadow-[0_0_15px_rgba(123,44,191,0.3)] transition-all">
            <Mail size={20} />
          </a>
        </div>

        <div className="w-full border-t border-dark-300/50 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4">
          <p>© {currentYear} Personal Portfolio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
