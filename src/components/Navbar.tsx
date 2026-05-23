import { useState } from 'react';
import { Menu, X, Phone, Instagram, MapPin } from 'lucide-react';
import { IMAGES, getOptimizedUrl } from '../constants/images';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'about-us', label: 'About Us' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-zinc-950/95 border-b border-zinc-900 backdrop-blur-md text-white">
      {/* Top Banner for address & insta shortcut */}
      <div className="hidden md:flex bg-zinc-900 text-[11px] text-zinc-400 py-1.5 px-6 border-b border-zinc-800/60 justify-between items-center">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-red-600 shrink-0" />
            Ruko Kemanggisan Blok O4 No 5, Cikarang Barat, Bekasi
          </span>
          <span className="text-zinc-600">|</span>
          <a 
            href="https://instagram.com/kontraktor.bekasi" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            <Instagram className="w-3.5 h-3.5 text-red-600 shrink-0" />
            @kontraktor.bekasi
          </a>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 font-semibold text-emerald-500">
            <Phone className="w-3.5 h-3.5 shrink-0" />
            WA: +62 812-2020-599
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand title */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer select-none group"
          >
            <img 
              src={getOptimizedUrl(IMAGES.logo, 120)} 
              alt="Alparsa Cipta Karya Logo" 
              loading="lazy"
              decoding="async"
              className="h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
            />
            <div className="flex flex-col">
              <span className="text-base font-black tracking-tight uppercase leading-none group-hover:text-red-500 transition-colors">
                ALPARSA
              </span>
              <span className="text-[10px] font-semibold text-zinc-500 tracking-widest uppercase leading-none mt-1">
                CIPTA KARYA
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 text-xs font-extrabold uppercase tracking-widest rounded transition-all cursor-pointer ${
                  activeTab === item.id
                    ? 'text-red-500 bg-zinc-900 border-b-2 border-red-600'
                    : 'text-zinc-300 hover:text-white hover:bg-zinc-900/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* WhatsApp Direct Nav Button (Desktop) */}
          <div className="hidden lg:flex items-center">
            <a
              href="https://wa.me/628122020599"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white text-xs font-extrabold uppercase tracking-widest rounded-lg flex items-center gap-2 shadow-lg shadow-red-600/10 transition-all cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Hubungi Kami</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-900 focus:outline-none cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-zinc-950 border-t border-zinc-900"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-extrabold uppercase tracking-wider cursor-pointer ${
                    activeTab === item.id
                      ? 'bg-red-600 text-white'
                      : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 px-4">
                <a
                  href="https://wa.me/628122020599"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-widest rounded-lg flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Kirim WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
