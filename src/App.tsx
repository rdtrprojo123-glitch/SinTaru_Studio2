import React, { useState, useEffect } from 'react';
import { MkHeroExact } from './components/MkHeroExact';
import { MkHorizontalScroll } from './components/MkHorizontalScroll';
import { MkServicesDark } from './components/MkServicesDark';
import { MkLogos } from './components/MkLogos';
import { MkCta } from './components/MkCta';
import { MkFooter } from './components/MkFooter';
import { CekItrPage } from './components/CekItrPage';
import { KkprCalculatorModal } from './components/KkprCalculatorModal';
import { ZoneDetailModal } from './components/ZoneDetailModal';
import { GisMapModal } from './components/GisMapModal';
import { SpatialZone, ParcelInfo } from './types/spatial';
import { SAMPLE_PARCELS } from './data/zoningData';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'cek-itr'>(() => {
    if (typeof window !== 'undefined' && (window.location.hash === '#cek-itr' || window.location.hash === '#itr')) {
      return 'cek-itr';
    }
    return 'home';
  });

  const [selectedZone, setSelectedZone] = useState<SpatialZone | null>(null);
  const [selectedParcel, setSelectedParcel] = useState<ParcelInfo | null>(SAMPLE_PARCELS[0]);
  const [isKkprOpen, setIsKkprOpen] = useState(false);
  const [isGisMapOpen, setIsGisMapOpen] = useState(false);
  const [prefillKkprZoneCode, setPrefillKkprZoneCode] = useState<string | undefined>(undefined);
  const [prefillKkprParcel, setPrefillKkprParcel] = useState<ParcelInfo | null>(null);

  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#cek-itr' || window.location.hash === '#itr') {
        setCurrentView('cek-itr');
      } else if (currentView === 'cek-itr') {
        setCurrentView('home');
      }
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [currentView]);

  const handleOpenCekItr = () => {
    window.location.hash = '#cek-itr';
    setCurrentView('cek-itr');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    window.location.hash = '#mkh';
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenKkprGeneral = () => {
    setPrefillKkprParcel(null);
    setPrefillKkprZoneCode(undefined);
    setIsKkprOpen(true);
  };

  const handleOpenKkprForZone = (zoneCode: string) => {
    setPrefillKkprParcel(null);
    setPrefillKkprZoneCode(zoneCode);
    setIsKkprOpen(true);
  };

  const handleOpenKkprForParcel = (parcel: ParcelInfo) => {
    setPrefillKkprParcel(parcel);
    setPrefillKkprZoneCode(parcel.currentZoneCode);
    setIsKkprOpen(true);
  };

  if (currentView === 'cek-itr') {
    return (
      <div className="min-h-screen bg-[#24082C] text-white font-onest selection:bg-[#15803D] selection:text-white overflow-x-hidden">
        <CekItrPage
          onBackToHome={handleBackToHome}
          onOpenKkprCalc={(zoneCode) => {
            if (zoneCode) {
              handleOpenKkprForZone(zoneCode);
            } else {
              handleOpenKkprGeneral();
            }
          }}
        />

        <KkprCalculatorModal
          isOpen={isKkprOpen}
          onClose={() => setIsKkprOpen(false)}
          prefillParcel={prefillKkprParcel}
          prefillZoneCode={prefillKkprZoneCode}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7FB] text-[#2E0B38] font-onest selection:bg-[#15803D] selection:text-white overflow-x-hidden">
      {/* Hero Section with prominent Cek ITR primary CTA */}
      <MkHeroExact
        onOpenKkprCalc={handleOpenKkprGeneral}
        onOpenGisMap={() => setIsGisMapOpen(true)}
        onOpenCekItr={handleOpenCekItr}
      />

      {/* Pola Ruang Showcase */}
      <MkHorizontalScroll
        onSelectZone={(zone) => setSelectedZone(zone)}
        onOpenKkprForZone={handleOpenKkprForZone}
      />

      {/* Pilar Layanan Tata Ruang */}
      <MkServicesDark
        onOpenKkprCalc={handleOpenKkprGeneral}
        onOpenGisMap={() => setIsGisMapOpen(true)}
        onOpenCekItr={handleOpenCekItr}
      />

      {/* Dasar Regulasi Tata Ruang (3 Dokumen Resmi) */}
      <MkLogos />

      {/* CTA Utama Cek ITR */}
      <MkCta
        onOpenKkprCalc={handleOpenKkprGeneral}
        onOpenCekItr={handleOpenCekItr}
      />

      {/* Footer */}
      <MkFooter
        onOpenKkprCalc={handleOpenKkprGeneral}
        onOpenGisMap={() => setIsGisMapOpen(true)}
        onOpenCekItr={handleOpenCekItr}
      />

      {/* Interactive Modals */}
      <ZoneDetailModal
        zone={selectedZone}
        onClose={() => setSelectedZone(null)}
        onOpenKkpr={handleOpenKkprForZone}
      />

      <KkprCalculatorModal
        isOpen={isKkprOpen}
        onClose={() => setIsKkprOpen(false)}
        prefillParcel={prefillKkprParcel}
        prefillZoneCode={prefillKkprZoneCode}
      />

      <GisMapModal
        isOpen={isGisMapOpen}
        onClose={() => setIsGisMapOpen(false)}
        selectedParcel={selectedParcel}
        onSelectParcel={(parcel) => setSelectedParcel(parcel)}
        onOpenKkprForParcel={handleOpenKkprForParcel}
      />
    </div>
  );
}
