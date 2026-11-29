import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = ({ onWaitlistOpen }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  const toggleMobile = () => setMobileOpen((v) => !v);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Pages without a waitlist modal send the CTA straight to the app.
  const ctaProps = onWaitlistOpen
    ? { as: 'button', onClick: onWaitlistOpen, label: 'Get Early Access' }
    : { as: 'a', href: 'https://auralys.app', label: 'Open Auralys' };

 
const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: '/features' },
  { label: 'Contribute', href: '/contribute' },
  { label: 'Playground', href: '/playground' },
  { label: 'Story Kit', href: '/brand' },
];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 backdrop-blur-md border-b ${
        scrolled || mobileOpen ? 'bg-[#4B1F8F]/85 border-white/10 shadow-lg shadow-[#2A1352]/20' : 'bg-[#6738AA]/10 border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5" aria-label="Auralys home">
          <img src="/auralys-logo.svg" alt="" className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
          <span className="text-lg sm:text-xl font-bold tracking-tight">Auralys</span>
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/90">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          {ctaProps.as === 'button' ? (
            <button
              onClick={ctaProps.onClick}
              className="bg-white text-purple-600 px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-gray-100 transition-colors shadow-lg shadow-white/20"
            >
              {ctaProps.label}
            </button>
          ) : (
            <a
              href={ctaProps.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-purple-600 px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-gray-100 transition-colors shadow-lg shadow-white/20"
            >
              {ctaProps.label}
            </a>
          )}
        </div>

        {/* Mobile burger */}
        <button
          onClick={toggleMobile}
          className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 border-t border-white/10 ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ background: 'rgba(103,56,170,0.95)', backdropFilter: 'blur(12px)' }}
      >
        <div className="px-4 py-5 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-white/90 hover:text-white font-medium transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
          {ctaProps.as === 'button' ? (
            <button
              onClick={() => { setMobileOpen(false); ctaProps.onClick(); }}
              className="mt-2 w-full bg-white text-purple-700 py-3 rounded-full font-semibold text-sm hover:bg-purple-50 transition-colors"
            >
              {ctaProps.label}
            </button>
          ) : (
            <a
              href={ctaProps.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 w-full text-center bg-white text-purple-700 py-3 rounded-full font-semibold text-sm hover:bg-purple-50 transition-colors"
            >
              {ctaProps.label}
            </a>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
