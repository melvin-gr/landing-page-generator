'use client';

import { motion } from 'framer-motion';
import SelectionCard from '@/components/ui/SelectionCard';
import { VIBE_OPTIONS } from '@/lib/constants';
import { Vibe } from '@/lib/types';

interface VibeStepProps {
  selected: Vibe | null;
  onSelect: (vibe: Vibe) => void;
}

export default function VibeStep({ selected, onSelect }: VibeStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Pick the feel</h2>
        <p className="text-gray-400">What mood should your landing page convey?</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {VIBE_OPTIONS.map((option) => (
          <SelectionCard
            key={option.id}
            selected={selected === option.id}
            onClick={() => onSelect(option.id)}
          >
            <div className="flex flex-col gap-3">
              {/* Color preview */}
              <div className="flex gap-1 h-12 rounded-lg overflow-hidden">
                {option.preview.map((color, i) => (
                  <div
                    key={i}
                    className="flex-1 transition-transform"
                    style={{ backgroundColor: color }}
                  />
                ))}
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
