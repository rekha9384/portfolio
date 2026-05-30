import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Download, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import profileImg from '../assets/REKHAV.jpeg';

const Hero = () => {
  // Typing animation variants
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        ease: "easeOut"
      }
    }),
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center md:text-left flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 flex flex-col items-center md:items-start space-y-6">
          <motion.div custom={1} initial="hidden" animate="visible" variants={textVariants}>
            <p className="text-violet-400 font-medium tracking-wider uppercase text-sm mb-2">Hello, I'm</p>
            <h1 className="text-5xl md:text-7xl font-bold mb-2">
              Rekha V
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-300">
              <span className="text-gradient">Full Stack</span> | MERN Stack Developer
            </h2>
          </motion.div>

          <motion.p
            custom={4}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="text-slate-400 text-lg max-w-md mx-auto md:mx-0 leading-relaxed"
          >
            "I build modern, responsive, and scalable web applications."
          </motion.p>

          <motion.div
            custom={6}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="flex flex-col sm:flex-row gap-4 w-full justify-center md:justify-start"
          >
            <a href="#contact" className="group relative px-8 py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                <Send size={18} />
                Contact Me
              </span>
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="px-8 py-3 glass hover:bg-white/10 text-white rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 border border-slate-700">
              <Download size={18} />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            custom={8}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="flex gap-6 mt-4 text-slate-400"
          >
            <a href="https://github.com/rekha9384" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:scale-110 transition-all duration-300">
              <FaGithub size={24} />
            </a>
            <a href="https://www.linkedin.com/in/rekha-v-94332132a?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="hover:text-[#0A66C2] hover:scale-110 transition-all duration-300">
              <FaLinkedin size={24} />
            </a>
            <a href="mailto:rekhav9384@gmail.com" className="hover:text-red-400 hover:scale-110 transition-all duration-300">
              <Mail size={24} />
            </a>
          </motion.div>
        </div>

        {/* Right side visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="md:w-1/2 mt-16 md:mt-0 hidden md:flex justify-center"
        >
          <div className="relative w-72 h-72 lg:w-96 lg:h-96 rounded-full border-4 border-violet-500/30 shadow-[0_0_50px_rgba(139,92,246,0.3)] overflow-hidden">
            <img 
              src={profileImg} 
              alt="Rekha V" 
              className="w-full h-full object-cover"
              style={{ objectPosition: 'center 15%' }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
