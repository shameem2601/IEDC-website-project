import { useState, useEffect } from 'react';
import { Lightbulb } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      id="navbar"
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'shadow-sm' : ''
      }`}
      style={{
        background: scrolled ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0.6)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(0, 0, 0, 0.05)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <Lightbulb className="w-8 h-8 text-orange group-hover:scale-110 transition-transform" strokeWidth={1.5} />
          <span className="font-bold text-xl tracking-tight">IEDC</span>
        </a>

        <div className="hidden md:flex items-center gap-8 font-medium text-sm text-secondary">
          <a href="#about" className="nav-link hover:text-primary transition-colors">About</a>
          <a href="#events" className="nav-link hover:text-primary transition-colors">Events</a>
          <a href="#achievements" className="nav-link hover:text-primary transition-colors">Achievements</a>
          <a href="#team" className="nav-link hover:text-primary transition-colors">Team</a>
        </div>

        <a href="#events" className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[image:var(--background-image-gradient-signature)] rounded-full hover:scale-[1.02] transition-transform btn-glow">
          Join Community
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
