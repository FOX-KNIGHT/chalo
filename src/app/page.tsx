import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Features } from '@/components/sections/Features';
import { DestinationsGrid } from '@/components/sections/DestinationsGrid';
import { SocialProof } from '@/components/sections/SocialProof';
import { Newsletter } from '@/components/sections/Newsletter';
import { Bot } from 'lucide-react';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <DestinationsGrid />
      <SocialProof />
      <Newsletter />
      <Footer />

      {/* Future AI Assistant Floating Button */}
      <button
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          backgroundColor: 'var(--primary)',
          color: 'white',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-xl)',
          zIndex: 100,
          border: 'none',
          cursor: 'pointer'
        }}
        aria-label="AI Assistant"
      >
        <Bot size={32} />
      </button>
    </main>
  );
}
