import { MapPin, Phone, Mail, Instagram, ArrowRight, ShieldCheck } from 'lucide-react';
import { IMAGES, getOptimizedUrl } from '../constants/images';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', id: 'home' },
    { label: 'Proyek Portofolio', id: 'projects' },
    { label: 'Layanan Konstruksi', id: 'services' },
    { label: 'Tentang Kami', id: 'about-us' },
    { label: 'Tanya Jawab (FAQ)', id: 'faq' },
    { label: 'Kontak & Konsultasi', id: 'contact' }
  ];

  return (
    <footer className="bg-zinc-950 text-white border-t border-zinc-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: About short desc */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src={getOptimizedUrl(IMAGES.logo, 100)} 
                alt="Alparsa Logo" 
                loading="lazy"
                decoding="async"
                className="h-10 w-auto object-contain"
              />
              <div className="flex flex-col">
                <span className="text-sm font-black tracking-wider uppercase leading-none">ALPARSA</span>
                <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest mt-1">CIPTA KARYA</span>
              </div>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed font-light">
              Perusahaan jasa konstruksi profesional, kokoh, dan presisi tinggi di Bekasi. Kami mewujudkan hunian dan komersial idaman dari tahap perencanaan arsitektur hingga serah terima kunci sempurna.
            </p>
            <div className="flex items-center gap-2 text-xs py-1 px-3 bg-red-600/10 border border-red-600/20 rounded text-red-500 w-fit">
              <ShieldCheck className="w-4 h-4" />
              <span className="font-bold tracking-wider">KONTRAKTOR RESMI</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-zinc-300 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-red-600">
              Link Cepat
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => {
                      setActiveTab(link.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group text-xs text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer text-left"
                  >
                    <ArrowRight className="w-3 h-3 text-red-600 group-hover:translate-x-1.5 transition-transform" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-zinc-300 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-red-600">
              Informasi Kontak
            </h4>
            <ul className="space-y-3 text-xs text-zinc-400">
              <li className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>Ruko Kemanggisan Blok O4 No 5, Cikarang Barat, Kabupaten Bekasi, Jawa Barat, Indonesia</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <a href="https://wa.me/628122020599" className="hover:text-white transition-colors font-mono">
                  +62 812-2020-599 (WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-red-500 shrink-0" />
                <a href="https://instagram.com/kontraktor.bekasi" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors font-mono">
                  @kontraktor.bekasi
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <span className="font-mono">info@alparsaciptakarya.com</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Area Pelayanan */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-zinc-300 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-red-600">
              Area Pelayanan
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed font-light">
              Melayani kebutuhan pembangunan, arsitek, dan renovasi rumah hunian untuk area Bekasi, Cikarang, Tambun, Cibitung, Karawang, Jakarta Timur, Depok, dan sekitarnya.
            </p>
            <p className="text-[11px] text-zinc-500 leading-tight">
              Senin - Sabtu: 08.00 - 17.00 WIB
              <br />
              Minggu: Melalui Perjanjian
            </p>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="border-t border-zinc-900/80 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-[10px] text-zinc-500 gap-4">
          <p>© {currentYear} CV Alparsa Cipta Karya. All Rights Reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-zinc-300 cursor-pointer">Sarat & Ketentuan</span>
            <span>•</span>
            <span className="hover:text-zinc-300 cursor-pointer">Kebijakan Privasi</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
