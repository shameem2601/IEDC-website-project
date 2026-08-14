import { Trophy, CircleDollarSign } from 'lucide-react';

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 bg-[#FEF3C7] relative overflow-hidden">
      {/* Abstract Graph Background */}
      <svg className="absolute right-0 bottom-0 text-yellow opacity-20 w-[800px] h-auto" viewBox="0 0 800 400" fill="none" stroke="currentColor">
        <path strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" d="M0 400 L200 250 L400 300 L600 100 L800 150"></path>
        <path strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" d="M0 400 L200 300 L400 350 L600 200 L800 50" opacity="0.5"></path>
      </svg>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="reveal">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6">A Legacy of <br/>Execution.</h2>
            <p className="text-lg text-secondary mb-8">We don't just talk about ideas. Our members consistently build award-winning products and secure real funding.</p>
            
            <ul className="space-y-6">
              <li className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-orange">
                  <Trophy className="w-5 h-5" strokeWidth={2} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">National Hackathon Winners</h4>
                  <p className="text-sm text-secondary">Secured 1st place at Smart India Hackathon 2025.</p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-orange">
                  <CircleDollarSign className="w-5 h-5" strokeWidth={2} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">$250k+ Seed Funding</h4>
                  <p className="text-sm text-secondary">Raised by 3 campus startups in the last academic year.</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div className="grid grid-cols-2 gap-4 reveal delay-200">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Team collaborating" className="rounded-3xl object-cover h-64 w-full shadow-lg" />
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Pitching" className="rounded-3xl object-cover h-64 w-full shadow-lg mt-8" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
