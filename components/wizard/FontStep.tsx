'use client';

import { motion } from 'framer-motion';
import SelectionCard from '@/components/ui/SelectionCard';
import { FONT_PAIRINGS } from '@/lib/constants';
import { FontPairing } from '@/lib/types';

interface FontStepProps {
  selected: FontPairing | null;
  onSelect: (pairing: FontPairing) => void;
}

export default function FontStep({ selected, onSelect }: FontStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Pick your fonts</h2>
        <p className="text-gray-400">Choose a font pairing for headings and body text</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {FONT_PAIRINGS.map((pairing) => (
          <SelectionCard
            key={pairing.id}
            selected={selected?.id === pairing.id}
            onClick={() => onSelect(pairing)}
          >
            <div className="space-y-3 py-2">
              <p className="text-xs text-blue-400 font-medium uppercase tracking-wider">
                {pairing.name}
              </p>
              <div className="space-y-2 bg-gray-900/50 rounded-xl p-4">
                <p
                  className="text-xl text-white leading-tight"
                  style={{ fontFamily: `'${pairing.heading}', sans-serif`, fontWeight: pairing.headingWeight }}
                >
                  The Quick Brown Fox
                </p>
                <p
                  className="text-sm text-gray-300 leading-relaxed"
                  style={{ fontFamily: `'${pairing.body}', sans-serif`, fontWeight: pairing.bodyWeight }}
                >
                  Jumps over the lazy dog. The five boxing wizards jump quickly at dawn.
                </p>
              </div>
              <div className="flex gap-2 text-xs text-gray-500">
                <span className="bg-gray-800 px-2 py-0.5 rounded">{pairing.heading}</span>
                <span className="text-gray-600">+</span>
                <span className="bg-gray-800 px-2 py-0.5 rounded">{pairing.body}</span>
              </div>
            </div>
          </SelectionCard>
        ))}
      </div>
    </motion.div>
  );
}
