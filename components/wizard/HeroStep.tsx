'use client';

import { motion } from 'framer-motion';
import SelectionCard from '@/components/ui/SelectionCard';
import { HERO_LAYOUT_OPTIONS } from '@/lib/constants';
import { HeroLayout } from '@/lib/types';

interface HeroStepProps {
  selected: HeroLayout;
  onSelect: (layout: HeroLayout) => void;
}

export default function HeroStep({ selected, onSelect }: HeroStepProps) {
  const layoutThumbnails: Record<string, React.ReactNode> = {
    centered: (
      <div className="flex flex-col items-center justify-center h-full gap-1">
        <div className="w-12 h-1.5 bg-gray-400 rounded" />
        <div className="w-8 h-1 bg-gray-500 rounded" />
        <div className="w-6 h-2 bg-blue-500 rounded mt-1" />
      </div>
    ),
    'split-left': (
      <div className="flex h-full gap-1">
        <div className="flex-1 flex flex-col justify-center gap-1 pl-1">
          <div className="w-8 h-1.5 bg-gray-400 rounded" />
          <div className="w-6 h-1 bg-gray-500 rounded" />
          <div className="w-5 h-2 bg-blue-500 rounded mt-0.5" />
        </div>
        <div className="flex-1 bg-gray-600 rounded-r" />
      </div>
    ),
    'split-right': (
      <div className="flex h-full gap-1">
        <div className="flex-1 bg-gray-600 rounded-l" />
        <div className="flex-1 flex flex-col justify-center gap-1 pr-1">
          <div className="w-8 h-1.5 bg-gray-400 rounded" />
          <div className="w-6 h-1 bg-gray-500 rounded" />
          <div className="w-5 h-2 bg-blue-500 rounded mt-0.5" />
        </div>
      </div>
    ),
    'full-background': (
      <div className="relative h-full bg-gradient-to-br from-gray-600 to-gray-700 flex flex-col items-center justify-center gap-1">
        <div className="w-12 h-1.5 bg-white/80 rounded" />
        <div className="w-8 h-1 bg-white/50 rounded" />
        <div className="w-6 h-2 bg-blue-500 rounded mt-1" />
      </div>
    ),
    'gradient-background': (
      <div className="relative h-full bg-gradient-to-br from-blue-600 to-purple-600 flex flex-col items-center justify-center gap-1 rounded">
        <div className="w-12 h-1.5 bg-white/90 rounded" />
        <div className="w-8 h-1 bg-white/60 rounded" />
        <div className="w-6 h-2 bg-white/30 rounded mt-1" />
      </div>
    ),
    minimal: (
      <div className="flex flex-col items-center justify-center h-full gap-2">
        <div className="w-14 h-2 bg-gray-400 rounded" />
        <div className="w-6 h-2 bg-blue-500 rounded" />
      </div>
    ),
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Choose your hero layout</h2>
        <p className="text-gray-400">How should the main banner look?</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto">
        {HERO_LAYOUT_OPTIONS.map((option) => (
          <SelectionCard
            key={option.id}
            selected={selected === option.id}
            onClick={() => onSelect(option.id as HeroLayout)}
          >
            <div className="space-y-3">
              <div className="h-24 bg-gray-900 rounded-lg overflow-hidden">
                {layoutThumbnails[option.id]}
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-white">{option.label}</p>
                <p className="text-xs text-gray-400">{option.description}</p>
              </div>
            </div>
          </SelectionCard>
        ))}
      </div>
    </motion.div>
  );
}
