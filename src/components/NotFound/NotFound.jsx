import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Footer from '../Footer/Footer';

const NotFound = () => {
  return (
    <>
      <div className="min-h-screen pt-32 pb-24 bg-warm-gray flex flex-col justify-center relative overflow-hidden">
        {/* Ambient blobs */}
        <div className="blob bg-orange w-80 h-80 rounded-full" style={{ top: '10%', right: '-5%' }} />
        <div className="blob bg-yellow w-96 h-96 rounded-full" style={{ bottom: '10%', left: '-8%' }} />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative text-center z-10">
          <div className="glass-card p-12 md:p-24 rounded-3xl max-w-3xl mx-auto border-orange/10 border">
            <h1 className="text-8xl md:text-9xl font-extrabold text-gradient mb-4">404</h1>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-primary">Error 404. Page conden't found</h2>
            <p className="text-secondary text-lg mb-10 max-w-lg mx-auto">
              Oops! Looks like you've wandered into uncharted territory. The page you're looking for doesn't exist or has been moved.
            </p>
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white bg-[image:var(--background-image-gradient-signature)] rounded-full hover:scale-[1.02] transition-transform btn-glow shadow-md shadow-orange/20"
            >
              <ArrowLeft size={18} strokeWidth={2.5} />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default NotFound;
