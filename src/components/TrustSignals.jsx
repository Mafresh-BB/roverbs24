import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Eye, BarChart3, Quote } from 'lucide-react';

const TrustSignals = () => {
  const cards = [
    {
      icon: <ShieldCheck className="text-brand-teal" />,
      title: "Verified Projects",
      text: "All our developments are legally verified and physically accessible for site visits."
    },
    {
      icon: <Eye className="text-brand-teal" />,
      title: "Transparent Returns",
      text: "Open-book management with clear payout schedules and detailed performance reports."
    },
    {
      icon: <BarChart3 className="text-brand-teal" />,
      title: "Professional Management",
      text: "Handled by experts in the Lagos real estate market with a track record of success."
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-brand-teal">Why Investors Choose Roverbs24</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {cards.map((card, index) => (
            <div key={index} className="p-8 border border-black/5 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-brand-teal/5 flex items-center justify-center mb-6">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-brand-teal">{card.title}</h3>
              <p className="text-body-text">{card.text}</p>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-brand-teal/5 border border-brand-teal/10 rounded-3xl p-8 md:p-16 relative overflow-hidden"
        >
          <Quote className="absolute top-10 left-10 text-brand-teal/10 w-24 h-24" />
          <div className="relative z-10 text-center">
            <p className="text-2xl md:text-3xl font-display italic text-brand-teal mb-10 leading-relaxed">
              "Roverbs24 has provided me with a level of transparency I hadn't found in Lagos real estate before. My bi-annual returns have been consistent, and their communication is professional. It's truly passive income."
            </p>
            <div>
              <p className="text-brand-orange font-bold text-xl">Lagos Professional</p>
              <p className="text-body-text/60 uppercase tracking-widest text-sm">Diaspora Investor</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustSignals;
