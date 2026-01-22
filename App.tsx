
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Differentiators from './components/Differentiators';
import SocialProof from './components/SocialProof';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import BookingModal from './components/BookingModal';
import CameraAnalysisModal from './components/CameraAnalysisModal';
import ProtocolDetailsModal from './components/ProtocolDetailsModal';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);
  const [isProtocolModalOpen, setIsProtocolModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const openBooking = () => setIsBookingModalOpen(true);
  const closeBooking = () => setIsBookingModalOpen(false);
  
  const openAnalysis = () => setIsAnalysisModalOpen(true);
  const closeAnalysis = () => setIsAnalysisModalOpen(false);

  const openProtocol = () => setIsProtocolModalOpen(true);
  const closeProtocol = () => setIsProtocolModalOpen(false);

  return (
    <div className="relative overflow-x-hidden selection:bg-dry-rose selection:text-white">
      <Header 
        scrolled={scrolled} 
        isMenuOpen={isMenuOpen} 
        toggleMenu={toggleMenu} 
        openBooking={openBooking} 
      />
      
      <main>
        <Hero openBooking={openBooking} openAnalysis={openAnalysis} />
        <Services openProtocolDetails={openProtocol} />
        <Differentiators />
        <SocialProof />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
      
      {isBookingModalOpen && (
        <BookingModal isOpen={isBookingModalOpen} onClose={closeBooking} />
      )}

      {isAnalysisModalOpen && (
        <CameraAnalysisModal isOpen={isAnalysisModalOpen} onClose={closeAnalysis} />
      )}

      {isProtocolModalOpen && (
        <ProtocolDetailsModal 
          isOpen={isProtocolModalOpen} 
          onClose={closeProtocol} 
          onBook={openBooking}
        />
      )}
    </div>
  );
};

export default App;
