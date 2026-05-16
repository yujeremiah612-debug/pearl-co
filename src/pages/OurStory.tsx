import { motion } from 'motion/react';

export default function OurStory() {
  return (
    <div className="bg-pearl-white min-h-screen">
      {/* Header */}
      <section className="pt-48 pb-24 px-16 bg-pearl-beige text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="text-pearl-gold text-[0.7rem] uppercase tracking-[0.5em] font-semibold">The Heritage</span>
          <h1 className="font-serif text-6xl md:text-8xl leading-tight text-pearl-ink">Our <span className="italic text-pearl-blush">Legacy</span></h1>
          <div className="w-24 h-px bg-pearl-gold mx-auto mt-8"></div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-40 px-6 lg:px-16 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Section 1: The vision */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-32 items-center mb-60">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="lg:col-span-5 space-y-12"
            >
              <div className="space-y-6">
                <span className="text-pearl-gold text-[10px] uppercase tracking-atelier font-bold">The Vision</span>
                <h2 className="text-5xl xl:text-7xl font-serif text-pearl-ink leading-[1.1] italic underline decoration-pearl-gold/10 underline-offset-[16px]">Bespoke <br />Artistry</h2>
              </div>
              <p className="text-[11px] text-pearl-ink/80 leading-loose font-medium tracking-[0.05em] uppercase">
                Founded by Elena Vance in 2012, Pearl Luxe was established to redefine the service of beauty as a curated ritual of self-expression.
              </p>
              <p className="text-[10px] text-pearl-ink/60 leading-loose font-medium tracking-ritual uppercase">
                We believe that true luxury lies in the unseen details. Every element of our sanctuary—from the architectural acoustics to the botanical curation—is calibrated for profound tranquility.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="lg:col-span-7 relative"
            >
              <div className="aspect-square rounded-[1rem] overflow-hidden shadow-2xl border-[20px] border-pearl-beige relative z-10 group">
                <img 
                  src="https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=2000" 
                  alt="Founder at work" 
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-pearl-ink/10 group-hover:bg-transparent transition-colors duration-1000"></div>
              </div>
              <div className="absolute -top-10 -right-10 w-80 h-80 bg-pearl-gold/5 rounded-full blur-3xl -z-0"></div>
            </motion.div>
          </div>

          {/* Section 2: Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-40">
            {[
              { title: 'Purity Standard', desc: 'Medical-grade sterilization and premium non-toxic botanical formulations.' },
              { title: 'The Artist Guild', desc: 'Master artisans trained in advanced global techniques and contemporary vision.' },
              { title: 'Bespoke Ritual', desc: 'Tailored sensory experiences customized to your unique style and anatomy.' },
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="bg-pearl-white border border-pearl-gold/10 p-12 space-y-8 group hover:bg-pearl-beige transition-colors duration-500"
              >
                <div className="font-serif text-5xl italic text-pearl-gold/30 group-hover:text-pearl-gold transition-colors">
                  0{i + 1}
                </div>
                <div className="space-y-4">
                  <h3 className="text-[12px] font-bold tracking-[0.3em] text-pearl-ink uppercase">{value.title}</h3>
                  <p className="text-[10px] text-pearl-ink/60 leading-loose uppercase tracking-[0.2em]">{value.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Founder Quote */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-pearl-beige p-20 md:p-32 rounded-[2rem] text-center max-w-5xl mx-auto space-y-12 border border-pearl-gold/5"
          >
            <h3 className="text-4xl md:text-6xl font-serif text-pearl-ink !leading-tight italic italic-serif">
              "We don't just paint nails; we curate a moment of <span className="text-pearl-gold underline decoration-pearl-gold/30">silence</span> and beauty in a world that is often too loud."
            </h3>
            <div className="space-y-3 pt-8">
              <span className="block text-[0.75rem] uppercase tracking-[0.5em] font-bold text-pearl-ink">Elena Vance</span>
              <span className="block text-[10px] uppercase tracking-[0.4em] text-pearl-gold">Artistic Director & Foundress</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="py-32 bg-pearl-ink text-white text-center space-y-10">
          <span className="text-pearl-gold text-[0.7rem] uppercase tracking-[0.6em] font-bold">The Collective</span>
          <h2 className="text-4xl md:text-6xl font-serif italic text-pearl-beige">Master Your Artistry</h2>
          <p className="text-[10px] text-pearl-beige/60 uppercase tracking-[0.3em] max-w-md mx-auto leading-loose">
            Join a sanctuary of artisans dedicated to the pinnacle of beauty and refinement.
          </p>
          <a href="#" className="inline-flex items-center space-x-6 group">
            <span className="text-[10px] uppercase tracking-[0.4em] group-hover:text-pearl-gold transition-colors">Career Opportunities</span>
            <div className="w-16 h-px bg-pearl-gold group-hover:w-24 transition-all"></div>
          </a>
      </section>
    </div>
  );
}
