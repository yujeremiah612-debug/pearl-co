import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Check, Calendar, Clock, User, ChevronRight, ChevronLeft } from 'lucide-react';

const steps = ['Service', 'Artisan', 'Schedule', 'Confirm'];

const services = [
  { id: 'gel-man', name: 'Signature Gel Manicure', price: 65, duration: '45 min' },
  { id: 'spa-man', name: 'Pearl Luxe Spa Manicure', price: 85, duration: '60 min' },
  { id: 'gel-ped', name: 'Essence Gel Pedicure', price: 75, duration: '50 min' },
  { id: 'spa-ped', name: 'Velvet Milk Pedicure', price: 110, duration: '75 min' },
];

const artisans = [
  { id: 'elena', name: 'Elena V.', role: 'Master Artisan', avatar: 'https://i.pravatar.cc/150?u=elena' },
  { id: 'sarah', name: 'Sarah K.', role: 'Senior Artist', avatar: 'https://i.pravatar.cc/150?u=sarah' },
  { id: 'miyuki', name: 'Miyuki S.', role: 'Art Specialist', avatar: 'https://i.pravatar.cc/150?u=miyuki' },
  { id: 'any', name: 'Any Available', role: 'Next Professional', avatar: null },
];

const timeSlots = ['10:00 AM', '11:00 AM', '12:30 PM', '02:00 PM', '03:15 PM', '04:30 PM', '06:00 PM'];

export default function Book() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selection, setSelection] = useState({
    service: null as any,
    artisan: null as any,
    date: null as any,
    time: null as any,
  });

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  return (
    <div className="bg-pearl-white min-h-screen pt-48 pb-20 px-16">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-6">
          <span className="text-pearl-gold text-[0.7rem] uppercase tracking-[0.5em] font-semibold">Sanctuary Access</span>
          <h1 className="font-serif text-6xl md:text-8xl leading-tight text-pearl-ink italic">Reservation</h1>
          <div className="w-24 h-px bg-pearl-gold mx-auto mt-4"></div>
        </div>

        {/* Stepper */}
        <div className="flex justify-between relative max-w-2xl mx-auto">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-pearl-beige -translate-y-1/2 z-0" />
          {steps.map((step, i) => (
            <div key={step} className="relative z-10 flex flex-col items-center space-y-3">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center text-[0.7rem] transition-all duration-500 border ${
                  i <= currentStep ? 'bg-pearl-gold text-white border-pearl-gold shadow-lg scale-110' : 'bg-white text-pearl-ink/30 border-pearl-beige'
                }`}
              >
                {i < currentStep ? <Check size={16} /> : i + 1}
              </div>
              <span className={`text-[0.55rem] uppercase tracking-[0.3em] font-semibold transition-colors duration-500 ${
                i <= currentStep ? 'text-pearl-ink' : 'text-pearl-ink/30'
              }`}>
                {step}
              </span>
            </div>
          ))}
        </div>

        {/* Content Area */}
        <div className="bg-white border border-pearl-gold/10 min-h-[500px] rounded-[1rem] p-12 md:p-20 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-pearl-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-12"
            >
              {currentStep === 0 && (
                <div className="space-y-10">
                  <div className="space-y-4">
                    <h2 className="font-serif text-4xl italic text-pearl-ink underline decoration-pearl-nude/50">Select Ritual</h2>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-pearl-ink/40 font-bold">Select the sanctuary experience that speaks to you.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.map(s => (
                      <button
                        key={s.id}
                        onClick={() => { setSelection({ ...selection, service: s }); nextStep(); }}
                        className={`p-10 text-left border transition-all duration-500 relative overflow-hidden group ${
                          selection.service?.id === s.id ? 'bg-pearl-ink border-pearl-ink text-white' : 'bg-pearl-beige/20 border-pearl-beige hover:border-pearl-gold'
                        }`}
                      >
                        <div className="flex justify-between items-baseline mb-4">
                          <span className="text-[11px] uppercase tracking-[0.3em] font-bold z-10">{s.name}</span>
                          <span className={`text-2xl font-serif italic z-10 ${selection.service?.id === s.id ? 'text-pearl-gold' : 'text-pearl-ink'}`}>${s.price}</span>
                        </div>
                        <span className={`text-[9px] uppercase tracking-[0.4em] font-bold z-10 ${selection.service?.id === s.id ? 'text-white/40' : 'text-pearl-ink/40'}`}>
                          {s.duration}
                        </span>
                        <div className="absolute top-0 left-0 w-1 h-full bg-pearl-gold scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top"></div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 1 && (
                <div className="space-y-10">
                   <div className="space-y-4">
                    <h2 className="font-serif text-4xl italic text-pearl-ink underline decoration-pearl-nude/50">Choose Artisan</h2>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-pearl-ink/40 font-bold">Our specialists are dedicated to your vision.</p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {artisans.map(a => (
                      <button
                        key={a.id}
                        onClick={() => { setSelection({ ...selection, artisan: a }); nextStep(); }}
                        className={`flex flex-col items-center p-8 space-y-6 border transition-all duration-500 rounded-[1rem] group ${
                          selection.artisan?.id === a.id ? 'bg-pearl-ink border-pearl-ink text-white' : 'bg-white border-pearl-beige hover:border-pearl-gold shadow-lg'
                        }`}
                      >
                        <div className="w-20 h-20 rounded-full overflow-hidden bg-pearl-beige border-2 border-pearl-gold/20 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                          {a.avatar ? <img src={a.avatar} alt={a.name} className="w-full h-full object-cover" /> : <User size={28} className="text-pearl-gold" />}
                        </div>
                        <div className="text-center">
                          <span className="block text-[11px] uppercase tracking-[0.2em] font-bold">{a.name}</span>
                          <span className={`block text-[9px] uppercase tracking-[0.3em] font-bold mt-1 ${selection.artisan?.id === a.id ? 'text-pearl-gold' : 'text-pearl-ink/40'}`}>{a.role}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-10">
                  <div className="space-y-4">
                    <h2 className="font-serif text-4xl italic text-pearl-ink underline decoration-pearl-nude/50">Sanctuary Schedule</h2>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-pearl-ink/40 font-bold">Select your preferred date and local time.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                     <div className="bg-pearl-beige/20 p-10 rounded-[1rem] border border-pearl-gold/10 shadow-xl">
                        <div className="flex items-center justify-between mb-8">
                           <button className="text-pearl-gold hover:text-pearl-ink transition-colors"><ChevronLeft size={20} /></button>
                           <span className="text-[11px] uppercase tracking-[0.5em] font-bold text-pearl-ink">May 2026</span>
                           <button className="text-pearl-gold hover:text-pearl-ink transition-colors"><ChevronRight size={20} /></button>
                        </div>
                        <div className="grid grid-cols-7 gap-3 text-center text-[9px] uppercase tracking-[0.2em] font-bold text-pearl-ink/40 mb-6">
                           {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => <div key={d}>{d}</div>)}
                        </div>
                        <div className="grid grid-cols-7 gap-2">
                           {[...Array(31)].map((_, idx) => (
                             <button
                               key={idx}
                               onClick={() => setSelection({ ...selection, date: idx + 1 })}
                               className={`py-3 text-[0.75rem] transition-all duration-300 ${
                                 selection.date === idx + 1 ? 'bg-pearl-gold text-white rounded-full' : 'hover:text-pearl-gold'
                               }`}
                             >
                               {idx + 1}
                             </button>
                           ))}
                        </div>
                     </div>
                     <div className="space-y-8">
                        <div className="flex items-center space-x-4 text-pearl-ink">
                           <Clock size={20} className="text-pearl-gold" />
                           <span className="text-[10px] uppercase tracking-[0.4em] font-bold underline decoration-pearl-gold/30">Available Moments</span>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                           {timeSlots.map(t => (
                             <button
                               key={t}
                               onClick={() => setSelection({ ...selection, time: t })}
                               className={`py-3 border text-[0.7rem] tracking-[0.2em] transition-all duration-300 ${
                                 selection.time === t ? 'bg-pearl-ink border-pearl-ink text-white' : 'bg-white border-pearl-gold/10 hover:border-pearl-gold'
                               }`}
                             >
                               {t}
                             </button>
                           ))}
                        </div>
                     </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-12">
                  <div className="space-y-4">
                    <h2 className="font-serif text-4xl italic text-pearl-ink underline decoration-pearl-nude/50">Final Confirmation</h2>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-pearl-ink/40 font-bold">Review your reservation details before dispatching.</p>
                  </div>
                  <div className="bg-white p-12 border border-pearl-gold/10 space-y-12 rounded-[1rem] shadow-2xl relative overflow-hidden">
                     <div className="absolute top-0 left-0 w-full h-1 bg-pearl-gold"></div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        <div className="space-y-10">
                           <div className="space-y-2 border-l-2 border-pearl-gold/20 pl-6">
                              <span className="block text-[9px] uppercase tracking-[0.5em] text-pearl-gold font-bold">Ritual</span>
                              <span className="block text-[11px] uppercase tracking-[0.2em] font-bold text-pearl-ink">{selection.service?.name}</span>
                              <span className="block text-[9px] text-pearl-ink/40 uppercase tracking-[0.3em] font-bold">{selection.service?.duration}</span>
                           </div>
                           <div className="space-y-2 border-l-2 border-pearl-gold/20 pl-6">
                              <span className="block text-[9px] uppercase tracking-[0.5em] text-pearl-gold font-bold">Artisan</span>
                              <span className="block text-[11px] uppercase tracking-[0.2em] font-bold text-pearl-ink">{selection.artisan?.name}</span>
                              <span className="block text-[9px] text-pearl-ink/40 uppercase tracking-[0.3em] font-bold">{selection.artisan?.role}</span>
                           </div>
                        </div>
                        <div className="space-y-10">
                           <div className="space-y-4 border-l-2 border-pearl-gold/20 pl-6">
                              <span className="block text-[9px] uppercase tracking-[0.5em] text-pearl-gold font-bold">Schedule</span>
                              <div className="flex items-center space-x-4 text-pearl-ink">
                                 <Calendar size={20} className="text-pearl-gold/40" />
                                 <span className="text-[11px] uppercase tracking-[0.2em] font-bold">MAY {selection.date}, 2026</span>
                              </div>
                              <div className="flex items-center space-x-4 text-pearl-ink">
                                 <Clock size={20} className="text-pearl-gold/40" />
                                 <span className="text-[11px] uppercase tracking-[0.2em] font-bold">{selection.time}</span>
                              </div>
                           </div>
                           <div className="pt-8 border-t border-pearl-beige">
                              <div className="flex justify-between items-center">
                                 <span className="text-[10px] uppercase tracking-[0.4em] text-pearl-gold font-bold">Gratuity Not Incl.</span>
                                 <span className="text-4xl font-serif italic text-pearl-ink">${selection.service?.price}.00</span>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
                  <button 
                    onClick={() => { alert('In a real app, this would process your payment. Reservation successful!'); setCurrentStep(0); }}
                    className="w-full py-8 bg-pearl-gold text-white text-[11px] uppercase tracking-[0.6em] font-bold hover:bg-pearl-ink transition-all duration-700 shadow-2xl relative group overflow-hidden"
                  >
                    <span className="relative z-10">Confirm Sanctuary Time</span>
                    <div className="absolute inset-0 bg-pearl-ink translate-y-full group-hover:translate-y-0 transition-transform duration-700"></div>
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
           <div className="mt-16 flex justify-between items-center border-t border-pearl-gold/10 pt-10">
              <button 
                onClick={prevStep}
                disabled={currentStep === 0}
                className={`flex items-center space-x-4 text-[10px] uppercase tracking-[0.4em] transition-all font-bold ${
                  currentStep === 0 ? 'opacity-0 pointer-events-none' : 'text-pearl-ink/40 hover:text-pearl-gold'
                }`}
              >
                <ChevronLeft size={18} />
                <span>Return</span>
              </button>
              
              <div className="hidden lg:flex items-center space-x-12 px-10">
                 {selection.service && (
                   <div className="text-center group">
                      <span className="block text-[8px] uppercase tracking-[0.4em] text-pearl-gold mb-1 font-bold">Ritual</span>
                      <span className="block text-[9px] uppercase tracking-[0.2em] font-bold text-pearl-ink group-hover:text-pearl-gold transition-colors">{selection.service.name}</span>
                   </div>
                 )}
                 {selection.artisan && (
                   <div className="text-center border-l-2 border-pearl-gold/10 pl-12 group">
                      <span className="block text-[8px] uppercase tracking-[0.4em] text-pearl-gold mb-1 font-bold">Artisan</span>
                      <span className="block text-[9px] uppercase tracking-[0.2em] font-bold text-pearl-ink group-hover:text-pearl-gold transition-colors">{selection.artisan.name}</span>
                   </div>
                 )}
              </div>

              {currentStep < steps.length - 1 && (
                <button 
                  onClick={nextStep}
                  disabled={
                    (currentStep === 0 && !selection.service) ||
                    (currentStep === 1 && !selection.artisan) ||
                    (currentStep === 2 && (!selection.date || !selection.time))
                  }
                  className={`flex items-center space-x-4 text-[10px] uppercase tracking-[0.4em] transition-all font-bold ${
                    ((currentStep === 0 && !selection.service) || 
                     (currentStep === 1 && !selection.artisan) || 
                     (currentStep === 2 && (!selection.date || !selection.time)))
                      ? 'opacity-20 cursor-not-allowed grayscale' : 'text-pearl-gold hover:text-pearl-ink'
                  }`}
                >
                  <span>Advance Journey</span>
                  <ChevronRight size={18} />
                </button>
              )}
           </div>
        </div>

        <p className="text-[0.6rem] text-pearl-ink/40 text-center uppercase tracking-[0.4em] leading-loose">
          24-hour cancellation property policy applies. <br />
          We kindly request you arrive 10 minutes prior to your scheduled ritual.
        </p>
      </div>
    </div>
  );
}
