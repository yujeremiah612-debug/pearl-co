import { motion } from 'motion/react';
import { useState } from 'react';
import { CreditCard, Gift, Send } from 'lucide-react';

export default function GiftCards() {
  const [amount, setAmount] = useState('100');
  const [recipient, setRecipient] = useState('');
  const [message, setMessage] = useState('');

  return (
    <div className="bg-pearl-white min-h-screen">
      {/* Header */}
      <section className="pt-48 pb-24 bg-pearl-beige px-6 lg:px-16 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="text-pearl-gold text-[10px] uppercase tracking-atelier font-bold">The Gift of Radiance</span>
          <h1 className="font-serif text-6xl md:text-8xl leading-tight text-pearl-ink italic">Luxe <span className="text-pearl-gold italic-serif">Certificates</span></h1>
          <p className="text-[10px] text-pearl-ink/60 uppercase tracking-ritual max-w-xl mx-auto leading-loose border-t border-pearl-gold/20 pt-10 font-bold">
            Share the Pearl Luxe experience with those who appreciate the finer details of self-care.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-32 px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-32 items-start">
          {/* Visual Preview */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="space-y-16 lg:sticky lg:top-32"
          >
            <div className="relative aspect-[1.6/1] bg-pearl-ink rounded-[1rem] overflow-hidden shadow-2xl p-16 flex flex-col justify-between text-white border border-pearl-gold/20 group">
              <div className="absolute top-0 right-0 w-80 h-80 bg-pearl-gold/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:bg-pearl-blush/20 transition-colors duration-1000" />
              <div className="flex justify-between items-start z-10">
                <div className="space-y-1">
                  <span className="block text-[10px] uppercase tracking-[0.6em] text-pearl-gold font-bold">Pearl Luxe Bar</span>
                  <span className="block text-3xl font-serif tracking-[0.3em] italic">BOUTIQUE VESTIGE</span>
                </div>
                <CreditCard size={32} className="text-pearl-gold/40" />
              </div>
              <div className="z-10 bg-pearl-gold/10 inline-block p-8 rounded-[1rem] backdrop-blur-md border border-pearl-gold/10">
                <span className="block text-[10px] uppercase tracking-[0.6em] text-white/40 mb-3 font-bold">Valued At</span>
                <span className="block text-7xl font-serif italic text-pearl-gold underline decoration-white/20 underline-offset-8">${amount}</span>
              </div>
              <div className="flex justify-between items-end z-10 border-t border-white/10 pt-8">
                <span className="text-[10px] uppercase tracking-[0.4em] text-white/60 font-bold">Exclusive Digital Pass</span>
                <div className="text-right">
                  <div className="flex items-center space-x-3 mb-1">
                     <div className="w-1.5 h-1.5 bg-pearl-gold rounded-full animate-pulse"></div>
                     <span className="block text-[10px] uppercase tracking-[0.5em] text-pearl-gold font-bold">Verified Sanctuary Access</span>
                  </div>
                  <span className="block text-[8px] uppercase tracking-[0.3em] text-white/30 font-bold">NON-EXPIRING ASSET</span>
                </div>
              </div>
            </div>

            <div className="space-y-8 pl-8 border-l-2 border-pearl-gold/20">
               <h3 className="text-4xl font-serif italic text-pearl-ink underline decoration-pearl-blush/30">Immediate Elegance</h3>
               <p className="text-[11px] text-pearl-ink/60 leading-loose uppercase tracking-[0.3em] font-medium">
                 Your gift will be delivered instantly via a premium digital invitation, beautifully presented with your personal message. Valid for all rituals, enhancements, and boutique curated collections.
               </p>
               <div className="grid grid-cols-2 gap-8 pt-6">
                 {[
                   'Instant Digital Dispatch',
                   'Perpetual Validity',
                   'Sanctuary Agnostic',
                   'Priority Status'
                 ].map((item) => (
                   <div key={item} className="flex items-center space-x-4 text-[10px] uppercase tracking-[0.3em] text-pearl-ink font-bold">
                     <Gift size={16} className="text-pearl-gold" />
                     <span>{item}</span>
                   </div>
                 ))}
               </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white p-12 md:p-20 rounded-[1rem] space-y-12 shadow-2xl border border-pearl-gold/5 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1.5 bg-pearl-gold"></div>
            <div className="space-y-10">
              {/* Amount Selection */}
              <div className="space-y-6">
                <label className="text-[10px] uppercase tracking-[0.6em] font-bold text-pearl-gold decoration-pearl-gold/30 underline underline-offset-4 mb-4 block">
                  Curation Amount
                </label>
                <div className="grid grid-cols-3 gap-6">
                  {['100', '250', '500', '1000', '2500', 'Bespoke'].map((val) => (
                    <button
                      key={val}
                      onClick={() => val !== 'Bespoke' && setAmount(val)}
                      className={`py-6 text-[11px] uppercase tracking-[0.4em] font-bold transition-all duration-700 border relative overflow-hidden group ${
                        amount === val ? 'bg-pearl-ink text-white border-pearl-ink shadow-2xl scale-105' : 'bg-pearl-beige/20 text-pearl-ink border-pearl-beige hover:border-pearl-gold'
                      }`}
                    >
                      <span className="relative z-10">{val === 'Bespoke' ? val : `$${val}`}</span>
                      <div className={`absolute inset-0 bg-pearl-ink translate-y-full transition-transform duration-700 ${amount === val ? 'translate-y-0' : 'group-hover:translate-y-0'}`}></div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recipient info */}
              <div className="space-y-8">
                <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.6em] font-bold text-pearl-gold">Recipient Identity</label>
                    <input 
                      type="text" 
                      placeholder="FULL NAME"
                      className="w-full bg-pearl-beige/10 border-b-2 border-pearl-beige px-0 py-6 text-[11px] uppercase tracking-[0.3em] font-bold focus:outline-none focus:border-pearl-gold transition-all duration-500 placeholder:text-pearl-ink/20"
                      value={recipient}
                      onChange={(e) => setRecipient(e.target.value)}
                    />
                </div>
                <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.6em] font-bold text-pearl-gold">Dispatch Destination</label>
                    <input 
                      type="email" 
                      placeholder="DIGITAL ADDRESS"
                      className="w-full bg-pearl-beige/10 border-b-2 border-pearl-beige px-0 py-6 text-[11px] uppercase tracking-[0.3em] font-bold focus:outline-none focus:border-pearl-gold transition-all duration-500 placeholder:text-pearl-ink/20"
                    />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.6em] font-bold text-pearl-gold">
                  Vestige Message
                </label>
                <textarea 
                  rows={4}
                  placeholder="ENSCRIBE YOUR ELEGANT MESSAGE..."
                  className="w-full bg-pearl-beige/10 border-2 border-pearl-beige p-8 text-[11px] uppercase tracking-[0.3em] font-bold focus:outline-none focus:border-pearl-gold transition-all duration-500 resize-none rounded-[0.5rem] placeholder:text-pearl-ink/20"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button className="w-full py-10 bg-pearl-gold text-white text-[12px] uppercase tracking-[0.7em] font-bold hover:bg-pearl-ink transition-all duration-700 shadow-2xl relative overflow-hidden group">
                <span className="relative z-10">Commission Certificate</span>
                <div className="absolute inset-0 bg-pearl-ink -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
              </button>
            </div>

            <p className="text-[9px] text-pearl-ink/40 text-center uppercase tracking-[0.5em] leading-loose font-bold">
              Securely processed via sovereign encrypted protocols. <br />
              Certificates are dispatched via high-priority digital channels.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
