
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
// Fix: Added CLINIC_WHATSAPP to the imports from '../constants'
import { CLINIC_NAME, CLINIC_PHONE, CLINIC_WHATSAPP } from '../constants';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/therapists', label: 'Therapists' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-brand-secondary">
      {/* Top Banner */}
      <div className="bg-brand-secondary text-white py-2 px-4 text-xs text-center md:text-sm">
        Need Help? Call Us: <a href={`tel:${CLINIC_PHONE}`} className="font-semibold">{CLINIC_PHONE}</a> | Clifton, Karachi
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-brand-primary rounded-clinic flex items-center justify-center text-white font-bold text-xl group-hover:scale-105 transition-transform">
              P
            </div>
            <span className="font-heading font-bold text-xl md:text-2xl text-brand-secondary leading-tight">
              Physio<span className="text-brand-primary">Care</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-brand-primary ${
                  location.pathname === link.path ? 'text-brand-primary' : 'text-gray-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/appointment"
              className="bg-brand-primary text-white px-6 py-2.5 rounded-clinic font-semibold text-sm hover:bg-brand-primary/90 transition-all hover:shadow-lg active:scale-95"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-600 focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-3 animate-in fade-in slide-in-from-top-4">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 font-medium text-lg ${
                  location.pathname === link.path ? 'text-brand-primary' : 'text-gray-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/appointment"
              onClick={() => setIsMenuOpen(false)}
              className="block w-full text-center bg-brand-primary text-white py-3 rounded-clinic font-bold"
            >
              Book Appointment
            </Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-brand-secondary text-white py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-heading font-bold text-xl mb-4">PhysioCare Karachi</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Providing world-class physiotherapy and chiropractic care in the heart of Karachi. Dedicated to restoring your health and mobility.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/services" className="hover:text-white transition-colors">Our Services</Link></li>
              <li><Link to="/therapists" className="hover:text-white transition-colors">Our Team</Link></li>
              <li><Link to="/appointment" className="hover:text-white transition-colors">Book Online</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Find Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <span className="text-brand-primary">📍</span>
                Plot 123, Block 4, Clifton, Karachi
              </li>
              <li className="flex items-center gap-2">
                <span className="text-brand-primary">📞</span>
                {CLINIC_PHONE}
              </li>
              <li className="flex items-center gap-2">
                <span className="text-brand-primary">📱</span>
                WhatsApp: {CLINIC_WHATSAPP}
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} {CLINIC_NAME}. All rights reserved. Registered Healthcare Provider in Sindh.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
