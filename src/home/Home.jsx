import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WaitlistModal from '../components/WaitlistModal';
import Hero from './Hero';
import HowItWorks from './HowItWorks';
import Features from './Features';
import { Community, FinalCta, More, Space } from './Sections';

export default function Home() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const openWaitlist = () => setWaitlistOpen(true);

  return (
    <div className="relative min-h-screen bg-[#F6F3FF] text-white selection:bg-[#7B3FE4]/30">
      <Navbar onWaitlistOpen={openWaitlist} />

      <main>
        <Hero onWaitlistOpen={openWaitlist} />
        <HowItWorks />
        <Features />
        <Space />
        <Community />
        <More />
        <FinalCta onWaitlistOpen={openWaitlist} />
      </main>

      <Footer />

      <WaitlistModal isOpen={waitlistOpen} onClose={() => setWaitlistOpen(false)} />
    </div>
  );
}
