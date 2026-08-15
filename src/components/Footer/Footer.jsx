import { Link, useLocation } from 'react-router-dom';
import { Lightbulb } from 'lucide-react';

const Footer = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const navHref = (hash) => isHome ? `#${hash}` : `/#${hash}`;

  return (
    <footer className="bg-warm-gray pt-16 pb-8 border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4" style={{ color: 'inherit', textDecoration: 'none' }}>
              <Lightbulb className="w-6 h-6 text-orange" strokeWidth={1.5} />
              <span className="font-bold text-lg">IEDC</span>
            </Link>
            <p className="text-sm text-secondary mb-6">Fostering innovation and entrepreneurship on campus.</p>
            
            {/* Socials */}
            <div className="flex gap-4">
              <Link to="/twitter-not-found" className="text-secondary hover:text-orange transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </Link>
              <a href="https://www.linkedin.com/in/iedc-mtm-aa58a03b5" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-orange transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.751-.79-1.751-1.764s.785-1.764 1.751-1.764 1.751.79 1.751 1.764-.784 1.764-1.751 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href="https://www.instagram.com/iedcmtm/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-orange transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm text-secondary">
              <li><a href="https://www.mtmcasc.ac.in/" target="_blank" rel="noopener noreferrer" className="hover:text-orange transition-colors">College Website</a></li>
              <li><Link to="/privacy-policy" className="hover:text-orange transition-colors" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-orange transition-colors" style={{ color: 'inherit', textDecoration: 'none' }}>Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-2 text-sm text-secondary">
              <li><a href="mailto:iedcmtm@gmail.com" className="hover:text-orange transition-colors">iedcmtm@gmail.com</a></li>
              <li className="pt-2 leading-relaxed">IEDC club, MTM collage of art, Science and Commerce, Veliyancode</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-black/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-secondary font-medium">
          <p>&copy; {new Date().getFullYear()} IEDC College Chapter. All rights reserved.</p>
          <p>Designed & Built by <span className="text-orange">IEDC Tech Team</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
