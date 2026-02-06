'use client';

import { motion } from 'framer-motion';
import { ColorPalette, GeneratedContent } from '@/lib/types';

interface ContactSectionProps {
  content: GeneratedContent['contact'];
  palette: ColorPalette;
  fontHeading: string;
  fontBody: string;
}

export default function ContactSection({ content, palette, fontHeading, fontBody }: ContactSectionProps) {
  return (
    <section id="contact" className="py-20 px-6" style={{ backgroundColor: palette.surface }}>
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: palette.text, fontFamily: fontHeading }}
          >
            {content.heading}
          </h2>
          <p
            className="text-lg"
            style={{ color: palette.textSecondary, fontFamily: fontBody }}
          >
            {content.subheading}
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="space-y-4 p-8 rounded-2xl"
          style={{
            backgroundColor: palette.background,
            border: `1px solid ${palette.text}10`,
          }}
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1" style={{ color: palette.text, fontFamily: fontBody }}>
                Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{
                  backgroundColor: palette.surface,
                  color: palette.text,
                  border: `1px solid ${palette.text}20`,
                  fontFamily: fontBody,
                }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" style={{ color: palette.text, fontFamily: fontBody }}>
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{
                  backgroundColor: palette.surface,
                  color: palette.text,
                  border: `1px solid ${palette.text}20`,
                  fontFamily: fontBody,
                }}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: palette.text, fontFamily: fontBody }}>
              Message
            </label>
            <textarea
              rows={4}
              placeholder="Your message..."
              className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none transition-all"
              style={{
                backgroundColor: palette.surface,
                color: palette.text,
                border: `1px solid ${palette.text}20`,
                fontFamily: fontBody,
              }}
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-medium text-sm text-white transition-all hover:opacity-90"
            style={{ backgroundColor: palette.primary, fontFamily: fontBody }}
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}
