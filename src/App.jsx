import React from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowYouEarn from './components/HowYouEarn';
import Projects from './components/Projects';
import Returns from './components/Returns';
import Process from './components/Process';
import TrustSignals from './components/TrustSignals';
import Footer from './components/Footer';

function App() {
  return (
    <HelmetProvider>
      <div className="min-h-screen bg-dark-bg selection:bg-brand-gold selection:text-black">
        <Helmet>
          <title>Roverbs24 | Real Estate Investment for Rental Income in Lagos</title>
          <meta name="description" content="Invest in Lagos real estate and earn bi-annual rental income with Roverbs Court by Roverbs24. Verified projects, transparent returns." />
          <meta property="og:title" content="Roverbs24 | Real Estate Investment for Rental Income in Lagos" />
          <meta property="og:description" content="Earn passive bi-annual rental income through premium Lagos real estate investments." />
          <meta property="og:type" content="website" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Outfit:wght@600;700;800&display=swap" rel="stylesheet" />
        </Helmet>

        <Navbar />
        
        <main>
          <Hero />
          <HowYouEarn />
          <Projects />
          <Returns />
          <Process />
          <TrustSignals />
        </main>

        <Footer />
      </div>
    </HelmetProvider>
  );
}

export default App;
