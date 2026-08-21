import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DirectAccessBanner } from './components/DirectAccessBanner';
import { LiveDemoShowcase } from './components/LiveDemoShowcase';
import { FeatureBento } from './components/FeatureBento';
import { VoiceCommandSection } from './components/VoiceCommandSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { CommunityManifesto } from './components/CommunityManifesto';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white font-['Outfit',sans-serif]">
      
      {/* Top Navbar */}
      <Navbar
        onOpenDemo={() => scrollToSection('demo')}
        onOpenContact={() => scrollToSection('contact')}
        activeSection={activeSection}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        
        {/* Hero Section */}
        <Hero
          onExploreDemo={() => scrollToSection('demo')}
          onExploreVoice={() => scrollToSection('voice-ai')}
        />

        {/* Official Direct Access Links & Instant Install Banner */}
        <DirectAccessBanner />

        {/* Live Interactive Simulator Showcase */}
        <LiveDemoShowcase />

        {/* Feature Bento Grid */}
        <FeatureBento />

        {/* Voice AI Command Spotlight ("Tito AI") */}
        <VoiceCommandSection
          onTestVoice={() => {
            scrollToSection('demo');
            // small timeout to switch tab if needed
            const tabBtn = document.getElementById('tab-ai-voice');
            if (tabBtn) tabBtn.click();
          }}
        />

        {/* Cloud & Offline Architecture Section */}
        <ArchitectureSection />

        {/* Community Manifesto & Dedication */}
        <CommunityManifesto />

        {/* Frequently Asked Questions */}
        <FaqSection />

        {/* Direct Contact & Support */}
        <ContactSection />

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}
