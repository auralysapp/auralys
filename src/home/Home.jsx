import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from './Hero';
import HowItWorks from './HowItWorks';
import Features from './Features';
import { Community, FinalCta, More, Space } from './Sections';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#F6F3FF] text-white selection:bg-[#7B3FE4]/30">
      <Navbar />

      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <Space />
        <Community />
        <More />
        <FinalCta />
      </main>

      <Footer />
    </div>
  );
}
