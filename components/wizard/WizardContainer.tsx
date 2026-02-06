'use client';

import { AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import StepIndicator from './StepIndicator';
import PurposeStep from './PurposeStep';
import VibeStep from './VibeStep';
import ColorStep from './ColorStep';
import FontStep from './FontStep';
import SectionsStep from './SectionsStep';
import HeroStep from './HeroStep';
import DetailsStep from './DetailsStep';
import Button from '@/components/ui/Button';
import { useLandingPageStore } from '@/lib/store';

export default function WizardContainer() {
  const router = useRouter();
  const store = useLandingPageStore();

  const canProceed = () => {
    switch (store.currentStep) {
      case 0: return store.purpose !== null;
      case 1: return store.vibe !== null;
      case 2: return store.colorPalette !== null;
      case 3: return store.fontPairing !== null;
      case 4: return true;
      case 5: return true;
      case 6: return store.businessName.trim().length > 0;
      default: return false;
    }
  };

  const handleGenerate = async () => {
    store.setIsGenerating(true);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          purpose: store.purpose,
          vibe: store.vibe,
          businessName: store.businessName,
          sections: store.sections,
          ctaText: store.ctaText,
        }),
      });

      const content = await response.json();
      store.setGeneratedContent(content);
      router.push('/preview');
    } catch (error) {
      console.error('Failed to generate:', error);
    } finally {
      store.setIsGenerating(false);
    }
  };

  const renderStep = () => {
    switch (store.currentStep) {
      case 0:
        return (
          <PurposeStep
            selected={store.purpose}
            onSelect={store.setPurpose}
          />
        );
      case 1:
        return (
          <VibeStep
            selected={store.vibe}
            onSelect={store.setVibe}
          />
        );
      case 2:
        return (
          <ColorStep
            vibe={store.vibe}
            selected={store.colorPalette}
            onSelect={store.setColorPalette}
          />
        );
      case 3:
        return (
          <FontStep
            selected={store.fontPairing}
            onSelect={store.setFontPairing}
          />
        );
      case 4:
        return (
          <SectionsStep
            sections={store.sections}
            onToggle={store.toggleSection}
            onMoveUp={store.moveSectionUp}
            onMoveDown={store.moveSectionDown}
          />
        );
      case 5:
        return (
          <HeroStep
            selected={store.heroLayout}
            onSelect={store.setHeroLayout}
          />
        );
      case 6:
        return (
          <DetailsStep
            businessName={store.businessName}
            tagline={store.tagline}
            ctaText={store.ctaText}
            isGenerating={store.isGenerating}
            onBusinessNameChange={store.setBusinessName}
            onTaglineChange={store.setTagline}
            onCtaTextChange={store.setCtaText}
            onGenerate={handleGenerate}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            ✨ PageCraft
          </h1>
          <StepIndicator currentStep={store.currentStep} onStepClick={store.setStep} />
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        <AnimatePresence mode="wait">
          {renderStep()}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="border-t border-gray-800 bg-gray-950/80 backdrop-blur-xl sticky bottom-0">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={store.prevStep}
            disabled={store.currentStep === 0}
          >
            <ChevronLeft size={18} />
            Back
          </Button>

          {store.currentStep < 6 && (
            <Button
              onClick={store.nextStep}
              disabled={!canProceed()}
            >
              Next
              <ChevronRight size={18} />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
