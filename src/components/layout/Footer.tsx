import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-pearl-beige pt-20 pb-10 relative overflow-hidden">
      {/* Decorative text */}
      <div className="absolute bottom-4 right-8 opacity-40">
        <p className="text-[10px] tracking-widest font-serif italic text-pearl-ink underline decoration-pearl-gold/30">Luxury defined by detail.</p>
      </div>

      <div className="max-w-7xl mx-auto px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex flex-col group">
              <span className="font-serif text-3xl italic tracking-tight text-pearl-ink">
                Pearl <span className="text-pearl-gold">&</span> Co.
              </span>
            </Link>
            <p className="text-[10px] text-pearl-ink/60 leading-relaxed max-w-xs uppercase tracking-[0.3em] font-medium">
              A sanctuary of elegance and refinement. We elevate your beauty experience through artisanal nail care and premium spa treatments.
            </p>
            <div className="flex space-x-4">
              <div className="w-8 h-8 rounded-full border border-pearl-gold flex items-center justify-center text-pearl-gold hover:bg-pearl-gold hover:text-white transition-all duration-300 cursor-pointer">
                <Instagram size={14} />
              </div>
              <div className="w-8 h-8 rounded-full border border-pearl-gold flex items-center justify-center text-pearl-gold hover:bg-pearl-gold hover:text-white transition-all duration-300 cursor-pointer">
                <Facebook size={14} />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-pearl-gold">
              Sanctuary
            </h4>
            <ul className="space-y-4">
              {[
                { name: 'Home', path: '/' },
                { name: 'Our Story', path: '/our-story' },
                { name: 'Service Menu', path: '/services' },
                { name: 'Gallery', path: '/gallery' },
                { name: 'Gift Cards', path: '/gift-cards' },
                { name: 'Client Feedback', path: '/feedback' },
                { name: 'Contact Us', path: '/contact' },
                { name: 'Book Appointment', path: '/book' },
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path}
                    className="text-[10px] uppercase tracking-[0.2em] text-pearl-ink/70 hover:text-pearl-gold transition-colors font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div className="space-y-6">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-pearl-gold">
              Connect
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-pearl-ink/70">
                <MapPin size={16} className="text-pearl-gold shrink-0" />
                <span className="text-[10px] uppercase tracking-[0.2em] font-medium leading-relaxed">
                  123 Luxury Lane, <br /> Beverly Hills, CA 90210
                </span>
              </li>
              <li className="flex items-center space-x-3 text-pearl-ink/70">
                <Phone size={16} className="text-pearl-gold shrink-0" />
                <span className="text-[10px] uppercase tracking-[0.2em] font-medium">
                  (555) 123-4567
                </span>
              </li>
              <li className="flex items-center space-x-3 text-pearl-ink/70">
                <Mail size={16} className="text-pearl-gold shrink-0" />
                <span className="text-[10px] uppercase tracking-[0.2em] font-medium">
                  concierge@pearlluxe.com
                </span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-6">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-pearl-gold">
              Aperture
            </h4>
            <ul className="space-y-4">
              {[
                { day: 'Mon - Fri', time: '10:00 AM - 08:00 PM' },
                { day: 'Saturday', time: '09:00 AM - 07:00 PM' },
                { day: 'Sunday', time: '11:00 AM - 06:00 PM' },
              ].map((item) => (
                <li key={item.day} className="flex justify-between text-pearl-ink/70 border-b border-pearl-ink/5 pb-2">
                  <span className="text-[10px] uppercase tracking-[0.15em] font-medium">{item.day}</span>
                  <span className="text-[10px] uppercase tracking-[0.15em] font-medium text-pearl-gold">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-pearl-gold/10 pt-10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[9px] uppercase tracking-[0.3em] font-medium text-pearl-ink/40">
          <p>
            © {new Date().getFullYear()} Pearl Luxe Nail Bar. Built with Meticulous Artistry.
          </p>
          <div className="flex space-x-8">
            <Link to="#" className="hover:text-pearl-gold">Privacy</Link>
            <Link to="#" className="hover:text-pearl-gold">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
