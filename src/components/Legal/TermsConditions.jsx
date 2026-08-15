import { useEffect } from 'react';
import Footer from '../Footer/Footer';

const TermsConditions = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="pt-32 pb-24 bg-warm-gray min-h-[calc(100vh-300px)]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="glass-card p-10 md:p-14 rounded-3xl">
            <h1 className="text-4xl font-bold mb-8 text-primary">Terms & Conditions</h1>
            
            <div className="space-y-6 text-secondary leading-relaxed">
              <p><strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
              
              <section>
                <h2 className="text-2xl font-semibold text-primary mt-8 mb-4">1. Acceptance of Terms</h2>
                <p>By accessing and using the IEDC website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using this website's particular services, you shall be subject to any posted guidelines or rules applicable to such services.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mt-8 mb-4">2. Description of Service</h2>
                <p>The IEDC website provides users with access to information about our programs, events, member profiles, and resources for innovation and entrepreneurship. You understand and agree that the service is provided "AS-IS".</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mt-8 mb-4">3. Member Conduct</h2>
                <p>You agree to use the website only for lawful purposes. You agree not to take any action that might compromise the security of the site, render the site inaccessible to others, or otherwise cause damage to the site or its content.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mt-8 mb-4">4. Intellectual Property</h2>
                <p>All content included on this site, such as text, graphics, logos, button icons, images, and software, is the property of IEDC or its content suppliers and protected by intellectual property laws.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mt-8 mb-4">5. Modifications to Terms</h2>
                <p>IEDC reserves the right to change these conditions from time to time as it sees fit and your continued use of the site will signify your acceptance of any adjustment to these terms.</p>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default TermsConditions;
