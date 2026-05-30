import React from 'react';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const currentYear = 2026; // Setting it to 2026 as per requirement

  return (
    <footer className="border-t border-white/10 bg-slate-950 pt-12 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <a href="#home" className="text-2xl font-bold text-gradient">
              Rekha<span className="text-slate-100">.dev</span>
            </a>
            <p className="text-slate-400 mt-2 text-sm max-w-xs">
              Building modern, responsive, and scalable web applications.
            </p>
          </div>

          <div className="flex gap-6">
            <a href="https://github.com/Rekha" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
              <FaGithub size={20} />
            </a>
            <a href="https://linkedin.com/in/Rekha" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-400 hover:text-[#0A66C2] hover:bg-slate-800 transition-all">
              <FaLinkedin size={20} />
            </a>
            <a href="mailto:contact@rekha.dev" className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-all">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-center items-center gap-2">
          <p className="text-slate-500 text-sm">
            © {currentYear} Rekha | Full Stack Developer
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
