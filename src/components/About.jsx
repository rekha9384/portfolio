import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, Layers } from 'lucide-react';

const About = () => {
  const cards = [
    {
      icon: <Code2 size={28} className="text-violet-400" />,
      title: "Frontend",
      desc: "Creating responsive, accessible, and dynamic user interfaces using modern React ecosystem."
    },
    {
      icon: <Server size={28} className="text-fuchsia-400" />,
      title: "Backend",
      desc: "Building scalable APIs and robust server-side logic with Node.js and Express."
    },
    {
      icon: <Database size={28} className="text-emerald-400" />,
      title: "Database",
      desc: "Designing efficient schemas and managing data with MongoDB and Firebase."
    },
    {
      icon: <Layers size={28} className="text-blue-400" />,
      title: "Full Stack",
      desc: "Seamlessly integrating frontend and backend for end-to-end web applications."
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-violet-500 mx-auto rounded-full mb-8" />
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            I am a passionate Full Stack Developer specializing in the MERN stack. 
            I love transforming complex problems into elegant, user-friendly solutions.
            With a strong foundation in modern web technologies, I build applications 
            that are both scalable and visually striking.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 hover:-translate-y-2 transition-transform duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-slate-800/50 flex items-center justify-center mb-6 group-hover:bg-slate-700/50 transition-colors">
                {card.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-200 mb-3">{card.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
