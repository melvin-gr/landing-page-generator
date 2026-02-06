import { create } from 'zustand';
import {
  Purpose,
  Vibe,
  ColorPalette,
  FontPairing,
  SectionConfig,
  HeroLayout,
  GeneratedContent,
  SectionType,
} from './types';
import { ALL_SECTIONS, DEFAULT_SECTIONS_BY_PURPOSE } from './constants';

interface LandingPageStore {
  // Wizard state
  currentStep: number;
  purpose: Purpose | null;
  vibe: Vibe | null;
  colorPalette: ColorPalette | null;
  fontPairing: FontPairing | null;
  sections: SectionConfig[];
  heroLayout: HeroLayout;
  businessName: string;
  tagline: string;
  ctaText: string;

  // Generated content
  generatedContent: GeneratedContent | null;
  isGenerating: boolean;

  // Actions
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setPurpose: (purpose: Purpose) => void;
  setVibe: (vibe: Vibe) => void;
  setColorPalette: (palette: ColorPalette) => void;
  setFontPairing: (pairing: FontPairing) => void;
  setSections: (sections: SectionConfig[]) => void;
  toggleSection: (sectionType: SectionType) => void;
  moveSectionUp: (index: number) => void;
  moveSectionDown: (index: number) => void;
  setHeroLayout: (layout: HeroLayout) => void;
  setBusinessName: (name: string) => void;
  setTagline: (tagline: string) => void;
  setCtaText: (text: string) => void;
  setGeneratedContent: (content: GeneratedContent) => void;
  setIsGenerating: (isGenerating: boolean) => void;
  reset: () => void;
}

const getDefaultSections = (purpose?: Purpose | null): SectionConfig[] => {
  const enabledSections = purpose ? DEFAULT_SECTIONS_BY_PURPOSE[purpose] : ['hero', 'features', 'cta', 'footer'];
  return ALL_SECTIONS.map((type, index) => ({
    type,
    enabled: enabledSections.includes(type),
    order: index,
  }));
};

const initialState = {
  currentStep: 0,
  purpose: null as Purpose | null,
  vibe: null as Vibe | null,
  colorPalette: null as ColorPalette | null,
  fontPairing: null as FontPairing | null,
  sections: getDefaultSections(),
  heroLayout: 'centered' as HeroLayout,
  businessName: '',
  tagline: '',
  ctaText: 'Get Started',
  generatedContent: null as GeneratedContent | null,
  isGenerating: false,
};

export const useLandingPageStore = create<LandingPageStore>((set, get) => ({
  ...initialState,

  setStep: (step) => set({ currentStep: step }),
  nextStep: () => set((state) => ({ currentStep: Math.min(state.currentStep + 1, 6) })),
  prevStep: () => set((state) => ({ currentStep: Math.max(state.currentStep - 1, 0) })),

  setPurpose: (purpose) =>
    set({
      purpose,
      sections: getDefaultSections(purpose),
    }),

  setVibe: (vibe) => set({ vibe }),
  setColorPalette: (palette) => set({ colorPalette: palette }),
  setFontPairing: (pairing) => set({ fontPairing: pairing }),
  setSections: (sections) => set({ sections }),

  toggleSection: (sectionType) =>
    set((state) => ({
      sections: state.sections.map((s) =>
        s.type === sectionType && s.type !== 'hero' && s.type !== 'footer'
          ? { ...s, enabled: !s.enabled }
          : s
      ),
    })),

  moveSectionUp: (index) =>
    set((state) => {
      if (index <= 0) return state;
      const newSections = [...state.sections];
      [newSections[index - 1], newSections[index]] = [newSections[index], newSections[index - 1]];
      return { sections: newSections.map((s, i) => ({ ...s, order: i })) };
    }),

  moveSectionDown: (index) =>
    set((state) => {
      if (index >= state.sections.length - 1) return state;
      const newSections = [...state.sections];
      [newSections[index], newSections[index + 1]] = [newSections[index + 1], newSections[index]];
      return { sections: newSections.map((s, i) => ({ ...s, order: i })) };
    }),

  setHeroLayout: (layout) => set({ heroLayout: layout }),
  setBusinessName: (name) => set({ businessName: name }),
  setTagline: (tagline) => set({ tagline }),
  setCtaText: (text) => set({ ctaText: text }),
  setGeneratedContent: (content) => set({ generatedContent: content }),
  setIsGenerating: (isGenerating) => set({ isGenerating }),
  reset: () => set(initialState),
}));
