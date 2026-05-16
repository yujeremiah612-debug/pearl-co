import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Facebook, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-pearl-white min-h-screen">
      {/* Header */}
      <section className="pt-48 pb-24 bg-pearl-beige px-16 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="text-pearl-gold text-[0.7rem] uppercase tracking-[0.5em] font-semibold">Direct Access</span>
          <h1 className="font-serif text-6xl md:text-8xl leading-tight text-pearl-ink">Contact <span className="italic text-pearl-blush">Us</span></h1>
          <p className="text-[0.75rem] text-pearl-ink/60 uppercase tracking-[0.3em] max-w-xl mx-auto leading-loose border-t border-pearl-gold/20 pt-6">
            Reach out to our concierge team for reservations, special events, or bespoke inquiries.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-32 px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Contact Details */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-20"
          >
            <div className="space-y-12">
              <h2 className="font-serif text-4xl italic text-pearl-ink">Get In Touch</h2>
              <ul className="space-y-10">
                {[
                  { icon: MapPin, title: 'Sanctuary Location', info: '123 Luxury Lane, Beverly Hills' },
                  { icon: Phone, title: 'Concierge Desk', info: '(555) 123-4567' },
                  { icon: Mail, title: 'Electronic Inquiries', info: 'concierge@pearlluxe.com' },
                  { icon: Clock, title: 'Aperture', info: 'Mon - Fri: 10AM - 8PM | Sat: 9AM - 7PM' },
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-6 group">
                    <div className="w-12 h-12 rounded-full border border-pearl-gold/20 flex items-center justify-center text-pearl-gold shrink-0 group-hover:bg-pearl-gold group-hover:text-white transition-all duration-500">
                      <item.icon size={18} />
                    </div>
                    <div className="space-y-2">
                      <span className="block text-[10px] uppercase tracking-[0.4em] font-bold text-pearl-gold">{item.title}</span>
                      <span className="block text-[11px] uppercase tracking-[0.2em] text-pearl-ink leading-relaxed font-medium">{item.info}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-10">
              <h2 className="font-serif text-4xl italic text-pearl-ink">Social Connection</h2>
              <div className="flex flex-wrap gap-8">
                <div className="group flex items-center space-x-4 cursor-pointer">
                  <div className="w-14 h-14 border border-pearl-beige rounded-full flex items-center justify-center group-hover:bg-pearl-ink group-hover:text-white transition-all duration-500">
                    <Instagram size={20} />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.4em] text-pearl-ink font-bold group-hover:text-pearl-gold transition-colors">Instagram</span>
                </div>
                <div className="group flex items-center space-x-4 cursor-pointer">
                  <div className="w-14 h-14 border border-pearl-beige rounded-full flex items-center justify-center group-hover:bg-pearl-ink group-hover:text-white transition-all duration-500">
                    <Facebook size={20} />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.4em] text-pearl-ink font-bold group-hover:text-pearl-gold transition-colors">Facebook</span>
                </div>
              </div>
            </div>
            
            {/* Map Placeholder */}
            <div className="aspect-video bg-pearl-beige rounded-[1rem] overflow-hidden grayscale relative group cursor-pointer border-[10px] border-white shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000" 
                className="w-full h-full object-cover opacity-30"
                alt="Map Background"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="px-10 py-4 bg-white/95 backdrop-blur-sm border border-pearl-gold/20 text-[10px] uppercase tracking-[0.4em] font-bold shadow-2xl group-hover:bg-pearl-gold group-hover:text-white transition-all duration-500">
                   Locate Us
                 </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white shadow-2xl border border-pearl-gold/5 p-12 md:p-20 rounded-[1rem] flex flex-col relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 bg-pearl-gold h-full"></div>
            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="font-serif text-5xl italic text-pearl-ink">Send An Inquiry</h2>
                <p className="text-[10px] text-pearl-ink/40 uppercase tracking-[0.4em] leading-loose italic">
                  Allow up to 24 hours for a response.
                </p>
              </div>

              <form className="space-y-10">
                <div className="grid grid-cols-1 gap-10">
                   <div className="space-y-3 relative group">
                     <label className="text-[9px] uppercase tracking-[0.4em] text-pearl-gold font-bold pl-1">Full Identity</label>
                     <input type="text" className="w-full bg-pearl-beige/30 border-b border-pearl-beige px-2 py-4 text-[11px] uppercase tracking-[0.2em] focus:outline-none focus:border-pearl-gold transition-colors font-medium" placeholder="E.G. JULIAN VANCE" />
                   </div>
                   <div className="space-y-3">
                     <label className="text-[9px] uppercase tracking-[0.4em] text-pearl-gold font-bold pl-1">Digital Address</label>
                     <input type="email" className="w-full bg-pearl-beige/30 border-b border-pearl-beige px-2 py-4 text-[11px] uppercase tracking-[0.2em] focus:outline-none focus:border-pearl-gold transition-colors font-medium" placeholder="YOU@EXAMPLE.COM" />
                   </div>
                </div>

                <div className="space-y-3">
                   <label className="text-[9px] uppercase tracking-[0.4em] text-pearl-gold font-bold pl-1">Nature of Inquiry</label>
                   <select className="w-full bg-pearl-beige/30 border-b border-pearl-beige px-2 py-4 text-[11px] uppercase tracking-[0.2em] focus:outline-none focus:border-pearl-gold transition-colors appearance-none font-medium">
                     <option>GENERAL INQUIRY</option>
                     <option>WEDDING & EVENTS</option>
                     <option>CAREER OPPORTUNITY</option>
                     <option>CANCELLATION REQUEST</option>
                   </select>
                </div>

                <div className="space-y-3">
                   <label className="text-[9px] uppercase tracking-[0.4em] text-pearl-gold font-bold pl-1">Bespoke Message</label>
                   <textarea rows={5} className="w-full bg-pearl-beige/30 border-b border-pearl-beige px-2 py-4 text-[11px] uppercase tracking-[0.2em] focus:outline-none focus:border-pearl-gold transition-colors resize-none font-medium" placeholder="HOW MAY WE ASSIST YOU?"></textarea>
                </div>

                <button type="submit" className="w-full py-6 bg-pearl-ink text-white text-[10px] uppercase tracking-[0.5em] font-bold hover:bg-pearl-gold transition-all duration-500 shadow-2xl relative group overflow-hidden">
                  <span className="relative z-10">Dispatch Message</span>
                  <div className="absolute inset-0 bg-pearl-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
