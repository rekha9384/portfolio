import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, X, ZoomIn } from 'lucide-react';

import handsonImg from '../assets/handson.jpeg';
import networkImg from '../assets/network.jpeg';
import pythonImg  from '../assets/python.jpeg';
import aiImg      from '../assets/ai.jpeg';
import cloudImg   from '../assets/cloud.jpeg';
import dbImg      from '../assets/db.jpeg';

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  const certifications = [
    {
      title: "Hands-On Packet Analysis",
      issuer: "Infosys",
      date: "December 2, 2024",
      image: handsonImg,
    },
    {
      title: "Network Topologies & Technologies",
      issuer: "Infosys",
      date: "December 2, 2024",
      image: networkImg,
    },
    {
      title: "Python Programming",
      issuer: "Infosys",
      date: "November 2024",
      image: pythonImg,
    },
    {
      title: "Artificial Intelligence",
      issuer: "NoviTech",
      date: "July 18, 2024",
      image: aiImg,
    },
    {
      title: "Cloud Computing Architecture",
      issuer: "Great Learning",
      date: "November 2024",
      image: cloudImg,
    },
    {
      title: "Database Management System",
      issuer: "Great Learning",
      date: "October 2024",
      image: dbImg,
    },
  ];

  return (
    <section id="certifications" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-violet-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-300 border-t-4 border-t-transparent hover:border-t-violet-500"
            >
              <div className="w-12 h-12 bg-violet-500/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Award className="text-violet-400" size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-100 mb-2">{cert.title}</h3>
              <p className="text-slate-400 mb-4">{cert.issuer}</p>

              <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-700/50">
                <span className="text-sm text-slate-500">{cert.date}</span>
                <button
                  onClick={() => setSelectedCert(cert)}
                  className="text-violet-400 hover:text-violet-300 flex items-center gap-1 text-sm font-medium transition-colors"
                >
                  View <ZoomIn size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: 'rgba(0,0,0,0.85)' }}
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="relative max-w-3xl w-full bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-violet-500/30"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700/60">
                <div>
                  <h3 className="text-lg font-bold text-slate-100">{selectedCert.title}</h3>
                  <p className="text-sm text-violet-400">{selectedCert.issuer} &nbsp;·&nbsp; {selectedCert.date}</p>
                </div>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors"
                >
                  <X size={18} className="text-slate-300" />
                </button>
              </div>

              {/* Certificate Image */}
              <div className="p-4 flex items-center justify-center bg-slate-950">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-h-[70vh] w-full object-contain rounded-lg"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
