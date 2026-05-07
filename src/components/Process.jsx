import React from 'react';
import { motion } from 'framer-motion';

const Process = () => {
  const steps = [
    { number: "01", title: "Book a Consultation", text: "Speak with our founder or investment team to understand our current projects and strategy." },
    { number: "02", title: "Choose Your Plan", text: "Select an investment tier that aligns with your financial goals and capital availability." },
    { number: "03", title: "We Manage Everything", text: "From development to property management, our professional team handles the heavy lifting." },
    { number: "04", title: "Receive Your Returns", text: "Enjoy bi-annual payouts directly to your account. Your capital is safe and productive." },
  ];

  return (
    <section id="process" className="section-padding bg-light-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-brand-teal">The Investor's Journey</h2>
          <p className="text-body-text max-w-2xl mx-auto">
            We've streamlined the investment process to be as seamless and transparent as possible.
          </p>
        </div>

        <div className="relative">
          {/* Progress Line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-brand-teal/10 hidden md:block"></div>

          <div className="space-y-12 md:space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="flex-1 text-center md:text-right">
                  {index % 2 === 0 ? (
                    <div className="md:pr-12">
                      <h3 className="text-3xl mb-4 text-brand-teal">{step.title}</h3>
                      <p className="text-body-text text-lg leading-relaxed">{step.text}</p>
                    </div>
                  ) : (
                    <div className="hidden md:block"></div>
                  )}
                </div>

                <div className="relative z-10 w-16 h-16 rounded-2xl orange-gradient flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-orange/20 shrink-0">
                  {step.number}
                </div>

                <div className="flex-1 text-center md:text-left">
                  {index % 2 === 1 ? (
                    <div className="md:pl-12 text-left">
                      <h3 className="text-3xl mb-4 text-brand-teal">{step.title}</h3>
                      <p className="text-body-text text-lg leading-relaxed">{step.text}</p>
                    </div>
                  ) : (
                    <div className="hidden md:block text-left"></div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
