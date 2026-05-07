import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/images/hero-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-brand-teal/80 via-brand-teal/40 to-light-bg"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-teal/20 border border-brand-teal/30 text-brand-teal text-sm font-bold mb-6">
              Lagos Real Estate Investment
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6 text-white">
              Turn Idle Capital Into <span className="text-brand-orange">Steady Rental Income</span>
            </h1>
            <p className="text-xl text-white/90 mb-10 leading-relaxed max-w-2xl">
              Roverbs Court is built to earn you bi-annual rental returns, even in average market conditions. Secure your future with professionally managed, high-yield assets.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.link/zdtji8"
                className="orange-gradient px-8 py-4 rounded-lg flex items-center justify-center gap-2 font-bold transition-all shadow-xl shadow-brand-orange/20"
              >
                Talk to the Founder <ArrowRight size={20} />
              </a>
              <a
                href="#process"
                className="bg-brand-teal/10 backdrop-blur-md px-8 py-4 rounded-lg flex items-center justify-center gap-2 font-bold hover:bg-brand-teal/20 transition-all border border-brand-teal/20 text-brand-teal"
              >
                <PlayCircle size={20} /> See How It Works
              </a>
            </div>
          </motion.div>

          {/* Trust Metric */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-16 flex items-center gap-8 border-t border-brand-teal/10 pt-8"
          >
            <div>
              <p className="text-3xl font-display font-bold text-brand-teal">₦100M+</p>
              <p className="text-sm text-brand-teal/60 uppercase tracking-widest">Capital Managed</p>
            </div>
            <div className="w-px h-12 bg-brand-teal/10"></div>
            <div>
              <p className="text-3xl font-display font-bold text-brand-teal">15%+</p>
              <p className="text-sm text-brand-teal/60 uppercase tracking-widest">Target Yield</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Gradient */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-teal/20 rounded-full blur-[120px]"></div>
    </section>
  );
};

export default Hero;
