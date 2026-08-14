import { useScrollReveal } from './hooks/useScrollReveal';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Events from './components/Events/Events';
import Achievements from './components/Achievements/Achievements';
import Team from './components/Team/Team';
import Footer from './components/Footer/Footer';

function App() {
  // Initialize scroll reveal animations
  useScrollReveal();

  return (
    <div className="antialiased selection:bg-orange selection:text-white">
      <div className="grain-overlay"></div>
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Events />
        <Achievements />
        <Team />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
