'use client';

import { motion } from 'framer-motion';
import { Sparkles, Loader2 } from 'lucide-react';
import { useState } from 'react';
import Button from '@/components/ui/Button';
import { CTA_OPTIONS } from '@/lib/constants';

interface DetailsStepProps {
  businessName: string;
  tagline: string;
  ctaText: string;
  isGenerating: boolean;
  onBusinessNameChange: (name: string) => void;
  onTaglineChange: (tagline: string) => void;
  onCtaTextChange: (text: string) => void;
  onGenerate: () => void;
}

const TAGLINE_SUGGESTIONS = [
  'Build something extraordinary',
  'The future starts here',
  'Simplify. Innovate. Grow.',
];

export default function DetailsStep({
  businessName,
  tagline,
  ctaText,
  isGenerating,
  onBusinessNameChange,
  onTaglineChange,
  onCtaTextChange,
  onGenerate,
}: DetailsStepProps) {
  const [customTagline, setCustomTagline] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8 max-w-xl mx-auto"
    >
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Final details</h2>
        <p className="text-gray-400">Almost there! Just a few more things</p>
      </div>

      {/* Business Name */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">Business / Project Name *</label>
        <input
          type="text"
          value={businessName}
          onChange={(e) => onBusinessNameChange(e.target.value)}
          placeholder="Enter your business name..."
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
      </div>

      {/* Tagline */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-gray-300">Tagline</label>
        {!customTagline ? (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {TAGLINE_SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => onTaglineChange(suggestion)}
                  className={`px-4 py-2 rounded-full text-sm transition-all ${
                    tagline === suggestion
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
                  }`}
                >
                  {suggestion}
                </button>
              ))}
            </div>
            <button
              onClick={() => setCustomTagline(true)}
              className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              ✏️ Type your own
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <input
              type="text"
              value={tagline}
              onChange={(e) => onTaglineChange(e.target.value)}
              placeholder="Enter your tagline..."
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
            <button
              onClick={() => setCustomTagline(false)}
              className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              ← Back to suggestions
            </button>
          </div>
        )}
      </div>

      {/* CTA Text */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-gray-300">CTA Button Text</label>
        <div className="flex flex-wrap gap-2">
          {CTA_OPTIONS.map((option) => (
            <button
              key={option}
              onClick={() => onCtaTextChange(option)}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                ctaText === option
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Generate Button */}
      <motion.div
        className="pt-4"
        whileHover={{ scale: 1.02 }}
      >
        <Button
          onClick={onGenerate}
          disabled={!businessName.trim() || isGenerating}
          size="lg"
          className="w-full text-lg"
        >
          {isGenerating ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Generating your landing page...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Generate Landing Page
            </>
          )}
        </Button>
      </motion.div>
    </motion.div>
  );
}
