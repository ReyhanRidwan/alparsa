import { Hammer, Paintbrush, Compass, Sliders, CheckCircle2, FileText, BadgeCheck, MessageSquare } from 'lucide-react';
import { IMAGES, getOptimizedUrl } from '../constants/images';

export default function ServicesView() {
  const serviceList = [
    {
      id: 1,
      title: 'PEMBANGUNAN RUMAH BARU',
      desc: 'Layanan konstruksi komprehensif mulai dari pembersihan lahan awal, pemancangan pondasi bore pile / batu kali, perakitan balok pembesian standar SNI, pengerjaan struktur beton bertulang, hingga atap baja ringan bergaransi.',
      img: IMAGES.serviceNewBuild,
      icon: <Hammer className="w-6 h-6 text-red-500" />,
      features: [
        'Konstruksi sipil struktur beton bertulang SNI',
        'Rangka atap baja ringan zincalume tebal bergaransi resmi',
        'Pemasangan instalasi listrik (pipa conduit, fitting broco, kabel supreme)',
        'Dinding bata merah / bata ringan standar presisi finishing plester aci mulus',
        'Sistem pembuangan limbah sirkuler & septitank kedap air anti-bocor'
      ]
    },
    {
      id: 2,
      title: 'RENOVASI TOTAL & PEKERJAAN ELEVASI',
      desc: 'Solusi peremajaan bangunan yang sudah tua maupun penambahan lantai ruko, meninggikan plafon ruangan (high-ceiling) untuk memperlancar sirkulasi udara dingin, waterproofing injeksi pada dak beton rembes, dan penguatan kolom mikro.',
      img: IMAGES.serviceRenovation,
      icon: <Paintbrush className="w-6 h-6 text-red-500" />,
      features: [
        'Penyuntikan tiang kolom beton struktural untuk peninggian lantai',
        'Waterproofing membran bakar / injeksi polyurethane anti-bocor jangka panjang',
        'Bongkar pasang lantai lama diganti granit tile 60x60 mewah',
        'Pengecatan ulang dinding eksterior luar tahan cuaca ekstrem (Weather Shield)',
        'Rancang ulang partisi sekat ruangan minimalis fungsional hemat tempat'
      ]
    },
    {
      id: 3,
      title: 'ARSITEKTUR & DESAIN INTERIOR 3D',
      desc: 'Visualisasi pra-konstruksi yang fotorealistik, pembuatan denah as-built drawing, gambar kerja (DED) lengkap dengan detail kelistrikan & pemipaan air, dipadu dengan pengerjaan custom kitchen set, backdrop TV, dan kamar mandi minimalis.',
      img: IMAGES.serviceArchitecture,
      icon: <Compass className="w-6 h-6 text-red-500" />,
      features: [
        'Pembuatan desain visual 3D fotorealistik resolusi tinggi',
        'Detail Engineering Design (DED) untuk panduan mutlak tukang sipil',
        'Layout denah ergonomis fungsionalitas ruang keluarga ramah anak',
        'Pembuatan custom kitchen set cabinet anti-rayap finishing HPL premium',
        'Desain lighting tersembunyi (mood lighting) redup nyaman di mata'
      ]
    },
    {
      id: 4,
      title: 'MANAJEMEN PROYEK & SUPERVISI SIPIL',
      desc: 'Penyediaan jasa pengawasan langsung di lapangan (supervisi sipil harian) oleh tim insinyur berlisensi untuk mengawal efisiensi belanja bahan bangunan, ketertiban tim kerja mandor tukang, dan meminimalisir deviasi progress konstruksi.',
      img: IMAGES.serviceProjectManagement,
      icon: <Sliders className="w-6 h-6 text-red-500" />,
      features: [
        'Pengawasan checklist harian kualitas adukan semen & kerapihan bata',
        'Manajemen rantai pasok material bangunan bebas mark-up harga vendor',
        'Laporan progress berkala berformat laporan fisik mingguan',
        'Penyelesaian perijinan lingkungan warga (IMB / PBG) Cikarang & Bekasi',
        'Garansi pemeliharaan pasca pengerjaan (Quality Check hand-over)'
      ]
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      
      {/* Header Section */}
      <section className="max-w-4xl mx-auto px-6 text-center space-y-4 pt-10">
        <span className="text-xs bg-red-600/15 text-red-500 font-extrabold uppercase tracking-widest px-3 py-1 rounded">
          Spesialisasi Jasa
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-white leading-tight">
          LAYANAN KAMI JELAS DAN COMPLIANT
        </h1>
        <p className="text-xs md:text-sm text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
          Semua pengerjaan di bawah bendera Alparsa Cipta Karya diawasi secara teknis oleh surveyor sipil berpengalaman, mengedepankan kualitas sambungan las pembesian dan spesifikasi adukan beton kuat tekan tinggi.
        </p>
      </section>

      {/* Grid 2 Kolom dengan layout minimalis dan shadow besar saat hover */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {serviceList.map((service) => (
            <div
              key={service.id}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-red-950/20 hover:border-red-600/30 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-6 p-6 md:p-8">
                
                {/* Visual support image with aspect ratio and fixed placeholder banner */}
                <div className="relative w-full aspect-video bg-zinc-800 rounded-xl overflow-hidden shadow-md">
                  <img
                    src={getOptimizedUrl(service.img, 1000)}
                    alt={`Layanan ${service.title}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Floating ID badge */}
                  <div className="absolute top-4 left-4 p-2 bg-red-600 text-white font-bold font-mono text-xs rounded-lg shadow-md leading-none">
                    0{service.id}
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Icon & Title */}
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-zinc-950 rounded border border-zinc-800 text-red-500 group-hover:bg-red-600/10 transition-colors">
                      {service.icon}
                    </div>
                    <h3 className="text-base md:text-lg font-black tracking-wide text-white uppercase group-hover:text-red-500 transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  {/* Main Description */}
                  <p className="text-xs md:text-sm text-zinc-400 font-light leading-relaxed">
                    {service.desc}
                  </p>

                  <hr className="border-zinc-800/80" />

                  {/* Bullet features list */}
                  <div className="space-y-2.5">
                    <p className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest font-bold">Standard Deliverables & Fitur:</p>
                    {service.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                </div>

              </div>

              {/* Instant Call CTA at bottom of card */}
              <div className="px-6 md:px-8 py-4 bg-zinc-950 border-t border-zinc-800/60 flex items-center justify-between">
                <span className="text-[10px] text-zinc-500 font-mono">Bebas Konsultasi Awal</span>
                <a
                  href={`https://wa.me/628122020599?text=Halo%2520Alparsa%2520Cipta%2520Karya%252C%2520saya%2520tertarik%2520untuk%2520berkonsultasi%2520mengenai%2520layanan%2520${encodeURIComponent(service.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-zinc-900 border border-zinc-800 hover:border-red-600 hover:text-white rounded text-zinc-300 hover:bg-red-600/10 text-xs font-bold uppercase tracking-widest cursor-pointer transition-all"
                >
                  Tanya Penawaran →
                </a>
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* Trust & Guarantee points */}
      <section className="bg-zinc-950 border-y border-zinc-900 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs text-red-500 font-bold uppercase tracking-widest">Alur Pengerjaan</span>
            <h2 className="text-2xl font-black uppercase text-white tracking-widest">4 PILAR UTAMA ALPARSA</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl space-y-2.5">
              <span className="text-2xl font-bold font-mono text-zinc-600">01</span>
              <h4 className="text-xs font-black uppercase tracking-wide text-white">Survey & Lokasi</h4>
              <p className="text-[11px] text-zinc-400 font-light leading-relaxed">Kami datang mengukur luas tanah riil, memeriksa kontur tanah keras, & melakukan uji duga beban lingkungan.</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl space-y-2.5">
              <span className="text-2xl font-bold font-mono text-zinc-600">02</span>
              <h4 className="text-xs font-black uppercase tracking-wide text-white">RAB & Gambar 3D</h4>
              <p className="text-[11px] text-zinc-400 font-light leading-relaxed">Pembuatan estimasi volume material terinci, gambar tampak 3D rill, dan penyesuaian anggaran prioritas klien.</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl space-y-2.5">
              <span className="text-2xl font-bold font-mono text-zinc-600">03</span>
              <h4 className="text-xs font-black uppercase tracking-wide text-white">SPK & Pembangunan</h4>
              <p className="text-[11px] text-zinc-400 font-light leading-relaxed">Penandatanganan Memorandum Kontrak mengikat ber-materai, dilanjutkan percepatan pembangunan harian terkontrol.</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl space-y-2.5">
              <span className="text-2xl font-bold font-mono text-zinc-600">04</span>
              <h4 className="text-xs font-black uppercase tracking-wide text-white">Handover & Garansi</h4>
              <p className="text-[11px] text-zinc-400 font-light leading-relaxed">Pembersihan limbah bangunan secara utuh, penyerahan kunci (handover), dan penerbitan sertifikat jaminan struktur.</p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
