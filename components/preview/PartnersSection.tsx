'use client';

import { motion } from 'framer-motion';
import { ColorPalette, GeneratedContent } from '@/lib/types';

interface PartnersSectionProps {
  content: GeneratedContent['partners'];
  palette: ColorPalette;
  fontHeading: string;
  fontBody: string;
}

export default function PartnersSection({ content, palette, fontHeading, fontBody }: PartnersSectionProps) {
  return (
    <section id="partners" className="py-16 px-6" style={{ backgroundColor: palette.surface }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p
            className="text-sm font-medium uppercase tracking-wider"
            style={{ color: palette.textSecondary, fontFamily: fontBody }}
          >
            Trusted by leading companies
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {content.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-xl md:text-2xl font-bold opacity-40 hover:opacity-70 transition-opacity"
              style={{ color: palette.text, fontFamily: fontHeading }}
            >
              {partner.name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
