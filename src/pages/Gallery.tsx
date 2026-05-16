import { motion } from 'motion/react';
import { useState } from 'react';
import { X, Maximize2 } from 'lucide-react';

const galleryImages = [
  'https://images.unsplash.com/photo-1604654894611-6973b376cbde?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1632345033839-0fce856997d1?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1519415510236-85591199360e?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1610992015732-2449b0c26670?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1604902396830-aca29e19b067?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=1000',
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="bg-pearl-white min-h-screen">
      {/* Header */}
      <section className="pt-48 pb-24 bg-pearl-beige px-6 lg:px-16 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="text-pearl-gold text-[10px] uppercase tracking-atelier font-bold">The Art Of Precision</span>
          <h1 className="font-serif text-6xl md:text-8xl leading-tight text-pearl-ink">The <span className="italic text-pearl-gold italic-serif">Gallery</span></h1>
          <p className="text-[10px] text-pearl-ink/60 uppercase tracking-ritual max-w-xl mx-auto leading-loose border-t border-pearl-gold/20 pt-10 font-bold">
            Bespoke creations and artisan showcases from the Pearl Luxe studio.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-32 px-16 max-w-7xl mx-auto">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-12 space-y-12">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="relative group cursor-pointer break-inside-avoid overflow-hidden border-[8px] border-white shadow-xl hover:shadow-2xl transition-all duration-500"
              onClick={() => setSelectedImage(image)}
            >
              <img 
                src={image} 
                alt={`Gallery visual ${index + 1}`} 
                className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-pearl-ink/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
                  <Maximize2 size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <motion.div
        initial={false}
        animate={{ opacity: selectedImage ? 1 : 0, pointerEvents: selectedImage ? 'auto' : 'none' }}
        className="fixed inset-0 z-[100] bg-pearl-ink flex items-center justify-center p-6 sm:p-20"
      >
        <button 
          onClick={() => setSelectedImage(null)}
          className="absolute top-10 right-10 text-white/50 hover:text-white transition-colors p-2"
        >
          <X size={32} />
        </button>
        
        {selectedImage && (
          <motion.img 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={selectedImage} 
            alt="Gallery Fullscreen" 
            className="max-w-full max-h-full object-contain"
          />
        )}
      </motion.div>

      {/* Instagram CTA */}
      <section className="py-32 px-16 border-t border-pearl-beige bg-pearl-white">
        <div className="max-w-3xl mx-auto text-center space-y-10">
          <span className="text-pearl-gold text-[0.7rem] uppercase tracking-[0.4em] font-semibold">Live Updates</span>
          <h2 className="text-4xl md:text-6xl font-serif leading-tight text-pearl-ink">Follow Our <span className="italic text-pearl-blush underline decoration-pearl-blush/30">Journey</span></h2>
          <p className="text-[10px] text-pearl-ink/60 uppercase tracking-[0.3em] leading-relaxed max-w-md mx-auto">
            Stay connected for daily inspirations, bespoke sets, and sanctuary updates.
          </p>
          <div className="pt-6">
            <a
              href="#"
              className="inline-flex items-center space-x-6 group"
            >
              <span className="text-[10px] text-pearl-gold uppercase tracking-[0.4em] font-bold">@PEARLLUXEBAR</span>
              <div className="w-12 h-px bg-pearl-gold group-hover:w-20 transition-all"></div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
