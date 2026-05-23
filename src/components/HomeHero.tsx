import { useState, useEffect } from 'react';
import { IMAGES, getOptimizedUrl } from '../constants/images';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HomeHeroProps {
  onNavigateToContact: () => void;
}

export default function HomeHero({ onNavigateToContact }: HomeHeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [IMAGES.hero1, IMAGES.hero2];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === 0 ? 1 : 0));
    }, 5000); // changes every 5 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[70vh] md:h-[80vh] bg-zinc-950 overflow-hidden flex items-center justify-center">
      {/* Background Slides with Fade Effect */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-zinc-950/70 z-10" /> {/* Black opaque overlay */}
            <img
              src={getOptimizedUrl(slides[currentSlide], 1920)}
              alt="Konstruksi Alparsa Cipta Karya"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover scale-102 hover:scale-105 transition-transform duration-10000 ease-out"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Hero Content (Centered) */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center justify-center space-y-6">
        
        {/* Upper Translucent Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-block px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 shadow-lg"
        >
          <span className="text-[10px] md:text-xs font-extrabold tracking-widest text-zinc-200 uppercase">
            KOKOH, PRESISI, DAN DIBANGUN UNTUK GENERASI.
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white text-xl md:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight leading-tight select-none"
        >
          “Wujudkan Rumah Impian Anda dari Nol Hingga Sempurna.”
        </motion.h1>

        {/* Sub-description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-zinc-400 text-xs md:text-sm italic font-light max-w-2xl leading-relaxed"
        >
          Kami percaya struktur yang kuat berawal dari perencanaan yang matang. Dari bangun baru hingga renovasi total, kami hadir memastikan setiap sudut hunian Anda kokoh, fungsional, dan bernilai tinggi.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="pt-4"
        >
          <button
            onClick={onNavigateToContact}
            className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 text-white text-xs font-bold uppercase tracking-widest bg-transparent hover:border-amber-500 transition-colors duration-300 shadow-md cursor-pointer overflow-hidden"
          >
            <span>Mulai Konsultasi Proyek</span>
            <ArrowRight className="w-4 h-4 text-white group-hover:text-amber-500 group-hover:translate-x-1 transition-all" />
          </button>
        </motion.div>
      </div>

      {/* Simple slider indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-8 h-1 rounded-full transition-all duration-300 ${
              currentSlide === idx ? 'bg-red-600 w-12' : 'bg-white/30'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
