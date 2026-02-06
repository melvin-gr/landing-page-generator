'use client';

import { motion } from 'framer-motion';
import { Shuffle } from 'lucide-react';
import SelectionCard from '@/components/ui/SelectionCard';
import Button from '@/components/ui/Button';
import { COLOR_PALETTES } from '@/lib/constants';
import { Vibe, ColorPalette } from '@/lib/types';

interface ColorStepProps {
  vibe: Vibe | null;
  selected: ColorPalette | null;
  onSelect: (palette: ColorPalette) => void;
}

export default function ColorStep({ vibe, selected, onSelect }: ColorStepProps) {
  const palettes = vibe ? COLOR_PALETTES[vibe] : COLOR_PALETTES['clean-minimal'];

  const handleSurpriseMe = () => {
    const allPalettes = Object.values(COLOR_PALETTES).flat();
    const random = allPalettes[Math.floor(Math.random() * allPalettes.length)];
    onSelect(random);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Choose your colors</h2>
        <p className="text-gray-400">Select a color palette that matches your vision</p>
      </div>

      <div className="flex justify-center">
        <Button variant="ghost" onClick={handleSurpriseMe} size="sm">
          <Shuffle size={16} />
          Surprise me
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {palettes.map((palette) => (
          <SelectionCard
            key={palette.id}
            selected={selected?.id === palette.id}
            onClick={() => onSelect(palette)}
          >
            <div className="space-y-3">
              <p className="text-sm font-semibold text-white">{palette.name}</p>
              <div className="flex gap-1.5 h-10">
                {[palette.primary, palette.secondary, palette.accent, palette.background, palette.text].map(
                  (color, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-lg border border-gray-600/30 transition-transform hover:scale-110"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  )
                )}
              </div>
              {/* Mini preview */}
              <div
                className="rounded-lg p-3 space-y-1"
                style={{ backgroundColor: palette.background }}
              >
                <div className="text-xs font-bold" style={{ color: palette.text }}>
                  Heading Text
                </div>
                <div className="text-[10px]" style={{ color: palette.textSecondary }}>
                  Body text preview
                </div>
                <div
                  className="inline-block text-[10px] px-2 py-0.5 rounded mt-1 text-white"
                  style={{ backgroundColor: palette.primary }}
                >
                  Button
                </div>
              </div>
            </div>
          </SelectionCard>
        ))}
      </div>
    </motion.div>
  );
}
