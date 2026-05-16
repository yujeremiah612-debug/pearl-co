import Hero from '../components/home/Hero';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-pearl-white">
      <Hero />

      {/* Intro Section */}
      <section className="py-40 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-5 space-y-12"
          >
            <div className="space-y-6">
              <span className="text-pearl-gold text-[10px] uppercase tracking-[0.6em] font-bold block mb-4">Our Philosophy</span>
              <h2 className="text-5xl xl:text-7xl font-serif text-pearl-ink leading-[1.1]">
                Mastery in <br /> 
                <span className="italic text-pearl-gold underline decoration-pearl-gold/20 underline-offset-[12px]">Every Detail</span>
              </h2>
            </div>
            <p className="text-pearl-ink/80 text-[11px] leading-loose max-w-md font-medium tracking-[0.05em] uppercase">
              Pearl Luxe is a dedicated sanctuary where artisanal precision meets contemporary artistic vision. We believe your ritual should be as unique as your anatomy.
            </p>
            <div className="pt-4">
              <Link 
                to="/our-story" 
                className="inline-flex items-center space-x-6 text-[10px] uppercase tracking-[0.4em] text-pearl-ink font-bold group"
              >
                <span>Discover The Heritage</span>
                <div className="w-16 h-0.5 bg-pearl-gold group-hover:w-24 transition-all duration-700"></div>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="lg:col-span-7 relative pl-12"
          >
            <div className="aspect-[1.2/1] rounded-[1rem] overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1604654894611-6973b376cbde?auto=format&fit=crop&q=80&w=1974" 
                alt="Luxury Nail Art" 
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-1000 scale-105 hover:scale-110"
              />
            </div>
            <div className="absolute -bottom-16 -left-0 w-64 h-64 bg-pearl-beige -z-0 rounded-[1rem] border border-pearl-gold/10"></div>
            <div className="absolute -bottom-10 -left-6 bg-white p-10 shadow-2xl z-20 border border-pearl-gold/5 hidden md:block">
              <div className="text-center space-y-1">
                <span className="block text-4xl font-serif text-pearl-ink italic leading-none">15k+</span>
                <span className="block text-[8px] uppercase tracking-[0.4em] text-pearl-gold font-bold">Curated Rituals</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-40 bg-pearl-ink text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10">
          <div className="flex flex-col lg:flex-row justify-between lg:items-end mb-24 gap-12">
            <div className="space-y-6">
              <span className="text-pearl-gold text-[10px] uppercase tracking-[0.6em] font-bold">Signature Rituals</span>
              <h2 className="text-4xl md:text-6xl font-serif text-pearl-beige italic leading-none">The Collections</h2>
            </div>
            <Link 
              to="/services" 
              className="flex items-center gap-6 group"
            >
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-pearl-beige group-hover:text-pearl-gold transition-colors">Explore All Collections</span>
              <div className="w-16 h-px bg-pearl-gold group-hover:w-24 transition-all duration-700"></div>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                id: '01',
                title: 'High-Art Manicures',
                image: 'https://images.unsplash.com/photo-1632345033839-0fce856997d1?auto=format&fit=crop&q=80&w=1000',
                desc: 'Precision shaping and bespoke artistic designs using sovereign premium formulations.',
                duration: '60 Minutes'
              },
              {
                id: '02',
                title: 'Organic Spa Pedicures',
                image: 'https://images.unsplash.com/photo-1519415510236-85591199360e?auto=format&fit=crop&q=80&w=1000',
                desc: 'Botanical infusions and reflexology ritual for ultimate cellular rejuvenation.',
                duration: '90 Minutes'
              },
              {
                id: '03',
                title: 'Luxe Skin Rituals',
                image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?auto=format&fit=crop&q=80&w=1000',
                desc: 'Advanced paraffin treatments and antioxidant masks for unparalleled refinement.',
                duration: '45 Minutes'
              }
            ].map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                className="group cursor-pointer relative"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-[0.5rem] mb-8 relative">
                   <img src={service.image} alt={service.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-110" />
                   <div className="absolute inset-0 bg-pearl-ink/40 group-hover:bg-transparent transition-colors duration-1000"></div>
                </div>
                <div className="space-y-4">
                  <span className="text-[10px] text-pearl-gold uppercase tracking-[0.5em] font-bold">{service.id}.</span>
                  <h3 className="font-serif text-3xl italic text-pearl-beige group-hover:text-pearl-gold transition-colors">{service.title}</h3>
                  <p className="text-[10px] text-pearl-beige/60 uppercase tracking-[0.3em] leading-loose font-medium">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-1 space-y-8">
              <span className="text-pearl-gold text-[0.7rem] uppercase tracking-[0.4em]">Voices of Praise</span>
              <h2 className="text-4xl md:text-5xl font-light leading-tight">What Our Honored Guests Say</h2>
              <p className="text-pearl-ink/60 text-[0.9rem] font-light leading-relaxed">
                Consistency, luxury, and care. Our clients share their experiences from the Pearl Luxe sanctuary.
              </p>
              <div className="flex space-x-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} className="fill-pearl-gold text-pearl-gold" />
                ))}
              </div>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  name: 'Isabella V.',
                  role: 'Regular Guest',
                  text: 'The attention to detail here is unparalleled. Every visit feels like a personalized art session for my nails.'
                },
                {
                  name: 'Sofia R.',
                  role: 'Fulfillment Specialist',
                  text: 'I have never felt more pampered. The organic apothecary products leave my skin so soft.'
                }
              ].map((t, i) => (
                <div key={i} className="bg-pearl-nude p-10 space-y-6 border border-pearl-beige shadow-sm hover:shadow-md transition-shadow duration-300">
                  <p className="text-[0.95rem] italic text-pearl-ink/80 leading-relaxed font-serif">
                    "{t.text}"
                  </p>
                  <div>
                    <span className="block text-[0.7rem] uppercase tracking-[0.2em] font-semibold text-pearl-ink">{t.name}</span>
                    <span className="block text-[0.6rem] uppercase tracking-[0.2em] text-pearl-gold">{t.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Booking CTA Banner */}
      <section className="py-32 bg-pearl-ink relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=2000" 
            alt="Spa Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6 space-y-10">
          <h2 className="text-white text-5xl md:text-7xl font-light leading-tight">
            Indulge in the <br /> 
            <span className="serif-italic border-b border-pearl-gold/40">Ultimate Refinement</span>
          </h2>
          <p className="text-white/60 text-[0.8rem] uppercase tracking-[0.4em] max-w-2xl mx-auto">
            Book your session today and discover why we are the city's preferred destination for luxury self-care.
          </p>
          <div className="pt-6">
            <Link 
              to="/book" 
              className="inline-block px-14 py-6 bg-pearl-gold text-white text-[0.8rem] uppercase tracking-[0.4em] hover:bg-white hover:text-pearl-ink transition-all duration-500 shadow-2xl"
            >
              Secure Your Reservation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
