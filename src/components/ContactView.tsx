import { useState, ChangeEvent, FormEvent } from 'react';
import { Mail, Phone, MapPin, Instagram, CheckCircle2, Clock, Map, Navigation, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    nama: '',
    phone: '',
    email: '',
    layanan: 'Bangun Rumah Baru',
    pesan: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  // Convert form data into WhatsApp draft URL
  const getWhatsAppDraftUrl = () => {
    const baseUrl = 'https://wa.me/628122020599';
    const text = `Halo Alparsa Cipta Karya, saya ingin berkonsultasi mengenai rencana proyek saya.\n\n*Nama:* ${formData.nama}\n*No WA:* ${formData.phone || '-'}\n*Email:* ${formData.email || '-'}\n*Jenis Pekerjaan:* ${formData.layanan}\n*Pesan Khusus:* ${formData.pesan}`;
    return `${baseUrl}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* Title Header */}
      <section className="max-w-4xl mx-auto px-6 text-center space-y-4 pt-10">
        <span className="text-xs bg-red-600/15 text-red-500 font-extrabold uppercase tracking-widest px-3 py-1 rounded">
          KONTAK & JADWAL
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-white leading-tight">
          MULAI RENOVASI & BANGUN HARI INI
        </h1>
        <p className="text-xs md:text-sm text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
          Kunjungi kantor pemasaran utama kami di Bekasi, hubungi tim operator WA langsung, atau isi formulir di bawah untuk jadwalkan survey lokasi gratis.
        </p>
      </section>

      {/* Two-column Layout: Info Left, Form Right */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Elegant Zinc-900 Content Box */}
          <div className="lg:col-span-5 bg-zinc-900 border border-zinc-805 rounded-2xl p-6 md:p-10 flex flex-col justify-between space-y-8 shadow-xl">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold uppercase text-white tracking-wide">Pusat Informasi</h3>
                <p className="text-[11px] text-zinc-400">CV Alparsa Cipta Karya - Kantor Bekasi</p>
              </div>

              <hr className="border-zinc-800" />

              {/* Informational rows */}
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 text-red-500">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Lokasi Kantor Resmi</h4>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      Ruko Kemanggisan Blok O4 No 5, Cikarang Barat, Kabupaten Bekasi, Jawa Barat, Indonesia
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 text-red-500">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Nomor Handphone resmi (WA)</h4>
                    <a href="https://wa.me/628122020599" className="text-xs text-zinc-300 font-mono hover:text-white transition-colors block mt-1 font-bold">
                      +62 812-2020-599
                    </a>
                    <span className="text-[10px] text-zinc-500 mt-0.5 block">Respon cepat chat harian (08.00 - 17.00 WIB)</span>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 text-red-500">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Saluran Sosial Media</h4>
                    <a 
                      href="https://instagram.com/kontraktor.bekasi" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-xs text-zinc-300 hover:text-white transition-colors block mt-1 font-bold font-mono"
                    >
                      @kontraktor.bekasi
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 text-red-500">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Surat Elektronik Resmi</h4>
                    <span className="text-xs text-zinc-400 block mt-1 font-mono font-bold">info@alparsaciptakarya.com</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Operating constraints */}
            <div className="pt-6 border-t border-zinc-800/80 space-y-2">
              <div className="flex items-center gap-2 text-zinc-400 text-xs">
                <Clock className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Survey Bekasi & Sekitarnya: Senin s/d Sabtu</span>
              </div>
              <p className="text-[10px] text-zinc-500 italic leading-tight">
                *Pemeriksaan & pengukuran site gratis untuk wilayah Bekasi & Cikarang Barat apabila dokumen draf gambar diserahkan.
              </p>
            </div>

          </div>

          {/* Right Column: Clean Form */}
          <div className="lg:col-span-12 xl:col-span-7 bg-zinc-950 border border-zinc-900 rounded-2xl p-6 md:p-10 shadow-lg relative">
            <h3 className="text-xl font-bold uppercase text-white tracking-tight mb-2">Formulir Konsultasi Pembangunan</h3>
            <p className="text-xs text-zinc-500 mb-6">Lengkapi seluruh data di bawah, tim insinyur kami akan menghubungi Anda segera.</p>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Nama */}
                    <div className="space-y-1.5">
                      <label className="text-xs text-zinc-400 font-bold uppercase">Nama Lengkap Anda</label>
                      <input
                        type="text"
                        name="nama"
                        required
                        value={formData.nama}
                        onChange={handleChange}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-500 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none transition-colors"
                        placeholder="Contoh: Budi Santoso"
                      />
                    </div>

                    {/* No Wa */}
                    <div className="space-y-1.5">
                      <label className="text-xs text-zinc-400 font-bold uppercase">Nomor WhatsApp Aktif</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-500 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none transition-colors"
                        placeholder="Contoh: 0812-3456-xxxx"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-xs text-zinc-400 font-bold uppercase">Alamat Email (Opsional)</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-500 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none transition-colors"
                        placeholder="Contoh: budi@gmail.com"
                      />
                    </div>

                    {/* Pekerjaan / Layanan Dropdown */}
                    <div className="space-y-1.5">
                      <label className="text-xs text-zinc-400 font-bold uppercase">Kategori Layanan Proyek</label>
                      <select
                        name="layanan"
                        value={formData.layanan}
                        onChange={handleChange}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-500 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none transition-colors"
                      >
                        <option value="Bangun Rumah Baru">Bangun Rumah baru</option>
                        <option value="Renovasi Lantai / Atap">Renovasi Lantai / Atap</option>
                        <option value="Arsitektur & Gambar 3D">Arsitektur & Gambar 3D</option>
                        <option value="Pekerjaan Ruko Dan Komersial">Ruko Dan Tempat Komersial</option>
                        <option value="Desain Interior Custom">Desain Interior Custom</option>
                        <option value="Jasa Supervisi Sipil">Jasa Supervisi Sipil</option>
                      </select>
                    </div>
                  </div>

                  {/* Pesan */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-zinc-400 font-bold uppercase">Jelaskan Detail Rencana Proyek (Luas, Lokasi, Budget)</label>
                    <textarea
                      name="pesan"
                      rows={5}
                      required
                      value={formData.pesan}
                      onChange={handleChange}
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-500 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none transition-colors resize-none"
                      placeholder="Contoh: Rencana bangun rumah 2 lantai luas tanah 120 m2 di perumahan Cikarang Barat, estimasi pengerjaan bulan Agustus depan."
                    />
                  </div>

                  {/* Form Submission Button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-red-600 hover:bg-red-700 active:bg-red-850 text-white text-xs font-bold uppercase tracking-widest rounded-lg transition-all cursor-pointer shadow-lg shadow-red-600/10 flex items-center justify-center gap-2"
                  >
                    <span>Kirim formulir konsultasi</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 bg-zinc-900 border border-zinc-800 rounded-xl text-center space-y-6 flex flex-col items-center justify-center my-10"
                >
                  <div className="p-4 bg-emerald-600/10 rounded-full border border-emerald-500/20 text-emerald-500">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-lg font-black uppercase text-white tracking-wide">FORMULIR BERHASIL TERKIRIM!</h4>
                    <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
                      Terima kasih Bpk/Ibu <strong className="text-white">{formData.nama}</strong>. Data rencana konsultasi pembangunan {formData.layanan} telah masuk ke antrean administrator Alparsa Cipta Karya.
                    </p>
                  </div>
                  
                  {/* WhatsApp forwarder button */}
                  <div className="pt-2 w-full max-w-sm space-y-3">
                    <a
                      href={getWhatsAppDraftUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold uppercase tracking-widest rounded-lg flex items-center justify-center gap-1.5 shadow transition-all cursor-pointer"
                    >
                      <span>Kirim Salinan ke WhatsApp Operator</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-[11px] text-zinc-500 hover:text-white uppercase font-bold tracking-widest cursor-pointer"
                    >
                      Kembali Isi Formulir Baru
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* Map Section - Simulated interactive Google Maps canvas */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-lg font-black uppercase tracking-tight text-white flex items-center gap-2">
                <Map className="w-5 h-5 text-red-500 shrink-0" />
                PETA LOKASI KANTOR ALPARSA
              </h3>
              <p className="text-xs text-zinc-500">Ruko Kemanggisan Blok O4 No 5, Cikarang Barat, Kabupaten Bekasi</p>
            </div>
            
            <a
              href="https://maps.google.com/?q=Ruko+Kemanggisan+Cikarang+Barat"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 hover:border-red-600 hover:bg-red-600/10 text-white text-xs font-bold uppercase tracking-widest rounded-lg flex items-center gap-2 transition-all cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5 text-red-500" />
              <span>Buka Google Maps Asli</span>
            </a>
          </div>

          {/* Interactive Map Visual Mockup using Tailwind styled blocks */}
          <div className="relative w-full h-[400px] bg-zinc-950 border border-zinc-900 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center">
            
            {/* Visual Grid / stylized vector background */}
            <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06),transparent_80%),linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
            
            {/* Mock Roads */}
            <div className="absolute top-[35%] left-0 right-0 h-10 bg-zinc-900/60 pointer-events-none" />
            <div className="absolute top-0 bottom-0 left-[60%] w-12 bg-zinc-900/60 pointer-events-none" />
            <div className="absolute top-[50%] left-0 right-0 h-12 bg-zinc-900/60 rotate-6 pointer-events-none" />

            {/* Mock Landmarks */}
            <div className="absolute top-[10%] left-[20%] p-3 bg-zinc-900 rounded-lg text-[9px] text-zinc-500 border border-zinc-850">
              POLRES METRO BEKASI
            </div>
            <div className="absolute bottom-[10%] right-[30%] p-3 bg-zinc-900 rounded-lg text-[9px] text-zinc-500 border border-zinc-850">
              STASIUN CIKARANG
            </div>
            <div className="absolute top-[60%] left-[10%] p-3 bg-zinc-900 rounded-lg text-[9px] text-zinc-500 border border-zinc-850">
              GERBANG TOL CIKARANG BARAT
            </div>

            {/* Pulsing Interative Pin Logo Alparsa */}
            <div className="relative z-10 flex flex-col items-center">
              {/* Outer pulsing ring */}
              <div className="absolute w-20 h-20 bg-red-600/20 rounded-full animate-ping pointer-events-none" />
              <div className="absolute w-12 h-12 bg-red-600/30 rounded-full animate-pulse pointer-events-none" />

              {/* Pin representation */}
              <div className="w-14 h-14 bg-red-600 rounded-full shadow-2xl border-4 border-white flex items-center justify-center cursor-pointer hover:scale-110 active:scale-95 transition-transform duration-300 relative">
                <MapPin className="w-7 h-7 text-white fill-white animate-bounce" />
              </div>

              {/* Details card attached */}
              <div className="mt-4 bg-zinc-900/95 border border-zinc-800 p-4 rounded-xl shadow-2xl text-center max-w-xs whitespace-normal backdrop-blur-md">
                <span className="text-[9px] font-bold text-red-500 tracking-widest uppercase block">KANTOR UTAMA KAMI</span>
                <h4 className="text-xs font-extrabold text-white uppercase mt-1">CV Alparsa Cipta Karya</h4>
                <p className="text-[10px] text-zinc-400 font-light mt-1.5 leading-relaxed">
                  Ruko Kemanggisan Blok O4 No 5, Bekasi
                </p>
                <a
                  href="https://maps.google.com/?q=Ruko+Kemanggisan+Cikarang+Barat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-2.5 py-1.5 px-3 bg-red-600 text-[10px] font-bold text-white uppercase tracking-widest rounded"
                >
                  RUTE NAVIGASI
                </a>
              </div>
            </div>

            {/* Map metadata watermark */}
            <div className="absolute bottom-4 left-4 text-[9px] text-zinc-650 font-mono tracking-wider pointer-events-none bg-black/60 px-2 py-1 rounded">
              SI-KONTRAKTOR MAP ENGINE V1.2 (BEKASI SECTOR)
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
