import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-violet-500 mx-auto rounded-full mb-6" />
          <p className="text-slate-400 max-w-2xl mx-auto">
            Have a project in mind or looking for a developer? Feel free to reach out. I'm always open to discussing new projects, creative ideas, or opportunities.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/3 space-y-6"
          >
            <div className="glass-card p-6 flex items-start gap-4 hover:border-violet-500/50 transition-colors">
              <div className="w-12 h-12 bg-violet-500/20 rounded-xl flex items-center justify-center shrink-0">
                <Mail className="text-violet-400" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-200 mb-1">Email</h3>
                <a href="mailto:contact@rekha.dev" className="text-slate-400 hover:text-violet-400 transition-colors">
                  contact@rekha.dev
                </a>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4 hover:border-fuchsia-500/50 transition-colors">
              <div className="w-12 h-12 bg-fuchsia-500/20 rounded-xl flex items-center justify-center shrink-0">
                <Phone className="text-fuchsia-400" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-200 mb-1">Phone</h3>
                <a href="tel:+91 9384784161" className="text-slate-400 hover:text-fuchsia-400 transition-colors">
                  +91 9384784161
                </a>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4 hover:border-blue-500/50 transition-colors">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center shrink-0">
                <MapPin className="text-blue-400" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-200 mb-1">Location</h3>
                <p className="text-slate-400">
                  Erode, Tamil Nadu<br/>India
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-2/3"
          >
            <form className="glass-card p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Your Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors"
                  placeholder="Project Inquiry"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows="5" 
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors resize-none"
                  placeholder="Hello Rekha, I'd like to talk about..."
                ></textarea>
              </div>

              <button 
                type="button" 
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 transform hover:-translate-y-1"
              >
                <Send size={18} />
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
