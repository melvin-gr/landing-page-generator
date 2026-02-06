'use client';

import { motion } from 'framer-motion';
import { ColorPalette, GeneratedContent } from '@/lib/types';

interface StatsSectionProps {
  content: GeneratedContent['stats'];
  palette: ColorPalette;
  fontHeading: string;
  fontBody: string;
}

export default function StatsSection({ content, palette, fontHeading, fontBody }: StatsSectionProps) {
  return (
    <section id="stats" className="py-20 px-6" style={{ backgroundColor: palette.background }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {content.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.2, type: 'spring', stiffness: 200 }}
                className="text-4xl md:text-5xl font-bold mb-2"
                style={{ color: palette.primary, fontFamily: fontHeading }}
              >
                {stat.number}
              </motion.div>
              <p
                className="text-sm"
                style={{ color: palette.textSecondary, fontFamily: fontBody }}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
