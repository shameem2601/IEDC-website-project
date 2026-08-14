import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <header className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Ambient Background Blobs */}
      <div className="blob bg-orange w-96 h-96 rounded-full top-20 -left-20"></div>
      <div className="blob bg-yellow w-[30rem] h-[30rem] rounded-full bottom-0 -right-10 anim-delay-2000"></div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 reveal">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange/30 bg-orange/5 text-orange text-sm font-semibold mb-8">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
          Igniting Innovation on Campus
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-primary leading-[1.1] mb-6">
          Where Ideas Become <span className="text-gradient">Ventures.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-secondary mb-10 max-w-2xl mx-auto leading-relaxed">
          The Innovation & Entrepreneurship Development Centre is your launchpad. We provide the network, mentorship, and resources to turn your dorm-room concepts into scalable realities.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#events" className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-white bg-[image:var(--background-image-gradient-signature)] rounded-full hover:scale-[1.02] transition-transform btn-glow flex items-center justify-center gap-2">
            Explore Events
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </a>
          <a href="#team" className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-primary border-2 border-primary/10 hover:border-primary/30 rounded-full hover:bg-white/50 transition-all">
            Meet the Team
          </a>
        </div>
      </div>
    </header>
  );
};

export default Hero;
