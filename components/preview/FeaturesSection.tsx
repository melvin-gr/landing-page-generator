'use client';

import { motion } from 'framer-motion';
import { ColorPalette, GeneratedContent } from '@/lib/types';

interface FeaturesSectionProps {
  content: GeneratedContent['features'];
  palette: ColorPalette;
  fontHeading: string;
  fontBody: string;
}

export default function FeaturesSection({ content, palette, fontHeading, fontBody }: FeaturesSectionProps) {
  return (
    <section id="features" className="py-20 px-6" style={{ backgroundColor: palette.surface }}>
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
            Features
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: palette.textSecondary, fontFamily: fontBody }}
          >
            Everything you need to succeed
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="p-6 rounded-2xl transition-shadow hover:shadow-lg"
              style={{
                backgroundColor: palette.background,
                border: `1px solid ${palette.text}10`,
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                style={{ backgroundColor: `${palette.primary}15` }}
              >
                {feature.icon}
              </div>
              <h3
                className="text-lg font-semibold mb-2"
                style={{ color: palette.text, fontFamily: fontHeading }}
              >
                {feature.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: palette.textSecondary, fontFamily: fontBody }}
              >
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
