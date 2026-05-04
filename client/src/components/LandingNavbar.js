import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const LandingNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleViewProducts = () => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/shop');
    } else {
      navigate('/login');
    }
  };

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Products', href: '#products' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-3 group"
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
              isScrolled 
                ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white' 
                : 'bg-white/20 backdrop-blur-sm text-white border border-white/30'
            } group-hover:scale-105`}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h1 className={`text-2xl font-bold transition-colors duration-300 ${
              isScrolled ? 'text-secondary-800' : 'text-white'
            }`}>
              Mini Shop
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-medium transition-colors duration-200 hover:scale-105 transform ${
                  isScrolled 
                    ? 'text-secondary-700 hover:text-primary-600' 
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link 
              to="/login"
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                isScrolled
                  ? 'text-secondary-700 hover:text-primary-600 border border-secondary-300 hover:border-primary-500'
                  : 'text-white/90 hover:text-white border border-white/30 hover:border-white'
              }`}
            >
              Sign In
            </Link>
            <button
              onClick={handleViewProducts}
              className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all duration-200"
            >
              Shop Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors duration-200 ${
              isScrolled
                ? 'text-secondary-700 hover:bg-secondary-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? 'max-h-64' : 'max-h-0'
        }`}>
          <div className={`py-4 space-y-4 ${
            isScrolled ? 'bg-white' : 'bg-gradient-to-r from-primary-600/90 to-accent-600/90 backdrop-blur-md'
          } rounded-lg mt-2`}>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2 font-medium transition-colors duration-200 ${
                  isScrolled
                    ? 'text-secondary-700 hover:text-primary-600 hover:bg-primary-50'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="flex flex-col space-y-2 px-4 pt-2 border-t ${
              isScrolled ? 'border-secondary-200' : 'border-white/20'
            }">
              <Link 
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2 rounded-lg font-medium text-center transition-all duration-200 ${
                  isScrolled
                    ? 'text-secondary-700 border border-secondary-300 hover:border-primary-500 hover:text-primary-600'
                    : 'text-white/90 border border-white/30 hover:border-white hover:text-white'
                }`}
              >
                Sign In
              </Link>
              <button
                onClick={() => {
                  handleViewProducts();
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200"
              >
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default LandingNavbar;
