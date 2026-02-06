'use client';

import { motion } from 'framer-motion';
import { ColorPalette, HeroLayout, GeneratedContent } from '@/lib/types';

interface HeroSectionProps {
  content: GeneratedContent['hero'];
  palette: ColorPalette;
  layout: HeroLayout;
  fontHeading: string;
  fontBody: string;
}

export default function HeroSection({ content, palette, layout, fontHeading, fontBody }: HeroSectionProps) {
  const renderCTA = () => (
    <motion.a
      href="#features"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="inline-block px-8 py-4 rounded-xl text-lg font-semibold text-white shadow-lg transition-shadow hover:shadow-xl"
      style={{ backgroundColor: palette.primary, fontFamily: fontBody }}
    >
      {content.cta}
    </motion.a>
  );

  const renderHeadline = () => (
    <>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
        style={{ color: layout === 'full-background' || layout === 'gradient-background' ? '#ffffff' : palette.text, fontFamily: fontHeading }}
      >
        {content.headline}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-lg md:text-xl max-w-2xl leading-relaxed"
        style={{ color: layout === 'full-background' || layout === 'gradient-background' ? '#ffffffcc' : palette.textSecondary, fontFamily: fontBody }}
      >
        {content.subheadline}
      </motion.p>
    </>
  );

  const imagePlaceholder = (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="w-full h-64 md:h-80 rounded-2xl flex items-center justify-center"
      style={{
        background: `linear-gradient(135deg, ${palette.primary}30, ${palette.secondary}30)`,
        border: `2px dashed ${palette.primary}40`,
      }}
    >
      <span style={{ color: palette.textSecondary }} className="text-sm">Image Placeholder</span>
    </motion.div>
  );

  const baseStyle = {
    backgroundColor: palette.background,
  };

  switch (layout) {
    case 'centered':
      return (
        <section id="hero" className="py-20 md:py-32 px-6" style={baseStyle}>
          <div className="max-w-4xl mx-auto text-center space-y-6 flex flex-col items-center">
            {renderHeadline()}
            {renderCTA()}
          </div>
        </section>
      );

    case 'split-left':
      return (
        <section id="hero" className="py-16 md:py-24 px-6" style={baseStyle}>
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              {renderHeadline()}
              {renderCTA()}
            </div>
            {imagePlaceholder}
          </div>
        </section>
      );

    case 'split-right':
      return (
        <section id="hero" className="py-16 md:py-24 px-6" style={baseStyle}>
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            {imagePlaceholder}
            <div className="space-y-6">
              {renderHeadline()}
              {renderCTA()}
            </div>
          </div>
        </section>
      );

    case 'full-background':
      return (
        <section
          id="hero"
          className="relative py-24 md:py-36 px-6"
          style={{
            background: `linear-gradient(135deg, ${palette.primary}dd, ${palette.secondary}dd)`,
          }}
        >
          <div className="max-w-4xl mx-auto text-center space-y-6 flex flex-col items-center relative z-10">
            {renderHeadline()}
            <motion.a
              href="#features"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="inline-block px-8 py-4 rounded-xl text-lg font-semibold shadow-lg bg-white transition-shadow"
              style={{ color: palette.primary, fontFamily: fontBody }}
            >
              {content.cta}
            </motion.a>
          </div>
        </section>
      );

    case 'gradient-background':
      return (
        <section
          id="hero"
          className="py-24 md:py-36 px-6"
          style={{
            background: `linear-gradient(135deg, ${palette.primary}, ${palette.accent}, ${palette.secondary})`,
          }}
        >
          <div className="max-w-4xl mx-auto text-center space-y-6 flex flex-col items-center">
            {renderHeadline()}
            <motion.a
              href="#features"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="inline-block px-8 py-4 rounded-xl text-lg font-semibold shadow-lg bg-white/20 backdrop-blur text-white border border-white/30 transition-shadow"
              style={{ fontFamily: fontBody }}
            >
              {content.cta}
            </motion.a>
          </div>
        </section>
      );

    case 'minimal':
      return (
        <section id="hero" className="py-24 md:py-40 px-6" style={baseStyle}>
          <div className="max-w-3xl mx-auto text-center space-y-8 flex flex-col items-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
              style={{ color: palette.text, fontFamily: fontHeading }}
            >
              {content.headline}
            </motion.h1>
            {renderCTA()}
          </div>
        </section>
      );

    default:
      return null;
  }
}
