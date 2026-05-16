import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import OurStory from './pages/OurStory';
import ServiceMenu from './pages/ServiceMenu';
import Gallery from './pages/Gallery';
import GiftCards from './pages/GiftCards';
import Feedback from './pages/Feedback';
import Contact from './pages/Contact';
import Book from './pages/Book';
import { motion, AnimatePresence } from 'motion/react';
import { ReactNode } from 'react';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<PageTransition><Home /></PageTransition>} />
              <Route path="/our-story" element={<PageTransition><OurStory /></PageTransition>} />
              <Route path="/services" element={<PageTransition><ServiceMenu /></PageTransition>} />
              <Route path="/gallery" element={<PageTransition><Gallery /></PageTransition>} />
              <Route path="/gift-cards" element={<PageTransition><GiftCards /></PageTransition>} />
              <Route path="/feedback" element={<PageTransition><Feedback /></PageTransition>} />
              <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
              <Route path="/book" element={<PageTransition><Book /></PageTransition>} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}
