import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X, Instagram, Facebook } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navLinks = [
  { name: 'Our Story', path: '/our-story' },
  { name: 'Service Menu', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Gift Cards', path: '/gift-cards' },
  { name: 'Client Feedback', path: '/feedback' },
  { name: 'Contact Us', path: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed w-full z-50 transition-all duration-500 py-6',
        isScrolled 
          ? 'bg-pearl-white/90 backdrop-blur-md py-4 shadow-sm border-b border-pearl-beige' 
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16 flex items-center">
        {/* Left Side Links */}
        <div className="hidden lg:flex flex-1 items-center gap-6 xl:gap-10 text-[9px] xl:text-[10px] uppercase tracking-[0.3em] font-bold text-pearl-ink">
          {navLinks.slice(0, 3).map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={cn(
                'hover:text-pearl-gold transition-colors underline-offset-8 decoration-pearl-gold/30 whitespace-nowrap',
                location.pathname === link.path ? 'underline' : 'hover:underline'
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Logo */}
        <Link to="/" className="flex flex-col items-center group px-8 scale-90 xl:scale-100 transition-transform">
          <span className="font-serif text-3xl italic tracking-tighter text-pearl-ink group-hover:text-pearl-gold transition-colors leading-none">
            Pearl <span className="text-pearl-gold group-hover:text-pearl-ink transition-colors">&</span> Co.
          </span>
          <span className="text-[7px] uppercase tracking-[0.5em] text-pearl-gold/60 mt-1 font-bold group-hover:text-pearl-ink transition-colors">Artisan Atelier</span>
        </Link>

        {/* Right Side Links */}
        <div className="hidden lg:flex flex-1 items-center justify-end gap-6 xl:gap-8">
          <div className="flex items-center gap-6 xl:gap-10 text-[9px] xl:text-[10px] uppercase tracking-[0.3em] font-bold text-pearl-ink">
            {navLinks.slice(3).map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={cn(
                  'hover:text-pearl-gold transition-colors underline-offset-8 decoration-pearl-gold/30 whitespace-nowrap',
                  location.pathname === link.path ? 'underline' : 'hover:underline'
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <Link
            to="/book"
            className="border-2 border-pearl-gold px-5 xl:px-8 py-3 text-[9px] xl:text-[10px] uppercase tracking-[0.4em] font-bold text-pearl-ink bg-white hover:bg-pearl-gold hover:text-white transition-all duration-700 shadow-2xl shadow-pearl-gold/10 whitespace-nowrap"
          >
            Reservations
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-pearl-ink hover:text-pearl-gold transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-pearl-white border-b border-pearl-beige overflow-hidden"
          >
            <div className="flex flex-col px-6 py-10 space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    'text-[0.8rem] uppercase tracking-[0.2em] font-sans text-center',
                    location.pathname === link.path ? 'text-pearl-gold' : 'text-pearl-ink'
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/book"
                className="w-full py-4 bg-pearl-gold text-white text-[0.8rem] uppercase tracking-[0.2em] font-sans text-center rounded-sm"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Book Appointment
              </Link>
              <div className="flex justify-center space-x-6 pt-6">
                <Instagram size={20} className="text-pearl-ink hover:text-pearl-gold cursor-pointer" />
                <Facebook size={20} className="text-pearl-ink hover:text-pearl-gold cursor-pointer" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
