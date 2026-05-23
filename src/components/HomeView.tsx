import { ArrowRight, Compass, ShieldCheck, Paintbrush, Hammer, CheckCircle2, MessageSquare, Star, Plus, Minus, HelpCircle } from 'lucide-react';
import { IMAGES, getOptimizedUrl } from '../constants/images';
import HomeHero from './HomeHero';
import BeforeAfterSlider from './BeforeAfterSlider';
import CostCalculator from './CostCalculator';
import { motion } from 'motion/react';
import { useState } from 'react';

interface HomeViewProps {
  onNavigate: (tab: string) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const mainServices = [
    {
      icon: <Hammer className="w-6 h-6 text-red-500" />,
      title: 'Bangunan Baru',
      desc: 'Pekerjaan sipil struktur dari pondasi dasar, pembesian presisi, plat beton tebal, hingga penyelesaian atap sempurna.'
    },
    {
      icon: <Paintbrush className="w-6 h-6 text-red-500" />,
      title: 'Renovasi Total',
      desc: 'Pengubahan tata ruang komprehensif, peninggian plafon, suntik tiang kolom beton, perbaikan struktur bocor/rembes.'
    },
    {
      icon: <Compass className="w-6 h-6 text-red-500" />,
      title: 'Arsitektur & Interior',
      desc: 'Visualisasi 3D fotorealistik denah ruang ergonomis, penataan fungsional furniture, dan tata pencahayaan mewah.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-red-500" />,
      title: 'Supervisor & Manajemen',
      desc: 'Pengaturan dan pengawasan ketat kualitas material, disiplin jadwal kerja tukang, dan asuransi jaminan struktur.'
    }
  ];

  const testimonials = [
    {
      name: 'Bpk. Adi Suryo',
      role: 'Pemilik Rumah Tinggal (Cikarang)',
      quote: 'Sangat puas dengan konstruksi Alparsa. Mereka sangat transparan dari awal RAB dibuat, pengerjaannya terjadwal rapi, dan material yang digunakan benar-benar sesuai spesifikasi di kontrak.',
      rating: 5
    },
    {
      name: 'Ibu Listya Wardhani',
      role: 'Owner Cafe Kopi Gayo (Bekasi)',
      quote: 'Pondasi dan struktur tiang yang kokoh. Pengerjaan finishing interior rapi sekali, Alparsa mengerti sekali fungsionalitas tata letak kafe komersil agar tampak luas dan kokoh.',
      rating: 5
    },
    {
      name: 'Bpk. Irfan Hakim',
      role: 'Renovasi Total Lantai 2 (Tambun)',
      quote: 'Sunting pondasi tiang lama naik ke lantai 2 tanpa retak rambut miring sedikitpun. Tim Alparsa mengawal dari perizinan lingkungan IMB hingga beres dengan sangat aman dan bersih.',
      rating: 5
    }
  ];

  const homeFaqs = [
    {
      q: 'Apakah Alparsa menyediakan rancangan RAB secara gratis?',
      a: 'Ya, kami menyediakan konsultasi dan kalkulasi awal RAB secara gratis. Anda tinggal menginformasikan luas tanah, estimasi luas bangunan, dan jumlah lantai melalui tim WhatsApp kami.'
    },
    {
      q: 'Bagaimana sistem pembayaran proyek di Alparsa?',
      a: 'Pembayaran dilakukan secara bertahap (Termin) sesuai progres fisik aktual di lapangan. Sebelum pengerjaan berjalan, rincian termin tertulis jelas di Surat Perjanjian Kontrak Konstruksi.'
    },
    {
      q: 'Apakah struktur bangunan dijamin ada jaminan garansi?',
      a: 'Tentu. Alparsa Cipta Karya senantiasa memberikan jaminan pemeliharaan kebocoran, kelistrikan, dan garansi kekuatan struktur utama hingga 12 bulan setelah serah terima kunci.'
    }
  ];

  return (
    <div className="space-y-20 pb-16">
      {/* 1. Hero Section */}
      <HomeHero onNavigateToContact={() => onNavigate('contact')} />

      {/* 2. Service Highlight Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Service Left side description with image */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs bg-red-600/15 text-red-500 font-extrabold uppercase tracking-widest px-3 py-1 rounded">
              Layanan Utama
            </span>
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white leading-tight">
              KAMI MENAWARKAN TOTAL SOLUSI KONSTRUKSI
            </h2>
            <p className="text-sm text-zinc-400 font-light leading-relaxed">
              Tim insinyur dan mandor ahli Alparsa memastikan proses pembangunan berjalan lancar tanpa pembengkakan biaya (overbudget) dan keterlambatan waktu (delayed). Kami mengontrol mutu besi beton, beton readymix berkualitas tinggi, dan pengerjaan arsitektural yang presisi.
            </p>

            {/* Optimized image with Aspect Ratio constraint & lightweight bg fallback */}
            <div className="relative w-full aspect-[16/10] bg-zinc-800 rounded-xl overflow-hidden shadow-2xl border border-zinc-800">
              <img
                src={getOptimizedUrl(IMAGES.serviceHighlightMockup, 800)}
                alt="Gambar Arsitek Layanan Konstruksi Alparsa"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover float-animation"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-black/60 backdrop-blur-md p-3.5 rounded border border-white/10">
                <span className="text-xs font-bold text-white uppercase tracking-wider">Perencanaan Teknis 3D Detail</span>
                <span className="text-[10px] text-zinc-400 font-mono">100% Akurat</span>
              </div>
            </div>
          </div>

          {/* Service Right side 4-column Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {mainServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-zinc-900 border border-zinc-800 hover:border-red-600/50 p-6 rounded-xl hover:-translate-y-1 transition-all duration-300 group shadow-md"
              >
                <div className="p-3 bg-zinc-950 rounded-lg w-fit border border-zinc-800 group-hover:bg-red-600/10 group-hover:border-red-500/20 transition-all">
                  {service.icon}
                </div>
                <h3 className="text-base font-bold uppercase tracking-wide text-white mt-4 mb-2 group-hover:text-red-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Project Shortcut Section (Before After Compare) */}
      <section className="bg-zinc-950 border-y border-zinc-900 py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual element (Before / After Slider) - Left on desktop */}
            <div className="lg:col-span-7">
              <BeforeAfterSlider
                beforeImage={IMAGES.beforeHome}
                afterImage={IMAGES.afterHome}
                aspectClass="aspect-[16/10] md:aspect-video"
                labelBefore="SEBELUM: Struktur Kuno Rembes"
                labelAfter="SESUDAH: Renovasi Mewah Eksklusif"
              />
            </div>

            {/* Shortcut Text - Right on desktop */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs bg-red-600/15 text-red-500 font-extrabold uppercase tracking-widest px-3 py-1 rounded">
                REALISASI PORTOFOLIO
              </span>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white leading-tight">
                LIHAT PERUBAHAN NYATA STRUKTUR KAMI
              </h2>
              <p className="text-sm text-zinc-400 font-light leading-relaxed">
                Dari bangunan lama bermasalah, bocor, lapuk, hingga berubah menjadi konstruksi kokoh berselera tinggi dengan efisiensi sirkulasi udara optimal. Kami mendokumentasikan setiap kemajuan proyek agar transparan bagi pemilik hunian.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-zinc-300 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Struktur Beton SNI & Rangka Baja Presisi</span>
                </div>
                <div className="flex items-center gap-2.5 text-zinc-300 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Finishing Rapi dan Elegan Tanpa Cacat</span>
                </div>
                <div className="flex items-center gap-2.5 text-zinc-300 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Biaya Realistis Efisien Sangat Kompetitif</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => onNavigate('projects')}
                  className="px-6 py-3 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white text-xs font-bold uppercase tracking-widest rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-lg shadow-red-600/10"
                >
                  <span>Lihat Semua Proyek Alparsa</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Cost Calculator RAB Kasar Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs bg-red-600/15 text-red-500 font-extrabold uppercase tracking-widest px-3 py-1 rounded">
            TRANSparansi Anggaran
          </span>
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
            HITUNG BIAYA KONSTRUKSI ANDA
          </h2>
          <p className="text-xs md:text-sm text-zinc-400 font-light">
            Gunakan kalkulator estimasi penaksiran rencana anggaran biaya kasar (RAB) di bawah ini untuk mendapatkan proyeksi harga penawaran standar yang realistis.
          </p>
        </div>

        {/* CostCalculator component call */}
        <CostCalculator />
      </section>

      {/* 5. Testimonial Section - Up to 3 vertical cards on mobile, grid layout on desktop */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs bg-red-600/15 text-red-500 font-extrabold uppercase tracking-widest px-3 py-1 rounded">
            KATA MEREKA
          </span>
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
            TESTIMONI MITRA ALPARSA
          </h2>
          <p className="text-xs md:text-sm text-zinc-400 font-light">
            Kepuasan tertinggi kami adalah deliverable struktur fisik yang kokoh dibarengi senyum kepuasan para klien.
          </p>
        </div>

        {/* Real vertical alignment on mobile, 3-row grid on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {testimonials.map((testi, i) => (
            <div
              key={i}
              className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl flex flex-col justify-between space-y-6 shadow-md hover:border-zinc-700 transition-colors"
            >
              <div className="space-y-4">
                {/* 5 star designs */}
                <div className="flex gap-0.5 text-amber-500">
                  {[...Array(testi.rating)].map((_, index) => (
                    <Star key={index} className="w-4 h-4 fill-amber-500 shrink-0" />
                  ))}
                </div>
                <p className="text-xs md:text-sm text-zinc-300 italic leading-relaxed font-light">
                  “{testi.quote}”
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-zinc-800/80">
                <div className="w-10 h-10 rounded-full bg-zinc-800 border border-red-600/35 flex items-center justify-center font-bold text-red-500 font-mono text-sm leading-none">
                  {testi.name ? testi.name[4] || 'A' : 'A'}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">{testi.name}</h4>
                  <p className="text-[10px] text-zinc-500">{testi.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. FAQ Section (Mini Accordion on Home) */}
      <section className="bg-zinc-950 border-t border-zinc-900 py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-10 space-y-2">
            <span className="text-xs text-red-500 font-extrabold uppercase tracking-widest">Pertanyaan Umum</span>
            <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-3">TANYA JAWAB SINGKAT</h2>
            <p className="text-xs text-zinc-400 max-w-lg mx-auto font-light">
              Pertanyaan yang paling sering ditanyakan mengenai durasi konstruksi, pembuatan RAB, dan sertifikasi garansi.
            </p>
          </div>

          <div className="space-y-3">
            {homeFaqs.map((faq, idx) => (
              <div 
                key={idx}
                className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                  className="w-full py-4 px-5 text-left flex items-center justify-between text-white font-bold text-xs uppercase tracking-wider hover:bg-zinc-800/40 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-red-500 shrink-0" />
                    {faq.q}
                  </span>
                  {openFaqIndex === idx ? (
                    <Minus className="w-4 h-4 text-red-500 shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-zinc-400 shrink-0" />
                  )}
                </button>
                {openFaqIndex === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs text-zinc-400 leading-relaxed font-light border-t border-zinc-800/40">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-6">
            <button
              onClick={() => onNavigate('faq')}
              className="text-xs font-semibold text-red-500 hover:text-white transition-colors uppercase tracking-widest cursor-pointer"
            >
              Lihat Selengkapnya di Halaman FAQ →
            </button>
          </div>
        </div>
      </section>

      {/* 7. Home CTA Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative bg-gradient-to-r from-zinc-900 via-zinc-950 to-zinc-900 border border-zinc-800 rounded-2xl p-8 md:p-14 text-center overflow-hidden shadow-2xl">
          {/* Subtle Background pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(185,28,28,0.06),transparent_40%)] pointer-events-none" />
          
          <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
            <span className="text-xs bg-red-600 text-white font-extrabold uppercase tracking-widest px-3 py-1 rounded">
              KONSULTASI GRATIS
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight text-white leading-tight">
              SIAP MEMBANGUN DENGAN ALPARSA CIPTA KARYA?
            </h2>
            <p className="text-xs md:text-sm text-zinc-400 italic max-w-xl mx-auto font-light leading-relaxed">
              Diskusikan rancangan arsitektur, kalkulasi RAB rill di lapangan, atau kebutuhan renovasi ruko dan gudang dengan tim ahli kami di Bekasi tanpa pungutan biaya awal.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="https://wa.me/628122020599?text=Halo%20Alparsa%20Cipta%20Karya,%20saya%20tertarik%20untuk%20konsultasi%20pembangunan%20renovasi%20setelah%20melihat%20website%20anda"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-red-600/10"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Konsultasi via WhatsApp</span>
              </a>
              <button
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto px-8 py-3.5 border border-zinc-700 hover:border-white text-zinc-300 hover:text-white text-xs font-extrabold uppercase tracking-widest rounded-lg transition-colors cursor-pointer"
              >
                Isi Formulir Kontak
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
