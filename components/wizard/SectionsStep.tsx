'use client';

import { motion } from 'framer-motion';
import { ChevronUp, ChevronDown, Lock } from 'lucide-react';
import { SectionConfig, SectionType } from '@/lib/types';
import { SECTION_LABELS } from '@/lib/constants';

interface SectionsStepProps {
  sections: SectionConfig[];
  onToggle: (type: SectionType) => void;
  onMoveUp: (index: number) => void;
  onMoveDown: (index: number) => void;
}

export default function SectionsStep({ sections, onToggle, onMoveUp, onMoveDown }: SectionsStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">What sections do you need?</h2>
        <p className="text-gray-400">Toggle sections on/off and reorder them</p>
      </div>

      <div className="max-w-2xl mx-auto space-y-2">
        {sections.map((section, index) => {
          const info = SECTION_LABELS[section.type];
          const isLocked = section.type === 'hero' || section.type === 'footer';

          return (
            <motion.div
              key={section.type}
              layout
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${
                section.enabled
                  ? 'bg-gray-800 border border-gray-600/50'
                  : 'bg-gray-900/50 border border-gray-800/50 opacity-60'
              }`}
            >
              {/* Reorder buttons */}
              <div className="flex flex-col gap-0.5">
                <button
                  onClick={() => onMoveUp(index)}
                  disabled={index === 0}
                  className="text-gray-400 hover:text-white disabled:opacity-20 transition-colors p-0.5"
                >
                  <ChevronUp size={14} />
                </button>
                <button
                  onClick={() => onMoveDown(index)}
                  disabled={index === sections.length - 1}
                  className="text-gray-400 hover:text-white disabled:opacity-20 transition-colors p-0.5"
                >
                  <ChevronDown size={14} />
                </button>
              </div>

              {/* Emoji */}
              <span className="text-xl w-8 text-center">{info.emoji}</span>

              {/* Label */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white">{info.label}</p>
                <p className="text-xs text-gray-400">{info.description}</p>
              </div>

              {/* Toggle */}
              {isLocked ? (
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Lock size={12} />
                  Required
                </div>
              ) : (
                <button
                  onClick={() => onToggle(section.type)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${
                    section.enabled ? 'bg-blue-600' : 'bg-gray-600'
                  }`}
                >
                  <motion.div
                    className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow"
                    animate={{ left: section.enabled ? '22px' : '2px' }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
