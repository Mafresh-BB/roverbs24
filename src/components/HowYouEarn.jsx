import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, Building2, Banknote } from 'lucide-react';

const HowYouEarn = () => {
  const steps = [
    {
      icon: <Wallet className="text-brand-orange" size={32} />,
      title: "Invest",
      description: "Choose an investment plan that fits your capital goals. We pool funds to develop premium rental properties."
    },
    {
      icon: <Building2 className="text-brand-orange" size={32} />,
      title: "Property Managed",
      description: "We handle everything—from construction to tenant management. Your asset is professionally maintained."
    },
    {
      icon: <Banknote className="text-brand-orange" size={32} />,
      title: "Receive Returns",
      description: "Get your rental income paid out bi-annually. Passive income directly to your account while your asset appreciates."
    }
  ];

  return (
    <section id="how-you-earn" className="section-padding bg-light-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">How You Earn</h2>
          <p className="text-body-text max-w-2xl mx-auto">
            A simple, transparent path to passive wealth through Lagos real estate. No jargon, just results.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white border border-black/5 shadow-sm rounded-2xl p-8 text-center hover:shadow-md transition-shadow group"
            >
              <div className="w-16 h-16 bg-brand-orange/5 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                {step.icon}
              </div>
              <h3 className="text-2xl mb-4 text-brand-teal">{step.title}</h3>
              <p className="text-body-text leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowYouEarn;
