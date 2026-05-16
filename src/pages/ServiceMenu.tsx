import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const categories = [
  {
    name: 'Artisan Manicures',
    services: [
      { name: 'Signature Gel Manicure', price: '65', time: '45 mins', desc: 'Precision dry manicure, strengthening gel base, and high-shine color finish.' },
      { name: 'Pearl Luxe Spa Manicure', price: '85', time: '60 mins', desc: 'Apothecary soak, sugar scrub, paraffin dip, and hand massage ritual.' },
      { name: 'Bespoke Nail Art', price: '25+', time: '15+ mins', desc: 'Hand-painted designs, minimal geometric lines, or custom character art.' },
      { name: 'Hard Gel Overlays', price: '95', time: '75 mins', desc: 'Maximum durability for natural nails without length extensions.' },
    ]
  },
  {
    name: 'Refinement Pedicures',
    services: [
      { name: 'Essence Pedicure', price: '75', time: '50 mins', desc: 'Sea salt soak, callus grooming, organic oil massage, and high-shine finish.' },
      { name: 'Velvet Milk Pedicure', price: '110', time: '75 mins', desc: 'Warm coconut milk soak, honey mask, and extended hot stone massage.' },
      { name: 'Charcoal Detox Ritual', price: '90', time: '60 mins', desc: 'Activated charcoal mask, mud wrap, and cooling menthol application.' },
    ]
  },
  {
    name: 'Luxe Enhancements',
    services: [
      { name: 'Deep Moisture Paraffin', price: '15', time: '+10 mins', desc: 'Medical-grade warm wax treatment for intense skin hydration.' },
      { name: 'Collagen Mask Infusion', price: '20', time: '+10 mins', desc: 'Youth-boosting collagen gloves/socks with essential nutrients.' },
      { name: 'IBX Treatment', price: '25', time: '+15 mins', desc: 'Professional nail repair system that strengthens from within.' },
    ]
  }
];

export default function ServiceMenu() {
  return (
    <div className="bg-pearl-white min-h-screen">
      {/* Header */}
      <section className="pt-48 pb-24 bg-pearl-beige px-16 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="text-pearl-gold text-[0.7rem] uppercase tracking-[0.5em] font-semibold">The Art of Self-Care</span>
          <h1 className="font-serif text-6xl md:text-8xl leading-tight text-pearl-ink">Service <span className="italic text-pearl-blush">Menu</span></h1>
          <p className="text-[0.75rem] text-pearl-ink/60 uppercase tracking-[0.3em] max-w-xl mx-auto leading-loose border-t border-pearl-gold/20 pt-6">
            A curated collection of treatments designed to rejuvenate your senses and refine your presence.
          </p>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-24 px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="space-y-12"
            >
              <h2 className="font-serif text-3xl italic border-b border-pearl-beige pb-6 text-pearl-ink">{cat.name}</h2>
              <div className="space-y-10">
                {cat.services.map((service) => (
                  <div key={service.name} className="group cursor-default">
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-pearl-ink group-hover:text-pearl-gold transition-colors duration-300">
                        {service.name}
                      </h3>
                      <div className="flex-grow border-b border-dotted border-pearl-gold/20 mx-4" />
                      <span className="text-pearl-gold font-serif text-xl italic">${service.price}</span>
                    </div>
                    <div className="flex justify-between items-center opacity-60">
                      <p className="text-[10px] font-light leading-relaxed max-w-[80%] uppercase tracking-widest">{service.desc}</p>
                      <span className="text-[9px] font-bold uppercase tracking-widest whitespace-nowrap text-pearl-gold">{service.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Note Section */}
      <section className="py-20 px-6 border-t border-pearl-beige">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <p className="text-[0.7rem] uppercase tracking-[0.4em] text-pearl-ink/40">
            * All services include personal consultation and sterile, high-grade tools. <br />
            * Prices are subject to change based on custom nail art complexity.
          </p>
          <Link
            to="/book"
            className="inline-block px-12 py-5 bg-pearl-gold text-white text-[0.8rem] uppercase tracking-[0.4em] hover:bg-pearl-ink transition-all duration-300"
          >
            Schedule Treatment
          </Link>
        </div>
      </section>
    </div>
  );
}
