'use client';

import { motion } from 'framer-motion';
import { ColorPalette, GeneratedContent } from '@/lib/types';

interface TestimonialsSectionProps {
  content: GeneratedContent['testimonials'];
  palette: ColorPalette;
  fontHeading: string;
  fontBody: string;
}

export default function TestimonialsSection({ content, palette, fontHeading, fontBody }: TestimonialsSectionProps) {
  return (
    <section id="testimonials" className="py-20 px-6" style={{ backgroundColor: palette.background }}>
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
            What People Say
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {content.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="p-6 rounded-2xl"
              style={{
                backgroundColor: palette.surface,
                border: `1px solid ${palette.text}10`,
              }}
            >
              <div
                className="text-4xl mb-4 opacity-30"
                style={{ color: palette.primary }}
              >
                &ldquo;
              </div>
              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: palette.textSecondary, fontFamily: fontBody }}
              >
                {testimonial.quote}
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: palette.primary }}
                >
                  {testimonial.initial}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: palette.text, fontFamily: fontHeading }}>
                    {testimonial.name}
                  </p>
                  <p className="text-xs" style={{ color: palette.textSecondary, fontFamily: fontBody }}>
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
