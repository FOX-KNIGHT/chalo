import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Features } from '@/components/sections/Features';
import { DestinationsGrid } from '@/components/sections/DestinationsGrid';
import { SocialProof } from '@/components/sections/SocialProof';
import { Newsletter } from '@/components/sections/Newsletter';
import { Chatbot } from '@/components/features/Chatbot';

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
      <Chatbot />
    </main>
  );
}
