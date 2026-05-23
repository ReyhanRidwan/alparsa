import { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Construction, Coins, Clock, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type FaqCategory = 'all' | 'layanan' | 'biaya' | 'waktu';

interface FaqItem {
  id: number;
  category: FaqCategory;
  q: string;
  a: string;
}

export default function FaqView() {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('all');
  const [openIds, setOpenIds] = useState<number[]>([1, 4]); // open some by default for visual aesthetics

  const faqCategories = [
    { id: 'all', label: 'Semua Pertanyaan', icon: null },
    { id: 'layanan', label: 'Jasa & Layanan', icon: <Construction className="w-4 h-4 shrink-0" /> },
    { id: 'biaya', label: 'Biaya & Mekanisme', icon: <Coins className="w-4 h-4 shrink-0" /> },
    { id: 'waktu', label: 'Waktu & Garansi', icon: <Clock className="w-4 h-4 shrink-0" /> }
  ];

  const faqs: FaqItem[] = [
    // Layanan
    {
      id: 1,
      category: 'layanan',
      q: 'Macam layanan apa saja yang dilingkupi CV Alparsa Cipta Karya?',
      a: 'Kami melayani jasa bangun rumah tinggal dari nol, renovasi rumah satu atau dua lantai, renovasi ruko komersial, perancangan desain arsitektur 3D lengkap dengan Detail Engineering Design (DED), pengerjaan custom furniture interior, serta pengawasan mandor struktural di area Bekasi dan sekitarnya.'
    },
    {
      id: 2,
      category: 'layanan',
      q: 'Apakah saya bisa menggunakan jasa arsitek Alparsa saja tanpa kontraktor pembangunannya?',
      a: 'Bisa. Kami melayani pembuatan gambar kerja arsitektur lengkap beserta visualisasi rendering 3D. Jika dikemudian hari Anda mempercayakan proses konstruksi sipilnya kepada kami, maka biaya desain arsitektur yang sudah dibayarkan akan dikurangkan (diskon 100% cashback) dari nilai kontrak konstruksi akhir.'
    },
    {
      id: 3,
      category: 'layanan',
      q: 'Bagaimana draf izin urusan PBG (Persetujuan Bangunan Gedung) / IMB di Bekasi?',
      a: 'Kami siap membantu mengurus dokumen kelengkapan berkas teknis, mencakup gambar denah bersertifikat kualifikasi arsitek, guna proses pelaporan IMB/PBG ke dinas terkait di Kabupaten Bekasi maupun Kota Bekasi.'
    },
    // Biaya
    {
      id: 4,
      category: 'biaya',
      q: 'Berapa standar estimasi biaya membangun per meter persegi (m²) di Alparsa?',
      a: 'Biaya ditentukan oleh spesifikasi material pilihan Anda. Kelas Standar berkisar Rp 3,5jt - Rp 4jt / m², Kelas Medium berkisar Rp 4,5jt - Rp 5,2jt / m², dan Kelas Premium (Luxury) berkisar Rp 6jt - Rp 7,5jt / m² ke atas. Hubungi tim estimator kami untuk penaksiran detail berdasarkan blueprint Anda.'
    },
    {
      id: 5,
      category: 'biaya',
      q: 'Bagaimana pembagian termin penagihan pembayaran dilakukan?',
      a: 'Kami membagi pembayaran menjadi 4 atau 5 termin termin resmi. Termin pertama dibayarkan setelah penandatanganan Kontrak Perjanjian Kerja (SPK) untuk mobilisasi tukang & pembelanjaan besi awal, dilanjutkan termin berikutnya proporsional dengan verifikasi penilai progress fisik lapangan (contoh: 25% pondasi dasar, 50% struktur cor slab floor, 75% atap, 100% serah terima kunci).'
    },
    {
      id: 6,
      category: 'biaya',
      q: 'Apakah ada potensi biaya tambahan tiba-tiba (Hidden Fee) saat pengerjaan?',
      a: 'Tidak ada hidden fee di Alparsa. Seluruh jenis pengerjaan, kuantiti adukan, luas besi, dan jenis cat yang tertulis di Rencana Anggaran Biaya (RAB) bersifat mengunci. Penambahan biaya hanya terjadi apabila Anda sebagai pemilik rumah menyerahkan permintaan perubahan material tertulis (Addendum Kontrak).'
    },
    // Waktu
    {
      id: 7,
      category: 'waktu',
      q: 'Berapa lama estimasi durasi selesai pembangunan rumah tinggal?',
      a: 'Untuk rumah tinggal 1 lantai dengan luas di bawah 120 m² biasanya memerlukan waktu 3 hingga 4 bulan. Sedangkan untuk bangunan tinggal 2 lantai dengan struktur bertingkat kompleks memerlukan waktu berkisar 5 hingga 8 bulan, bergantung sirkulasi cuaca rill di lapangan.'
    },
    {
      id: 8,
      category: 'waktu',
      q: 'Bagaimana garansi perbaikan pasca serah terima rumah dilakukan?',
      a: 'Kami menerbitkan Surat Garansi Pemeliharaan selama 3 bulan untuk kebocoran pipa instalasi air / genteng atap bocor, dan Garansi Struktur utama konstruksi hingga 12 bulan penuh. Tim tanggap cepat kami akan mengunjungi lokasi Anda di Bekasi dalam kurun waktu 1x24 jam setelah pelaporan keluhan.'
    },
    {
      id: 9,
      category: 'waktu',
      q: 'Apakah Alparsa menyediakan jaminan asuransi keterlambatan penyelesaian?',
      a: 'Ya. Di dalam Surat Perjanjian Kerja (SPK) terdapat klausul penalti sanksi keterlambatan harian sebesar 1 mil/hari dari sisa nilai kontrak riil jika pengerjaan terlambat disebabkan kelalaian kru pembangun kami, menjamin ketepatan waktu serah terima properti Anda.'
    }
  ];

  const filteredFaqs = activeCategory === 'all' 
    ? faqs 
    : faqs.filter(f => f.category === activeCategory);

  const toggleFaq = (id: number) => {
    if (openIds.includes(id)) {
      setOpenIds(openIds.filter(item => item !== id));
    } else {
      setOpenIds([...openIds, id]);
    }
  };

  return (
    <div className="space-y-12 pb-16">
      
      {/* Title Header */}
      <section className="max-w-4xl mx-auto px-6 text-center space-y-4 pt-10">
        <span className="text-xs bg-orange-500/10 text-orange-500 border border-orange-500/30 font-extrabold uppercase tracking-widest px-3 py-1 rounded">
          FAQ & PANDUAN
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-white leading-tight">
          TANYA JAWAB DAN KETENTUAN ALPARSA
        </h1>
        <p className="text-xs md:text-sm text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
          Temukan jawaban atas seluruh keraguan seputar anggaran biaya konstruksi per m², jaminan kualitas material, sanksi keterlambatan harian, dan asuransi pemeliharaan atap bocor.
        </p>
      </section>

      {/* Accordion List + Navigation Categories - Minimalist Orange Theme */}
      <section className="max-w-5xl mx-auto px-6">
        
        {/* Horizontal Nav Bar Categories with minimalist orange highlighting */}
        <div className="flex flex-wrap gap-2 justify-center mb-10 border-b border-zinc-900 pb-6">
          {faqCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as FaqCategory)}
              type="button"
              className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-orange-500 text-zinc-950 shadow-md font-black'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-850'
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Filtered Interactive Accordions list */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredFaqs.map((faq) => {
              const isOpen = openIds.includes(faq.id);
              return (
                <motion.div
                  key={faq.id}
                  layout="position"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className={`bg-zinc-900/45 rounded-xl border transition-all overflow-hidden ${
                    isOpen 
                      ? 'border-orange-500/40 shadow-lg shadow-orange-500/[0.02] bg-zinc-900' 
                      : 'border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left py-4 px-6 flex items-center justify-between text-white font-bold text-xs md:text-sm uppercase tracking-wide gap-4 cursor-pointer"
                  >
                    <span className="flex items-center gap-3.5">
                      <HelpCircle className={`w-4 h-4 shrink-0 transition-colors ${isOpen ? 'text-orange-500' : 'text-zinc-500'}`} />
                      <span className="leading-tight">{faq.q}</span>
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-orange-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-zinc-500 shrink-0" />
                    )}
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="px-6 pb-5 pt-1 text-xs md:text-sm text-zinc-400 font-light leading-relaxed border-t border-zinc-800/40">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Extra contact box */}
        <div className="bg-zinc-950 rounded-2xl p-6 md:p-8 border border-zinc-900 text-center space-y-4 max-w-2xl mx-auto mt-12">
          <h4 className="text-sm font-black uppercase text-white tracking-widest">Ada Pertanyaan Khusus Yang Belum Terjawab?</h4>
          <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
            Tim estimator sipil dan arsitek Alparsa Cipta Karya siap merespon pertanyaan teknis lainnya via WhatsApp resmi 24 jam sehari.
          </p>
          <div className="pt-2">
            <a
              href="https://wa.me/628122020599?text=Halo%2520Alparsa%2520Cipta%2520Karya%252C%2520saya%2520masih%2520ada%2520pertanyaan%2520mengenai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex py-2.5 px-6 bg-zinc-900 border border-orange-500/35 hover:bg-orange-500 hover:text-zinc-950 text-orange-500 text-xs font-bold uppercase tracking-widest rounded-lg transition-all cursor-pointer"
            >
              Ajukan Tanya Langsung Sekarang
            </a>
          </div>
        </div>

      </section>

    </div>
  );
}
