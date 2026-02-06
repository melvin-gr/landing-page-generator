'use client';

import { motion } from 'framer-motion';
import { ColorPalette, GeneratedContent } from '@/lib/types';

interface GallerySectionProps {
  content: GeneratedContent['gallery'];
  palette: ColorPalette;
  fontHeading: string;
  fontBody: string;
}

export default function GallerySection({ content, palette, fontHeading, fontBody }: GallerySectionProps) {
  return (
    <section id="gallery" className="py-20 px-6" style={{ backgroundColor: palette.background }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: palette.text, fontFamily: fontHeading }}
          >
            Gallery
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {content.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className={`relative rounded-2xl overflow-hidden aspect-[4/3] bg-gradient-to-br ${item.gradient} flex items-end p-4`}
            >
              <span
                className="text-sm font-medium text-white/90 bg-black/20 px-3 py-1 rounded-lg backdrop-blur-sm"
                style={{ fontFamily: fontBody }}
              >
                {item.description}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
