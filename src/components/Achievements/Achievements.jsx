import { Trophy, Star } from 'lucide-react';
import { achievements } from '../../data/content';

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 bg-[#FEF3C7] relative overflow-hidden">
      {/* Abstract Graph Background */}
      <svg className="absolute right-0 bottom-0 text-yellow opacity-20 w-[800px] h-auto" viewBox="0 0 800 400" fill="none" stroke="currentColor">
        <path strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" d="M0 400 L200 250 L400 300 L600 100 L800 150"></path>
        <path strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" d="M0 400 L200 300 L400 350 L600 200 L800 50" opacity="0.5"></path>
      </svg>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Our Milestones</h2>
          <p className="text-lg text-secondary">Key moments in our journey of fostering innovation and entrepreneurship on campus.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 reveal delay-200">
          {achievements.map((item) => (
            <div key={item.id} className="glass-card p-8 rounded-3xl relative overflow-hidden group hover:-translate-y-1 transition-transform">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-orange">
                  <Trophy className="w-5 h-5" strokeWidth={2} />
                </div>
                <span className="text-sm font-bold text-orange">{item.year}</span>
              </div>
              <h4 className="font-bold text-lg mb-2">{item.title}</h4>
              <p className="text-sm text-secondary">{item.description}</p>
              <div className="h-1 w-0 bg-[image:var(--background-image-gradient-signature)] absolute bottom-0 left-0 group-hover:w-full transition-all duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
