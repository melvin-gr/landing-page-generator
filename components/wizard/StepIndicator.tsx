'use client';

import { motion } from 'framer-motion';

const STEPS = ['Purpose', 'Vibe', 'Colors', 'Fonts', 'Sections', 'Hero', 'Details'];

interface StepIndicatorProps {
  currentStep: number;
  onStepClick: (step: number) => void;
}

export default function StepIndicator({ currentStep, onStepClick }: StepIndicatorProps) {
  return (
    <div className="w-full px-4 py-4">
      {/* Progress bar */}
      <div className="relative flex items-center justify-between max-w-2xl mx-auto">
        {/* Background line */}
        <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gray-700 -translate-y-1/2 z-0" />
        
        {/* Filled line */}
        <motion.div
          className="absolute left-0 top-1/2 h-0.5 bg-blue-500 -translate-y-1/2 z-0"
          initial={false}
          animate={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}
          transition={{ duration: 0.3 }}
        />

        {STEPS.map((step, index) => (
          <button
            key={step}
            onClick={() => index <= currentStep && onStepClick(index)}
            className={`relative z-10 flex flex-col items-center gap-1.5 ${
              index <= currentStep ? 'cursor-pointer' : 'cursor-default'
            }`}
          >
            <motion.div
              initial={false}
              animate={{
                scale: index === currentStep ? 1.2 : 1,
                backgroundColor: index <= currentStep ? '#3b82f6' : '#374151',
              }}
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
            >
              {index < currentStep ? '✓' : index + 1}
            </motion.div>
            <span className={`text-xs font-medium hidden sm:block ${
              index === currentStep ? 'text-blue-400' : index < currentStep ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {step}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
