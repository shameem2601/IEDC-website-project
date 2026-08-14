import { useEffect, useRef, useState } from 'react';

const CountUp = ({ target, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);

  useEffect(() => {
    let hasCounted = false;
    
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasCounted) {
          hasCounted = true;
          let startTime = null;
          
          const step = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            
            // easeOutQuad
            const easeOutProgress = progress * (2 - progress);
            
            setCount(Math.floor(easeOutProgress * target));
            
            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setCount(target);
            }
          };
          
          window.requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={elementRef}>{count}{target > 10 ? '+' : ''}</span>;
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-warm-gray relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Empowering Creators</h2>
          <p className="text-secondary text-lg">We bridge the gap between academic learning and industry demands, fostering a culture of rapid prototyping, strategic thinking, and bold execution.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 reveal delay-100">
          {/* Stat Card 1 */}
          <div className="glass-card p-8 rounded-3xl text-center hover:-translate-y-1 transition-transform border border-transparent hover:border-orange/20">
            <div className="text-4xl md:text-5xl font-extrabold text-gradient mb-2">
              <CountUp target={500} />
            </div>
            <div className="text-sm font-semibold text-secondary uppercase tracking-wider">Active Members</div>
          </div>
          {/* Stat Card 2 */}
          <div className="glass-card p-8 rounded-3xl text-center hover:-translate-y-1 transition-transform border border-transparent hover:border-orange/20">
            <div className="text-4xl md:text-5xl font-extrabold text-gradient mb-2">
              <CountUp target={120} />
            </div>
            <div className="text-sm font-semibold text-secondary uppercase tracking-wider">Events Hosted</div>
          </div>
          {/* Stat Card 3 */}
          <div className="glass-card p-8 rounded-3xl text-center hover:-translate-y-1 transition-transform border border-transparent hover:border-orange/20">
            <div className="text-4xl md:text-5xl font-extrabold text-gradient mb-2">
              <CountUp target={45} />
            </div>
            <div className="text-sm font-semibold text-secondary uppercase tracking-wider">Startups Incubated</div>
          </div>
          {/* Stat Card 4 */}
          <div className="glass-card p-8 rounded-3xl text-center hover:-translate-y-1 transition-transform border border-transparent hover:border-orange/20">
            <div className="text-4xl md:text-5xl font-extrabold text-gradient mb-2">
              <CountUp target={8} />
            </div>
            <div className="text-sm font-semibold text-secondary uppercase tracking-wider">Years Active</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
