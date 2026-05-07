import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, CheckCircle2 } from 'lucide-react';

const Projects = () => {
  return (
    <section id="projects" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl mb-4 text-brand-teal">Our Flagship Project</h2>
            <p className="text-body-text">
              We focus on high-demand areas in Lagos where rental yields are consistent and property appreciation is guaranteed.
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-brand-orange/10 border border-brand-orange/20 rounded-lg text-brand-orange font-bold text-sm">
            <CheckCircle2 size={16} /> Now Accepting Investors
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden aspect-video shadow-2xl group"
          >
            <img 
              src="/images/project.png" 
              alt="Roverbs Court" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-6 left-6 flex gap-2">
              <span className="px-4 py-2 bg-brand-teal text-white text-xs font-bold rounded-lg uppercase tracking-tight">Active Project</span>
              <span className="px-4 py-2 bg-brand-orange text-white text-xs font-bold rounded-lg flex items-center gap-1 shadow-lg shadow-black/20">
                <MapPin size={12} /> Obanikoro, Lagos State
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl font-display font-bold text-brand-teal mb-6">Roverbs Court</h3>
            <p className="text-xl text-body-text mb-6 leading-relaxed">
              A premium residential development in Lagos designed to deliver consistent rental returns. Built for investors who want real assets, not speculation.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                "High-density rental demand location",
                "Modern architecture & premium finishing",
                "24/7 Security and professional facility management",
                "Guaranteed bi-annual rental payouts"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-body-text/80">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0"></div>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="https://wa.link/zdtji8"
              className="inline-block bg-brand-orange text-white px-8 py-3 rounded-lg font-bold transition-all shadow-lg shadow-brand-orange/20 hover:bg-brand-orange-hover"
            >
              Get Project Details
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
