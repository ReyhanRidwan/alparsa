import { useState, useEffect, useRef } from 'react';
import { IMAGES, getOptimizedUrl } from '../constants/images';
import { ArrowRight, HelpCircle, CheckCircle2, ChevronLeft, ChevronRight, MessageSquare, Compass, ShieldAlert } from 'lucide-react';
import BeforeAfterSlider from './BeforeAfterSlider';
import { motion } from 'motion/react';

export default function ProjectsView() {
  const projects = IMAGES.projects;

  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. Full Red Header Section with decorative blur effect */}
      <section className="relative bg-red-600 overflow-hidden py-16 md:py-24 text-center">
        {/* Decorative blur elements inside header */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-amber-500 rounded-full blur-[80px] opacity-40 mix-blend-multiply pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-zinc-950 rounded-full blur-[90px] opacity-30 mix-blend-screen pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <span className="text-[10px] md:text-xs font-black bg-zinc-950 text-red-500 uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-md">
            PORTOFOLIO STRUKTUR & FINISHING
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-white mt-4 mb-2 select-none">
            PROYEK KEBANGGAAN KAMI
          </h1>
          <p className="text-xs md:text-sm text-red-100 max-w-2xl mx-auto font-medium">
            Dokumentasi komparasi nyata kondisi sebelum vs selesai renovasi/pembangunan oleh tim pelaksana Alparsa Cipta Karya di lapangan.
          </p>
        </div>
      </section>

      {/* 2. Interactive Projects List */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 space-y-24">
        {projects.map((proj, idx) => (
          <div key={proj.id}>
            <ProjectRow project={proj} isEven={idx % 2 === 1} />
          </div>
        ))}
      </section>

      {/* 3. Bottom CTA Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 md:p-14 text-center space-y-6 max-w-4xl mx-auto">
          <span className="text-xs text-red-500 font-extrabold uppercase tracking-widest">Wujudkan Proyek Anda</span>
          <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight">KAMI SIAP MENGGARAP SEGALA TANTANGAN KONSTRUKSI</h2>
          <p className="text-xs text-zinc-400 italic max-w-lg mx-auto">
            Gunakan keahlian manajemen mutu, pengujian pembesian beton SNI, dan arsitek berlisensi Alparsa untuk proyek Anda berikutnya.
          </p>
          <div className="flex justify-center pt-2">
            <a
              href="https://wa.me/628122020599?text=Halo%20Alparsa%20Cipta%20Karya,%20saya%20tertarik%20untuk%20konsultasi%20mengenai%20proyek%20portfolio%20anda"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold uppercase tracking-widest rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Diskusikan Rencana Rumah Anda</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}

// Inner Component to handle individual project timers isolatedly
interface Project {
  id: number;
  title: string;
  challenges: string;
  solutions: string;
  before: string;
  after: string;
  gallery: string[];
}

function ProjectRow({ project, isEven }: { project: any; isEven: boolean }) {
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const slideTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-slide logic (3 seconds)
  const startAutoplay = () => {
    stopAutoplay(); // Clear existing
    slideTimerRef.current = setInterval(() => {
      setActiveGalleryIndex((prev) => (prev + 1) % project.gallery.length);
    }, 3000);
  };

  const stopAutoplay = () => {
    if (slideTimerRef.current) {
      clearInterval(slideTimerRef.current);
      slideTimerRef.current = null;
    }
  };

  // Setup autoplay on mount and cleanup on unmount
  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, [project.gallery.length]);

  // Navigate next / prev manually and reset timer to 0
  const handlePrev = () => {
    stopAutoplay();
    setActiveGalleryIndex((prev) => (prev === 0 ? project.gallery.length - 1 : prev - 1));
    startAutoplay(); // Resets timer count from 0
  };

  const handleNext = () => {
    stopAutoplay();
    setActiveGalleryIndex((prev) => (prev + 1) % project.gallery.length);
    startAutoplay(); // Resets timer count from 0
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch border-b border-zinc-900 pb-16 last:border-0 last:pb-0">
      
      {/* 1. Left side Content (or right depending on layout order for desktop grid rhythm) */}
      <div className={`space-y-6 lg:col-span-5 flex flex-col justify-center ${isEven ? 'lg:order-2' : ''}`}>
        <span className="text-[10px] bg-red-600/10 text-red-500 font-extrabold tracking-widest uppercase px-3 py-1 rounded w-fit border border-red-600/20">
          PROYEK {project.id}
        </span>
        <h3 className="text-xl md:text-2xl font-black uppercase text-white tracking-tight leading-none">
          {project.title}
        </h3>

        {/* Short miring / italic descriptions for challenges and solutions */}
        <div className="space-y-4 pt-2">
          {/* Tantangan */}
          <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-900 flex items-start gap-3">
            <span className="p-1 px-1.5 text-[10px] font-bold bg-zinc-900 border border-zinc-800 text-red-500 rounded font-mono uppercase">Tantangan</span>
            <p className="text-xs md:text-sm text-zinc-400 italic font-light leading-relaxed">
              “{project.challenges}”
            </p>
          </div>

          {/* Solusi */}
          <div className="p-4 bg-red-950/20 rounded-xl border border-red-900/30 flex items-start gap-3">
            <span className="p-1 px-1.5 text-[10px] font-bold bg-zinc-900 border border-zinc-800 text-emerald-500 rounded font-mono uppercase">Solusi</span>
            <p className="text-xs md:text-sm text-zinc-300 italic font-light leading-relaxed">
              “{project.solutions}”
            </p>
          </div>
        </div>

        {/* Feature checks */}
        <div className="grid grid-cols-2 gap-2 text-xs text-zinc-400 pt-1">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Selesai 100% On-time</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Garansi Struktur 1 Thn</span>
          </div>
        </div>
      </div>

      {/* 2. Right side Visuals (Before After Slider and Auto-slide Carousel underneath) */}
      <div className={`lg:col-span-7 space-y-6 flex flex-col justify-between ${isEven ? 'lg:order-1' : ''}`}>
        
        {/* Before After Slider compare block */}
        <div className="space-y-2">
          <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase block mb-1">
            Tekan & Seret Pin Tengah Untuk Komparasi:
          </span>
          <BeforeAfterSlider
            beforeImage={project.before}
            afterImage={project.after}
            aspectClass="aspect-[16/10]"
            labelBefore="Kondisi Awal"
            labelAfter="Hasil Jadi Alparsa"
          />
        </div>

        {/* Auto-Slide Carousel underneath representing Project Detail Gallery */}
        <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-4 space-y-4 shadow-inner">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">
              Galeri Detail Proyek (Auto-Slide 3s)
            </span>
            <span className="text-[10px] bg-red-600/10 text-red-500 font-mono px-2 py-0.5 rounded">
              Gbr {activeGalleryIndex + 1} dari {project.gallery.length}
            </span>
          </div>

          {/* Large active Carousel image inside explicit aspect-ratio and lightweight fallback bg */}
          <div className="relative w-full aspect-video bg-zinc-800 rounded-lg overflow-hidden border border-zinc-800/80">
            <img
              src={getOptimizedUrl(project.gallery[activeGalleryIndex], 900)}
              alt={`${project.title} detail gallery`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Permanent control buttons underneath - clickable controls */}
          <div className="flex items-center justify-between gap-4 pt-1">
            <button
              onClick={handlePrev}
              type="button"
              className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 active:bg-zinc-700 text-white rounded-lg border border-zinc-800 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-all shrink-0"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4 text-red-500" />
              <span>Sebelumnya</span>
            </button>

            {/* Micro thumbnail strip dot indicators */}
            <div className="flex gap-2.5 overflow-x-auto py-1">
              {project.gallery.map((imgUrl, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    stopAutoplay();
                    setActiveGalleryIndex(i);
                    startAutoplay();
                  }}
                  className={`w-4 h-4 rounded overflow-hidden border transition-all shrink-0 ${
                    activeGalleryIndex === i 
                      ? 'border-red-600 ring-2 ring-red-500/10 scale-110' 
                      : 'border-zinc-800 hover:border-zinc-500'
                  }`}
                  aria-label={`Select page ${i + 1}`}
                >
                  <img
                    src={getOptimizedUrl(imgUrl, 60)}
                    alt="thumbnail navigation"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale-50"
                  />
                </button>
              ))}
            </div>

            <button
              onClick={handleNext}
              type="button"
              className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 active:bg-zinc-700 text-white rounded-lg border border-zinc-800 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-all shrink-0"
              aria-label="Next image"
            >
              <span>Berikutnya</span>
              <ChevronRight className="w-4 h-4 text-red-500" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
