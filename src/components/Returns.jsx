import React from 'react';
import { motion } from 'framer-motion';

const Returns = () => {
  const tiers = [
    { amount: "₦2,000,000", label: "Entry Level", return: "Indicative Projections", highlight: false },
    { amount: "₦5,000,000", label: "Standard", return: "Indicative Projections", highlight: true },
    { amount: "₦10,000,000", label: "Premium", return: "Indicative Projections", highlight: false },
  ];

  return (
    <section id="returns" className="section-padding bg-brand-teal relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-white">Your Money Works While You Sleep</h2>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Our bi-annual payout structure ensures you receive cash flow twice a year, providing true passive income.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={`p-8 rounded-2xl border ${tier.highlight ? 'border-brand-orange bg-white scale-105 shadow-2xl shadow-black/20' : 'border-white/10 bg-white/5'}`}
            >
              <p className={`${tier.highlight ? 'text-brand-orange' : 'text-brand-orange'} font-bold uppercase tracking-widest text-xs mb-4`}>{tier.label}</p>
              <h3 className={`text-3xl font-display font-bold mb-2 ${tier.highlight ? 'text-brand-teal' : 'text-white'}`}>{tier.amount}</h3>
              <p className={`${tier.highlight ? 'text-brand-teal/40' : 'text-white/40'} text-sm mb-6 underline decoration-brand-orange/30`}>Investment Tier</p>
              
              <div className={`py-4 border-t ${tier.highlight ? 'border-brand-teal/10' : 'border-white/10'}`}>
                <p className={`${tier.highlight ? 'text-brand-teal/80' : 'text-white/80'} font-medium mb-1`}>Bi-annual Returns</p>
                <p className="text-brand-orange font-bold italic">Contact us for exact projections</p>
              </div>

              <a
                href="https://wa.link/zdtji8"
                className={`mt-8 block w-full py-4 rounded-lg text-center font-bold transition-all ${tier.highlight ? 'orange-gradient shadow-brand-orange/40' : 'bg-white/10 hover:bg-white/20 text-white'}`}
              >
                Inquire Now
              </a>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 text-center text-white/30 text-sm italic">
          * Figures shown are indicative only. Actual returns depend on market conditions and specific property performance. Contact our team for customized projections.
        </p>
      </div>
    </section>
  );
};

export default Returns;
