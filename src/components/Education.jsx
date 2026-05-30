import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: "Master of Computer Applications",
      institution: "Nandha Engineering College, Erode",
      university: "Anna University",
      duration: "2024 - 2026",
      description: "Specializing in advanced computing concepts including Full Stack Web Development, Data Structures & Algorithms, Cloud Computing, and Database Management Systems. Actively working on real-world projects and building strong expertise in MERN Stack development."
    },
    {
      degree: "B.Sc Computer Science With Data Analytics",
      institution: "Vellalar College for Women (Autonomous), Erode",
      university: "Bharathiar University",
      duration: "2021 - 2024",
      description: "Studied core Computer Science subjects along with Data Analytics, gaining hands-on experience in Python programming, statistical analysis, and database management. Built a solid foundation in problem-solving and analytical thinking."
    }
  ];

  return (
    <section id="education" className="py-24 relative bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Education</span>
          </h2>
          <div className="w-20 h-1 bg-violet-500 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative border-l-2 border-violet-500/30 ml-3 md:ml-0 md:pl-0">
            {educationData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="mb-12 relative pl-8 md:pl-12"
              >
                {/* Timeline Dot */}
                <div className="absolute w-6 h-6 bg-slate-900 border-4 border-violet-500 rounded-full -left-[13px] md:-left-[13px] top-1"></div>
                
                <div className="glass-card p-6 md:p-8 hover:border-violet-500/50 transition-colors duration-300">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-slate-100 flex items-center gap-2">
                        <GraduationCap size={24} className="text-violet-400" />
                        {item.degree}
                      </h3>
                      <p className="text-lg text-slate-300 mt-1">{item.institution}</p>
                      <p className="text-sm text-violet-400 mt-0.5 font-medium">{item.university}</p>
                    </div>
                    <div className="flex items-center gap-2 text-violet-400 text-sm font-medium mt-2 md:mt-0 bg-violet-500/10 px-3 py-1 rounded-full w-fit">
                      <Calendar size={16} />
                      {item.duration}
                    </div>
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
