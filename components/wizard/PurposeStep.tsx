'use client';

import { motion } from 'framer-motion';
import SelectionCard from '@/components/ui/SelectionCard';
import { PURPOSE_OPTIONS } from '@/lib/constants';
import { Purpose } from '@/lib/types';

interface PurposeStepProps {
  selected: Purpose | null;
  onSelect: (purpose: Purpose) => void;
}

export default function PurposeStep({ selected, onSelect }: PurposeStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">What&apos;s this landing page for?</h2>
        <p className="text-gray-400">Choose the type that best fits your project</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {PURPOSE_OPTIONS.map((option) => (
          <SelectionCard
            key={option.id}
            selected={selected === option.id}
            onClick={() => onSelect(option.id)}
          >
            <div className="flex flex-col items-center text-center gap-2 py-2">
              <span className="text-3xl">{option.emoji}</span>
              <span className="text-sm font-semibold text-white">{option.label}</span>
              <span className="text-xs text-gray-400">{option.description}</span>
            </div>
          </SelectionCard>
        ))}
      </div>
    </motion.div>
  );
}
