import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import SelectedWork from './components/SelectedWork';
import Process from './components/Process';
import WhyUs from './components/WhyUs';
import Packages from './components/Packages';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Marketplace from './components/Marketplace';

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState(null);

  return (
    <div className="min-h-screen bg-navy text-ivory flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded focus:bg-gold focus:text-navy focus:font-semibold focus:text-sm"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <Services />
        <SelectedWork />
        <Marketplace />
        <Process />
        <WhyUs />
        <Packages onSelectPackage={setSelectedPackage} />
        <Faq />
        <Contact selectedPackage={selectedPackage} />
      </main>

      <Footer />
    </div>
  );
}
