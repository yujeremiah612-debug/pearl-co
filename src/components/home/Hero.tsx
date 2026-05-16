import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center px-16 bg-pearl-white overflow-hidden">
      {/* Vertical Text Accent */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 rotate-180 hidden lg:block" style={{ writingMode: 'vertical-rl' }}>
        <span className="text-[10px] uppercase tracking-[0.4em] text-pearl-ink opacity-40">ESTABLISHED MMXXIV</span>
      </div>

      <div className="relative z-10 w-full lg:w-1/2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          className="space-y-6"
        >
          <span className="text-pearl-gold text-[13px] uppercase tracking-[0.3em] font-semibold block">
            Luxury Nail Atelier
          </span>
          <h1 className="font-serif text-7xl md:text-8xl leading-[0.9] tracking-tighter text-pearl-ink">
            Curating <br />
            <span className="italic text-pearl-blush">Radiance.</span>
          </h1>
          
          <p className="max-w-md text-sm leading-relaxed text-pearl-ink/70 border-l-2 border-pearl-nude pl-6 font-light">
            An elevated sanctuary where meticulous artistry meets Parisian sophistication. Experience the pinnacle of boutique nail care in the heart of the city.
          </p>

          <div className="flex gap-4 pt-4">
            <Link
              to="/services"
              className="bg-pearl-ink text-white px-8 py-4 text-[11px] uppercase tracking-widest hover:bg-pearl-gold transition-colors duration-300"
            >
              View Menu
            </Link>
            <Link
              to="/our-story"
              className="bg-pearl-nude text-pearl-ink px-8 py-4 text-[11px] uppercase tracking-widest hover:bg-pearl-beige transition-colors duration-300"
            >
              Our Story
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Image Composition */}
      <div className="hidden lg:flex w-1/2 h-full items-center justify-center relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="w-[320px] h-[440px] bg-pearl-beige rounded-t-full relative overflow-hidden shadow-2xl z-10 border-[12px] border-white"
        >
          <img 
            src="https://images.unsplash.com/photo-1629191094320-cd0aad3ed81d?auto=format&fit=crop&q=80&w=2070" 
            alt="Modern Muse" 
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full text-center">
             <span className="font-serif italic text-white text-xl drop-shadow-md">Modern Muse</span>
          </div>
        </motion.div>
        {/* Abstract shapes */}
        <div className="absolute -right-4 top-20 w-48 h-48 bg-pearl-nude rounded-full blur-3xl opacity-60"></div>
        <div className="absolute -bottom-10 left-10 w-64 h-64 border border-pearl-gold/30 rounded-full"></div>
      </div>
    </section>
  );
}
