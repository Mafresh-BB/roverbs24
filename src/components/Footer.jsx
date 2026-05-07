import React from 'react';
import { Instagram, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="section-padding bg-brand-teal border-t border-white/5 pb-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-5xl md:text-6xl font-bold mb-8 text-white">Ready to Put Your Capital to Work?</h2>
            <p className="text-xl text-white/60 mb-10 leading-relaxed">
              Join a community of savvy investors earning consistent returns from the Lagos real estate market. Let's build your passive income stream together.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.link/zdtji8"
                className="orange-gradient px-10 py-5 rounded-lg flex items-center justify-center gap-3 font-bold text-lg transition-all shadow-xl shadow-black/20"
              >
                Message the Founder <Send size={20} />
              </a>
              <a
                href="https://instagram.com/roverbs24"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 border border-white/10 px-10 py-5 rounded-lg flex items-center justify-center gap-3 font-bold text-lg hover:bg-white/10 transition-all text-white"
              >
                <Instagram size={20} /> @roverbs24
              </a>
            </div>
          </div>

          <div className="hidden md:block relative">
            <div className="absolute inset-0 bg-white/5 blur-[100px] opacity-20 rounded-full"></div>
            <div className="relative z-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-10 shadow-2xl">
              <p className="text-brand-orange font-bold mb-4 uppercase tracking-widest text-sm text-center">Contact Info</p>
              <div className="space-y-6 text-center">
                <div>
                  <p className="text-white/40 text-xs uppercase mb-1">WhatsApp</p>
                  <p className="text-2xl font-display text-white">+234 906 915 1714</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase mb-1">Location</p>
                  <p className="text-2xl font-display text-white">Obanikoro, Lagos State</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-10 border-t border-white/10">
          <div className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center text-brand-teal font-bold text-xl">R</div>
            <p className="text-2xl font-display font-bold text-white">
              Roverbs<span className="text-brand-orange">24</span>
            </p>
          </div>
          <div className="text-white/30 text-sm text-center md:text-right">
            <p>© {new Date().getFullYear()} Roverbs24. All rights reserved.</p>
            <p className="mt-1">Real Estate Investment for Passive Income in Lagos.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
