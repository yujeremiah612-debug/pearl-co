import { motion } from 'motion/react';
import { Star, MessageSquareQuote } from 'lucide-react';

const feedbacks = [
  { name: 'Charlotte A.', date: 'May 2026', rating: 5, text: 'The atmosphere is so tranquil. I came in for a simple manicure but left feeling like I had a full spa day. The attention to detail on my cuticles was world-class.', type: 'Gel Manicure' },
  { name: 'Marcus J.', date: 'April 2026', rating: 5, text: 'As a man, I appreciate the professional and clean environment. Their men\'s spa pedicure is excellent—not rushed at all. Highly recommend.', type: 'Luxe Pedicure' },
  { name: 'Seraphina L.', date: 'April 2026', rating: 4, text: 'Beautiful nail art. The technician took the time to understand exactly the minimalist design I wanted. Only 4 stars because there was a slight wait, but the service was worth it.', type: 'Bespoke Art' },
  { name: 'Oliver D.', date: 'March 2026', rating: 5, text: 'Absolutely pristine. The tools were opened right in front of me from a sterile pack. Peace of mind is priceless.', type: 'Essential Manicure' },
  { name: 'Emma W.', date: 'February 2026', rating: 5, text: 'Best salon in Beverly Hills. I\'ve been to them all, but the consistency at Pearl Luxe is unmatched. My nails lasted 4 weeks without a single chip.', type: 'Signature Gel' },
  { name: 'James T.', date: 'January 2026', rating: 5, text: 'I booked a group session for a bridal shower and Elena made everything so special. Champagne, flowers, and perfect nails. A dream.', type: 'Group Wellness' },
];

export default function Feedback() {
  return (
    <div className="bg-pearl-white min-h-screen">
      {/* Header */}
      <section className="pt-48 pb-24 bg-pearl-beige px-16 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="text-pearl-gold text-[0.7rem] uppercase tracking-[0.5em] font-semibold">Global Praise</span>
          <h1 className="font-serif text-6xl md:text-8xl leading-tight text-pearl-ink italic">Client <span className="text-pearl-blush">Rituals</span></h1>
          <p className="text-[0.75rem] text-pearl-ink/60 uppercase tracking-[0.3em] max-w-xl mx-auto leading-loose border-t border-pearl-gold/20 pt-6">
            The words of our guests are the true measure of our craft. Explore the experiences of those who call Pearl Luxe their sanctuary.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-pearl-beige bg-pearl-white">
        <div className="max-w-7xl mx-auto px-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { label: 'Average Rating', value: '4.9' },
            { label: 'Total Reviews', value: '1,200+' },
            { label: 'Recommendation', value: '98%' },
          ].map((stat) => (
            <div key={stat.label} className="text-center group">
              <span className="block text-5xl font-serif text-pearl-gold mb-3 transition-transform group-hover:scale-110 duration-500 italic">{stat.value}</span>
              <span className="block text-[10px] uppercase tracking-[0.5em] text-pearl-ink/40 font-bold underline decoration-pearl-gold/20">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="py-32 px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {feedbacks.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="bg-white p-12 space-y-10 border border-pearl-gold/5 shadow-2xl hover:shadow-neutral-200 transition-all duration-500 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <MessageSquareQuote size={48} className="text-pearl-gold" />
              </div>
              <div className="space-y-8">
                <div className="flex justify-between items-start">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} size={12} className={idx < f.rating ? 'fill-pearl-gold text-pearl-gold' : 'text-pearl-beige'} />
                    ))}
                  </div>
                </div>
                <p className="text-[11px] italic text-pearl-ink leading-relaxed font-serif text-lg tracking-tight">
                  "{f.text}"
                </p>
              </div>

              <div className="pt-10 border-t border-pearl-gold/10 flex justify-between items-end">
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase tracking-[0.3em] font-bold text-pearl-ink">{f.name}</span>
                  <span className="block text-[9px] uppercase tracking-[0.2em] text-pearl-ink/40 font-medium">{f.date}</span>
                </div>
                <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-pearl-gold border border-pearl-gold/20 px-4 py-2 rounded-[2px]">
                  {f.type}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Leave Feedback CTA */}
      <section className="py-32 px-16 bg-pearl-ink text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-leather.png')] opacity-20 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
          <span className="text-pearl-gold text-[10px] uppercase tracking-[0.6em] font-bold">Your Voice</span>
          <h2 className="text-4xl md:text-6xl font-serif text-pearl-beige leading-tight italic">Share Your <span className="text-pearl-gold underline decoration-pearl-gold/30">Experience</span></h2>
          <p className="text-[10px] text-pearl-beige/60 uppercase tracking-[0.3em] leading-relaxed max-w-xl mx-auto font-medium">
            Your feedback helps us maintain the highest standard of luxury care. We invite you to share your journey with us.
          </p>
          <button className="px-16 py-6 bg-pearl-gold text-white text-[10px] uppercase tracking-[0.5em] font-bold hover:bg-white hover:text-pearl-ink transition-all duration-700 shadow-2xl overflow-hidden relative group">
            <span className="relative z-10">Submit Your Review</span>
            <div className="absolute inset-0 bg-white translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
          </button>
        </div>
      </section>
    </div>
  );
}
