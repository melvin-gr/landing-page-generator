'use client';

import { motion } from 'framer-motion';
import { ColorPalette, GeneratedContent } from '@/lib/types';

interface AboutSectionProps {
  content: GeneratedContent['about'];
  palette: ColorPalette;
  fontHeading: string;
  fontBody: string;
}

export default function AboutSection({ content, palette, fontHeading, fontBody }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 px-6" style={{ backgroundColor: palette.surface }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            className="text-3xl md:text-4xl font-bold mb-6"
            style={{ color: palette.text, fontFamily: fontHeading }}
          >
            About Us
          </h2>
          <p
            className="text-lg max-w-3xl mx-auto leading-relaxed"
            style={{ color: palette.textSecondary, fontFamily: fontBody }}
          >
            {content.description}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {content.team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 rounded-2xl"
              style={{
                backgroundColor: palette.background,
                border: `1px solid ${palette.text}10`,
              }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4"
                style={{ backgroundColor: palette.primary }}
              >
                {member.initial}
              </div>
              <h3
                className="text-base font-semibold"
                style={{ color: palette.text, fontFamily: fontHeading }}
              >
                {member.name}
              </h3>
              <p
                className="text-sm mt-1"
                style={{ color: palette.textSecondary, fontFamily: fontBody }}
              >
                {member.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
