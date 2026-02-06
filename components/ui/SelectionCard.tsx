'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { ReactNode } from 'react';

interface SelectionCardProps {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}

export default function SelectionCard({ selected, onClick, children, className = '' }: SelectionCardProps) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`relative group rounded-2xl p-4 text-left transition-all duration-300 cursor-pointer
        ${selected
          ? 'bg-blue-600/20 border-2 border-blue-500 shadow-lg shadow-blue-500/20'
          : 'bg-gray-800/50 border-2 border-gray-700/50 hover:border-gray-600 hover:bg-gray-800'
        } ${className}`}
    >
      {selected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-2 right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center"
        >
          <Check size={14} className="text-white" />
        </motion.div>
      )}
      {children}
    </motion.button>
  );
}
