import { Routes, Route } from 'react-router-dom';
import { useScrollReveal } from './hooks/useScrollReveal';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Events from './components/Events/Events';
import Achievements from './components/Achievements/Achievements';
import Team from './components/Team/Team';
import Footer from './components/Footer/Footer';
import MemberProfile from './components/Team/MemberProfile';
import PrivacyPolicy from './components/Legal/PrivacyPolicy';
import TermsConditions from './components/Legal/TermsConditions';
import NotFound from './components/NotFound/NotFound';

function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Events />
        <Achievements />
        <Team />
      </main>
      <Footer />
    </>
  );
}

function App() {
  // Initialize scroll reveal animations
  useScrollReveal();

  return (
    <div className="antialiased selection:bg-orange selection:text-white">
      <div className="grain-overlay"></div>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/member/:id" element={<MemberProfile />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsConditions />} />
        {/* Catch-all route for 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
