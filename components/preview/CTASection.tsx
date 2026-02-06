'use client';

import { motion } from 'framer-motion';
import { ColorPalette, GeneratedContent } from '@/lib/types';

interface CTASectionProps {
  content: GeneratedContent['cta'];
  palette: ColorPalette;
  fontHeading: string;
  fontBody: string;
}

export default function CTASection({ content, palette, fontHeading, fontBody }: CTASectionProps) {
  return (
    <section
      id="cta"
      className="py-20 px-6"
      style={{
        background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
      }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-4 text-white"
          style={{ fontFamily: fontHeading }}
        >
          {content.headline}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-lg mb-8 text-white/80 max-w-2xl mx-auto"
          style={{ fontFamily: fontBody }}
        >
          {content.subheadline}
        </motion.p>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 rounded-xl text-lg font-semibold shadow-lg bg-white transition-all hover:shadow-xl"
          style={{ color: palette.primary, fontFamily: fontBody }}
        >
          {content.buttonText}
        </motion.button>
      </div>
    </section>
  );
}
