import { useEffect } from 'react';
import Footer from '../Footer/Footer';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="pt-32 pb-24 bg-warm-gray min-h-[calc(100vh-300px)]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="glass-card p-10 md:p-14 rounded-3xl">
            <h1 className="text-4xl font-bold mb-8 text-primary">Privacy Policy</h1>
            
            <div className="space-y-6 text-secondary leading-relaxed">
              <p><strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
              
              <section>
                <h2 className="text-2xl font-semibold text-primary mt-8 mb-4">1. Information We Collect</h2>
                <p>We collect information you provide directly to us when you apply for membership, register for events, or contact us. This may include your name, email address, phone number, and academic details.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mt-8 mb-4">2. How We Use Your Information</h2>
                <p>We use the information we collect to:</p>
                <ul className="list-disc pl-5 mt-2 space-y-2">
                  <li>Process your membership and event registrations.</li>
                  <li>Send you updates, newsletters, and event notifications.</li>
                  <li>Improve our programs and website functionality.</li>
                  <li>Respond to your inquiries and support requests.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mt-8 mb-4">3. Data Security</h2>
                <p>We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mt-8 mb-4">4. Sharing of Information</h2>
                <p>We do not sell, trade, or rent your personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our partners and trusted affiliates.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mt-8 mb-4">5. Contact Us</h2>
                <p>If you have any questions about this Privacy Policy, please contact us at iedcmtm@gmail.com.</p>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
