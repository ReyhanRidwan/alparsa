import { Compass, Target, Play, ShieldAlert, Award, Star, Quote } from 'lucide-react';
import { IMAGES, getOptimizedUrl } from '../constants/images';
import { motion } from 'motion/react';

export default function AboutView() {
  const visions = [
    {
      icon: <Award className="w-5 h-5 text-red-500" />,
      title: 'KOKOH TANPA KOMPROMI',
      desc: 'Menerapkan standar kekuatan ganda pada perakitan besi kolom tulang untuk menjamin ketahanan gempa & retak struktural jangka panjang.'
    },
    {
      icon: <Target className="w-5 h-5 text-red-500" />,
      title: 'PRESISI DAN EFISIEN',
      desc: 'Setiap sudut plesteran siku 90 derajat rapi tanpa lengkung kasat mata, dipadukan pengawasan bahan bangunan bebas pembelanjaan ganda.'
    },
    {
      icon: <Compass className="w-5 h-5 text-red-500 text-center" />,
      title: 'TATA RUANG ERGONONIS',
      desc: 'Merancang tata letak ventilasi udara segar (cross ventilation) alami untuk memaksimalkan kesejukan ruangan tanpa konsumsi listrik AC AC berlebih.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="space-y-20 pb-16">
      
      {/* Editorial Header */}
      <section className="max-w-4xl mx-auto px-6 text-center space-y-4 pt-10">
        <span className="text-xs bg-red-600/15 text-red-500 font-extrabold uppercase tracking-widest px-3 py-1 rounded">
          TENTANG KAMI
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-white leading-tight">
          DIBAWAH BENDERA ALPARSA CIPTA KARYA
        </h1>
        <p className="text-xs md:text-sm text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
          Berdiri kuat sebagai pilar pembangun berdomisili di Bekasi, kami senantiasa mendedikasikan ketelitian mutlak sipil arsitektur untuk menghasilkan mahakarya properti yang bernilai artistik tinggi & kokoh lintas jaman.
        </p>
      </section>

      {/* Founder Showcase: 1 person only (Ir. Hendra Wijaya) */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
            
            {/* Artistic Founder Photo (Right on desktop grid, left on mobile) */}
            <div className="lg:col-span-5 relative h-[380px] md:h-[500px] w-full bg-zinc-805">
              <img
                src={getOptimizedUrl(IMAGES.founder, 800)}
                alt="Ir. Hendra Wijaya CEO & Founder Alparsa Cipta Karya"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top filter contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-zinc-900/60" />
              
              <div className="absolute bottom-6 left-6 right-6 lg:hidden">
                <span className="text-[10px] bg-red-600/10 text-red-500 font-mono tracking-widest uppercase py-1 px-2.5 rounded border border-red-500/25">Founder & CEO</span>
                <h3 className="text-xl font-bold uppercase text-white mt-2 tracking-tight">Ir. Hendra Wijaya</h3>
                <p className="text-xs text-zinc-400">Chief Executive Officer</p>
              </div>
            </div>

            {/* Inspiration Quote and Bio - Left on desktop grid */}
            <div className="lg:col-span-7 p-6 md:p-12 space-y-6">
              <div className="hidden lg:block space-y-1">
                <span className="text-[10px] bg-red-600/10 text-red-500 font-mono tracking-widest uppercase py-1 px-2.5 rounded border border-red-500/25">Founder & CEO</span>
                <h3 className="text-2xl font-black uppercase text-white mt-1 tracking-tight">Ir. Hendra Wijaya</h3>
                <p className="text-sm text-zinc-500">Ijazah Sarjana Arsitektur Sipil Utama</p>
              </div>

              <div className="relative">
                <Quote className="absolute -top-4 -left-4 w-10 h-10 text-red-600/20 pointer-events-none" />
                <p className="text-xs md:text-sm text-zinc-300 italic leading-relaxed font-light pl-6 relative z-10">
                  “Setiap paku yang ditanam, setiap semen yang diaduk, dan setiap tiang baja yang berdiri membawa kehormatan Alparsa. Kami tidak sekadar menumpuk batu bata; kami membangun tempat berteduh teraman di mana kenangan generasi penerus direkatkan dengan kokoh, presisi tinggi, dan tanpa kesalahan pengukuran struktural.”
                </p>
              </div>

              <div className="border-t border-zinc-800/80 pt-6 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Prinsip Kepemimpinan</h4>
                <p className="text-xs text-zinc-400 leading-relaxed font-light">
                  Di bawah bimbingan Ir. Hendra Wijaya, seluruh kru tukang bangunan dan teknisi lapangan Alparsa diwajibkan menjalani kontrol harian uji kekentalan semen (slump test) serta kerapian kelurusan dinding aci, guna menihilkan komplain di masa depan.
                </p>
                <div className="flex gap-4 items-center">
                  <div className="bg-zinc-950 p-2.5 rounded-xl border border-zinc-850 flex flex-col items-center justify-center shrink-0 w-24">
                    <span className="text-red-500 font-mono font-extrabold text-lg">15+</span>
                    <span className="text-[8px] text-zinc-500 uppercase tracking-widest">Tahun Pengalaman</span>
                  </div>
                  <div className="bg-zinc-950 p-2.5 rounded-xl border border-zinc-850 flex flex-col items-center justify-center shrink-0 w-24">
                    <span className="text-red-500 font-mono font-extrabold text-lg">350+</span>
                    <span className="text-[8px] text-zinc-500 uppercase tracking-widest">Rumah Terbangun</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Animated Visi & Misi Section */}
      <section className="bg-zinc-950 border-y border-zinc-900 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs bg-red-600/10 text-red-500 border border-red-500/20 px-3 py-1 rounded font-bold uppercase tracking-widest">Keutamaan CV Alparsa</span>
              <h2 className="text-xl md:text-3xl font-black uppercase tracking-tight text-white leading-tight">
                VISI & MISI YANG JELAS DAN TERARAH
              </h2>
              <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-light">
                CV Alparsa Cipta Karya senantiasa menjadi tolak ukur industri konstruksi lokal dengan mereduksi seluruh kompleksitas pembangunan menjadi proses yang mudah dipahami, transparan anggaran, dan tepat penyelesaiannya.
              </p>
              
              <div className="aspect-[16/10] bg-zinc-800 rounded-xl overflow-hidden border border-zinc-800 shadow">
                <img
                  src={getOptimizedUrl(IMAGES.teamConstruction, 850)}
                  alt="Kru Tukang Konstruksi Presisi Alparsa"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover filter brightness-95"
                />
              </div>
            </div>

            {/* Vision bullet sections animated staggeringly */}
            <div className="lg:col-span-7">
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-6"
              >
                {visions.map((vision, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl flex gap-4 items-start shadow hover:border-zinc-700 transition-colors"
                  >
                    <div className="p-3 bg-red-600/10 border border-red-500/20 text-red-500 rounded-xl">
                      {vision.icon}
                    </div>
                    <div className="space-y-1.5 flex-1">
                      <h3 className="text-xs md:text-sm font-black uppercase text-white tracking-wider flex items-center gap-2">
                        <span className="text-xs text-red-500 font-mono">0{idx + 1}.</span> {vision.title}
                      </h3>
                      <p className="text-xs text-zinc-400 font-light leading-relaxed">
                        {vision.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Standard of conduct check cards */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-1">
          <span className="text-xs text-zinc-500 font-mono">Spesifikasi Kerja</span>
          <h2 className="text-2xl font-black uppercase text-zinc-200">STANDAR KUALITAS PEMBESIAN BESI</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-6 bg-zinc-905 border border-zinc-850 rounded-xl">
            <h4 className="text-xs font-black uppercase tracking-wider text-red-500 mb-2">Besi SNI Polos & Ulir</h4>
            <p className="text-[11px] text-zinc-500 font-light">Diameter minimal 10mm-12mm standar SNI bersertifikat resmi untuk ketahanan gempa berkelas.</p>
          </div>
          <div className="p-6 bg-zinc-905 border border-zinc-850 rounded-xl">
            <h4 className="text-xs font-black uppercase tracking-wider text-red-500 mb-2">Beton Berspesifikasi K-250 / K-300</h4>
            <p className="text-[11px] text-zinc-500 font-light">Menggunakan adukan ready-mix teruji laboratorium silinder kubus beton untuk jaminan balok gantung kokoh.</p>
          </div>
          <div className="p-6 bg-zinc-905 border border-zinc-850 rounded-xl">
            <h4 className="text-xs font-black uppercase tracking-wider text-red-500 mb-2">Dinding Bata Ringan Hebel Hebat</h4>
            <p className="text-[11px] text-zinc-500 font-light">Pemasangan perekat mortar bermutu tinggi, dilanjutkan plaster semen pasir silika anti-retak rambut.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
