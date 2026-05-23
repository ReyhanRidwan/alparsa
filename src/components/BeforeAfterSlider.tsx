import { useState, useRef, useEffect } from 'react';
import { getOptimizedUrl } from '../constants/images';
import { Eye, Layers } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  heightClass?: string;
  aspectClass?: string;
  labelBefore?: string;
  labelAfter?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  aspectClass = 'aspect-[16/10]',
  labelBefore = 'SEBELUM',
  labelAfter = 'SESUDAH'
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div 
      ref={containerRef}
      className={`relative w-full ${aspectClass} overflow-hidden rounded-lg bg-zinc-800 shadow-xl group border border-zinc-800/80 select-none cursor-ew-resize`}
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={() => setIsDragging(true)}
    >
      {/* Background Image (After - visible on the right when slider clips the left) */}
      <img
        src={getOptimizedUrl(afterImage, 1200)}
        alt="Hasil Setelah Konstruksi"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Foreground Image (Before - visible on the left, clipped from the right) */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img
          src={getOptimizedUrl(beforeImage, 1200)}
          alt="Kondisi Sebelum Konstruksi"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Slider Split line & Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white hover:bg-red-500 transition-colors pointer-events-none z-20 shadow-2xl"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-zinc-950 shadow-2xl flex items-center justify-center border-2 border-red-600 scale-100 group-hover:scale-110 transition-transform">
          <Layers className="w-4 h-4 text-red-600" />
        </div>
      </div>

      {/* Instruction tooltip on hover */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 bg-black/70 backdrop-blur-md text-white text-[10px] px-3 py-1 rounded-full flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <Eye className="w-3.5 h-3.5 text-red-500" />
        <span>Geser bar atau klik untuk bandingkan</span>
      </div>
    </div>
  );
}
