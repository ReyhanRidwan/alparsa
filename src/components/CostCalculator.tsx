import { useState } from 'react';
import { Calculator, Shield, Coins, Building, ArrowRight, BookOpen, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type MaterialQuality = 'standar' | 'medium' | 'premium';

export default function CostCalculator() {
  const [luas, setLuas] = useState<number>(100);
  const [lantai, setLantai] = useState<number>(1);
  const [material, setMaterial] = useState<MaterialQuality>('medium');
  const [isCalculated, setIsCalculated] = useState(true);

  // Cost configurations in IDR per m2
  const costPerMeter: Record<MaterialQuality, number> = {
    standar: 3500000,   // Rp 3.5jt / m2
    medium: 4800000,    // Rp 4.8jt / m2
    premium: 6500000    // Rp 6.5jt / m2
  };

  // Floor factors (slightly higher structural requirements for multi-floors)
  const floorFactor = 1 + (lantai - 1) * 0.08; 

  const baseCostPerMeter = costPerMeter[material];
  const totalCostPerMeter = Math.round(baseCostPerMeter * floorFactor);
  const totalRAB = totalCostPerMeter * luas;

  // Breakdown segments
  const strukturCost = Math.round(totalRAB * 0.35);
  const finishingCost = Math.round(totalRAB * 0.45);
  const mepCost = Math.round(totalRAB * 0.20);

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(num);
  };

  const materialDetails = {
    standar: {
      title: 'Standar Klasik',
      desc: 'Spesifikasi prima dengan harga optimal. Menggunakan keramik lokal berkualitas tinggi, cat tahan cuaca standar, kayu lokal pilihan, dan atap genteng metal.',
      features: ['Lantai Keramik 40x40', 'Sanitary standar lokal', 'Rangka atap baja ringan', 'Dinding bata ringan plaster aci']
    },
    medium: {
      title: 'Medium Premium',
      desc: 'Keseimbangan kenyamanan estetis & durabilitas. Menggunakan granit tile, cat premium anti-washable, kusen aluminium tebal, sanitary set TOTO, dan genteng beton.',
      features: ['Lantai Granit Tile 60x60', 'Sanitary set premium TOTO/setara', 'Kusen hias Aluminium powder coating', 'Cat interior anti-noda']
    },
    premium: {
      title: 'Luxury Premium',
      desc: 'Material kelas atas tanpa kompromi. Menggunakan lantai marmer eksklusif/granit kualitas ekspor, saniter Kohler/Grohe, pintu kayu solid jati/engineered mewah, dan kaca tempered modern.',
      features: ['Lantai Marmer / Granit Ekspor', 'Sanitary mewah Kohler/Grohe', 'Sistem kelistrikan smart-ready', 'Pintu kayu jati solid finish melamic']
    }
  };

  return (
    <div id="calculator-RAB" className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-10 text-white shadow-2xl">
      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* Left Side: Inputs */}
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-red-600/10 text-red-500 rounded-lg border border-red-500/20">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold uppercase tracking-wide">Kalkulator RAB Kasar</h3>
              <p className="text-xs text-zinc-400">Estimasi praktis untuk kebutuhan renovasi atau bangun baru</p>
            </div>
          </div>

          <hr className="border-zinc-800" />

          {/* Input Luas Bangunan */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <label className="text-zinc-300 font-medium flex items-center gap-1.5">
                <Building className="w-4 h-4 text-zinc-400" />
                Luas Bangunan Utama
              </label>
              <span className="font-mono text-white bg-zinc-800 px-2 py-0.5 rounded border border-zinc-700">
                {luas} m²
              </span>
            </div>
            <input 
              type="range"
              min="36"
              max="600"
              value={luas}
              onChange={(e) => setLuas(Number(e.target.value))}
              className="w-full accent-red-600 cursor-pointer h-2 bg-zinc-800 rounded-lg appearance-none"
            />
            <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
              <span>36 m² (Minimalis)</span>
              <span>150 m²</span>
              <span>300 m²</span>
              <span>600 m² (Komersial/Besar)</span>
            </div>
          </div>

          {/* Input Jumlah Lantai */}
          <div className="space-y-2">
            <label className="text-sm text-zinc-300 font-medium block">Jumlah Lantai</label>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setLantai(num)}
                  className={`py-2 text-sm font-bold font-mono rounded-lg border transition-all ${
                    lantai === num 
                      ? 'bg-red-600 text-white border-red-500 shadow-md' 
                      : 'bg-zinc-800 text-zinc-300 border-zinc-700 hover:bg-zinc-700'
                  }`}
                >
                  {num} Lantai
                </button>
              ))}
            </div>
          </div>

          {/* Kualitas Material */}
          <div className="space-y-2">
            <label className="text-sm text-zinc-300 font-medium block">Spesifikasi Kelas Material</label>
            <div className="grid grid-cols-3 gap-2">
              {(['standar', 'medium', 'premium'] as MaterialQuality[]).map((qty) => (
                <button
                  key={qty}
                  type="button"
                  onClick={() => setMaterial(qty)}
                  className={`py-2 px-1 text-xs font-bold rounded-lg border uppercase tracking-wider transition-all ${
                    material === qty 
                      ? 'bg-red-600 text-white border-red-500 shadow-md' 
                      : 'bg-zinc-800/60 text-zinc-400 border-zinc-800 hover:bg-zinc-800 hover:text-white'
                  }`}
                >
                  {qty === 'standar' ? 'Standar' : qty === 'medium' ? 'Medium' : 'Premium'}
                </button>
              ))}
            </div>
          </div>

          {/* Material Specs Details List */}
          <motion.div 
            layout
            className="p-4 bg-zinc-950 rounded-xl border border-zinc-800/80"
          >
            <p className="text-xs text-red-500 font-bold uppercase tracking-wider mb-1">
              Spesifikasi: {materialDetails[material].title}
            </p>
            <p className="text-xs text-zinc-400 leading-relaxed mb-3">
              {materialDetails[material].desc}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
              {materialDetails[material].features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-[11px] text-zinc-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Side: Output Breakdown */}
        <div className="flex-1 bg-zinc-950 rounded-2xl p-6 border border-zinc-800 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400 font-mono tracking-widest uppercase">Estimasi RAB Konstruksi</span>
              <span className="text-xs bg-emerald-600/10 text-emerald-500 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1 font-medium scale-90">
                <Shield className="w-3 h-3" /> Akurat 90%
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-zinc-500 block">Total Biaya Pembangunan</span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-mono break-all leading-tight">
                {formatRupiah(totalRAB)}
              </h2>
            </div>

            <div className="space-y-3 pt-3 border-t border-zinc-800/80">
              <div className="flex justify-between text-xs text-zinc-400 font-mono">
                <span>Rata-rata Biaya / m²:</span>
                <span className="text-white font-bold">{formatRupiah(totalCostPerMeter)} / m²</span>
              </div>
              <div className="flex justify-between text-xs text-zinc-400 font-mono">
                <span>Estimasi Durasi:</span>
                <span className="text-red-500 font-bold flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {luas < 150 ? '3 - 4 Bulan' : luas < 300 ? '5 - 6 Bulan' : '8 - 12 Bulan'}
                </span>
              </div>
            </div>

            {/* Breakdown Bars */}
            <div className="space-y-4 pt-4 border-t border-zinc-800/85">
              <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-widest">Rincian Alokasi Anggaran</h4>
              
              {/* Struktur */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-400">Pondasi, Balok & Struktur (35%)</span>
                  <span className="font-mono text-zinc-200">{formatRupiah(strukturCost)}</span>
                </div>
                <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-red-600 h-full rounded-full" style={{ width: '35%' }} />
                </div>
              </div>

              {/* Finishing */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-400">Dinding, Cat, Lantai & Finir (45%)</span>
                  <span className="font-mono text-zinc-200">{formatRupiah(finishingCost)}</span>
                </div>
                <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-zinc-400 h-full rounded-full" style={{ width: '45%' }} />
                </div>
              </div>

              {/* MEP */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-400">Instalasi Listrik & Pipa air (20%)</span>
                  <span className="font-mono text-zinc-200">{formatRupiah(mepCost)}</span>
                </div>
                <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-zinc-600 h-full rounded-full" style={{ width: '20%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-zinc-800">
            <a
              href="https://wa.me/628122020599?text=Halo%20Alparsa%20Cipta%20Karya,%20saya%20sudah%20mencoba%20kalkulator%20RAB%20di%20website%20dan%20ingin%20berkonsultasi%20mengenai%20proyek%20saya%20dengan%20est.%20luas%20bangunan%20sebesar%20"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white text-xs font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-red-600/20"
            >
              <span>Konsultasikan RAB Ini via WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <p className="text-[10px] text-zinc-500 text-center mt-2 leading-tight">
              *Catatan: RAB di atas merupakan komputasi estimasi awal berdasarkan harga komponen umum. RAB riil dapat bervariasi bergantung pada detail gambar arsitektur.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
