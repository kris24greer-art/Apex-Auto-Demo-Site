import { useState } from 'react';
import { ComparisonAndFaq } from './components/ComparisonAndFaq';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PackageEstimator, type EstimateTransfer } from './components/PackageEstimator';
import { ProtectionExplorer } from './components/ProtectionExplorer';
import { QuoteSection } from './components/QuoteSection';
import { ReviewsAndProcess } from './components/ReviewsAndProcess';
import { TransformationStudio } from './components/TransformationStudio';
import type { CoverageTierId, FilmFinishId, VehicleClassId } from './data/studioData';

export default function App() {
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [estimatorPreset, setEstimatorPreset] = useState<
    { vehicleClass: VehicleClassId; ppf: CoverageTierId; finish: FilmFinishId } | undefined
  >(undefined);
  const [estimateTransfer, setEstimateTransfer] = useState<EstimateTransfer | undefined>(undefined);

  const navigateToSection = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestQuote = (serviceName: string) => {
    setPreselectedService(serviceName);
    navigateToSection('quote');
  };

  const handleConfigureEstimate = (preset: {
    vehicleClass: VehicleClassId;
    ppf: CoverageTierId;
    finish: FilmFinishId;
  }) => {
    setEstimatorPreset(preset);
    navigateToSection('estimator');
  };

  const handleLockEstimate = (transfer: EstimateTransfer) => {
    setEstimateTransfer(transfer);
    navigateToSection('quote');
  };

  return (
    <div className="min-h-screen bg-[#0a0b0d] text-[#f4f5f3]">
      <Header onNavigateSection={navigateToSection} />

      <main>
        <Hero onBookConsultation={() => navigateToSection('quote')} />
        <ProtectionExplorer onConfigureEstimate={handleConfigureEstimate} />
        <TransformationStudio onRequestQuote={handleRequestQuote} />
        <ComparisonAndFaq />
        <PackageEstimator preset={estimatorPreset} onLockEstimate={handleLockEstimate} />
        <ReviewsAndProcess />
        <QuoteSection
          preselectedService={preselectedService}
          estimateTransfer={estimateTransfer}
        />
      </main>

      <Footer onNavigateSection={navigateToSection} />
    </div>
  );
}
