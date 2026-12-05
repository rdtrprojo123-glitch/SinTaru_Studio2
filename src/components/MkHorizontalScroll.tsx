import React, { useRef, useEffect, useState } from 'react';
import { SPATIAL_ZONES } from '../data/zoningData';
import { SpatialZone } from '../types/spatial';
import { soundEffects } from '../utils/audio';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import zonaKonservasiImg from '../assets/images/zona_konservasi_pesisir_1796484546240.jpg';
import zonaKp2bImg from '../assets/images/zona_kp2b_sawah_1796484546468.jpg';
import zonaPermukimanImg from '../assets/images/zona_permukiman_purworejo_1796484546601.jpg';
import zonaPariwisataImg from '../assets/images/zona_pariwisata_menoreh_1796484547550.jpg';
import zonaIndustriImg from '../assets/images/zona_industri_yia_1796484547097.jpg';

const ZONE_IMAGE_MAP: Record<string, string> = {
  'zona-konservasi-lindung': zonaKonservasiImg,
  'zona-kp2b-purworejo': zonaKp2bImg,
  'zona-permukiman-purworejo': zonaPermukimanImg,
  'zona-pariwisata-bob': zonaPariwisataImg,
  'zona-kpi-purworejo': zonaIndustriImg,
};

interface MkHorizontalScrollProps {
  onSelectZone: (zone: SpatialZone) => void;
  onOpenKkprForZone: (zoneCode: string) => void;
}

export const MkHorizontalScroll: React.FC<MkHorizontalScrollProps> = ({
  onSelectZone,
  onOpenKkprForZone,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const containerHeight = container.offsetHeight;
      const windowHeight = window.innerHeight;

      const totalScrollable = containerHeight - windowHeight;
      if (totalScrollable <= 0) return;

      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / totalScrollable));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const translateX = scrollProgress * 62;

  const scrollLeft = () => {
    soundEffects.playClick();
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: -420, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    soundEffects.playClick();
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: 420, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      id="pola-ruang"
      className="relative bg-[#FAF7FB] min-h-[240vh] z-10"
      style={{ isolation: 'isolate' }}
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden px-4 sm:px-8">
        {/* Clean Section Header & Scroll Arrows */}
        <div className="max-w-7xl mx-auto w-full flex items-end justify-between mb-6 z-20 gap-4">
          <div>
            <p className="text-xs font-medium text-[#581C67] mb-1">
              Zona Pemanfaatan Ruang
            </p>
            <h2 className="font-onest font-bold text-2xl sm:text-3xl text-[#2E0B38]">
              Pola Ruang Kabupaten Purworejo
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={scrollLeft}
              className="w-10 h-10 rounded-xl border border-[#581C67]/20 hover:border-[#581C67] bg-white flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
              aria-label="Geser ke kiri"
            >
              <ChevronLeft className="w-5 h-5 text-[#2E0B38]" />
            </button>
            <button
              type="button"
              onClick={scrollRight}
              className="w-10 h-10 rounded-xl border border-[#581C67]/20 hover:border-[#581C67] bg-white flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
              aria-label="Geser ke kanan"
            >
              <ChevronRight className="w-5 h-5 text-[#2E0B38]" />
            </button>
          </div>
        </div>

        {/* Horizontal Track */}
        <div
          ref={trackRef}
          className="flex items-stretch gap-6 transition-transform duration-100 ease-out will-change-transform pb-4 overflow-x-auto lg:overflow-visible no-scrollbar"
          style={{
            transform: `translate3d(-${translateX}%, 0, 0)`,
          }}
        >
          {/* Intro Card in Deep Mangosteen Purple */}
          <div className="w-[340px] sm:w-[400px] shrink-0 bg-[#24082C] text-white rounded-2xl p-8 sm:p-10 flex flex-col justify-between border border-[#581C67]/40">
            <div>
              <p className="text-xs font-medium text-[#4ADE80] mb-3">
                Klasifikasi Zona Utama
              </p>
              <h3 className="font-onest font-bold text-3xl sm:text-4xl text-white leading-tight">
                Pola Ruang <span className="font-spectral italic font-normal text-[#4ADE80]">Wilayah</span>
              </h3>
              <p className="text-sm text-[#D8C7DE] leading-relaxed mt-4">
                Distribusi resmi peruntukan ruang daratan, kawasan lindung geologi &amp; pesisir, lahan pangan berkelanjutan KP2B, serta kawasan permukiman dan industri Kabupaten Purworejo.
              </p>
            </div>

            <div className="pt-6 border-t border-white/15">
              <button
                type="button"
                onClick={() => {
                  soundEffects.playClick();
                  onSelectZone(SPATIAL_ZONES[0]);
                }}
                className="w-full py-3.5 px-5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>Lihat Rincian Zona</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Spatial Zone Cards */}
          {SPATIAL_ZONES.map((zone, idx) => {
            const imgSrc = ZONE_IMAGE_MAP[zone.id] || zone.imageUrl;
            return (
              <article
                key={zone.id}
                className="w-[320px] sm:w-[380px] shrink-0 bg-white border border-[#581C67]/14 hover:border-[#15803D] rounded-2xl overflow-hidden transition-colors duration-200 flex flex-col justify-between group"
              >
                <button
                  type="button"
                  onClick={() => {
                    soundEffects.playClick();
                    onSelectZone(zone);
                  }}
                  aria-label={`Lihat detail zona ${zone.name}`}
                  className="relative h-56 overflow-hidden bg-[#2E0B38] w-full text-left cursor-pointer block"
                >
                  {!imgErrors[zone.id] ? (
                    <img
                      src={imgSrc}
                      alt={zone.name}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [zone.id]: true }))
                      }
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#2E0B38]">
                      <span className="font-mono text-2xl font-bold text-[#4ADE80] tracking-wider">
                        {zone.code}
                      </span>
                      <span className="font-onest font-semibold text-sm text-white mt-1">
                        {zone.name}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#24082C]/85 via-[#24082C]/20 to-transparent pointer-events-none" />

                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white font-mono text-xs tabular-nums">
                    <span>KDB {zone.kdbMax}%</span>
                    <span aria-hidden="true">·</span>
                    <span>KLB {zone.klbMax}</span>
                    <span aria-hidden="true">·</span>
                    <span>KDH {zone.kdhMin}%</span>
                    <span aria-hidden="true">·</span>
                    <span>GSB {zone.gsbMin}m</span>
                  </div>
                </button>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5E4766] mb-2">
                      <span className="font-mono font-bold text-[#581C67]">
                        {String(idx + 1).padStart(2, '0')}. {zone.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{zone.categoryLabel}</span>
                    </div>
                    <h3 className="font-onest font-bold text-lg text-[#2E0B38] group-hover:text-[#15803D] transition-colors mb-2 leading-snug">
                      {zone.name}
                    </h3>
                    <p className="text-xs text-[#5E4766] line-clamp-2 leading-relaxed">
                      {zone.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#581C67]/10 flex items-center justify-between text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => {
                        soundEffects.playClick();
                        onSelectZone(zone);
                      }}
                      className="inline-flex items-center gap-1.5 text-[#2E0B38] hover:text-[#15803D] cursor-pointer text-left transition-colors"
                    >
                      <span>Detail Zonasi</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#15803D]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        soundEffects.playClick();
                        onOpenKkprForZone(zone.code);
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-[#2E0B38] hover:bg-[#15803D] text-white font-semibold text-xs transition-colors cursor-pointer"
                    >
                      Uji Kaveling
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
