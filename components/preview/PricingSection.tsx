'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { ColorPalette, GeneratedContent } from '@/lib/types';

interface PricingSectionProps {
  content: GeneratedContent['pricing'];
  palette: ColorPalette;
  fontHeading: string;
  fontBody: string;
}

export default function PricingSection({ content, palette, fontHeading, fontBody }: PricingSectionProps) {
  return (
    <section id="pricing" className="py-20 px-6" style={{ backgroundColor: palette.surface }}>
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
            Simple Pricing
          </h2>
          <p
            className="text-lg"
            style={{ color: palette.textSecondary, fontFamily: fontBody }}
          >
            Choose the plan that works for you
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 items-start">
          {content.tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -5 }}
              className={`p-8 rounded-2xl relative ${tier.highlighted ? 'scale-105' : ''}`}
              style={{
                backgroundColor: tier.highlighted ? palette.primary : palette.background,
                border: tier.highlighted ? 'none' : `1px solid ${palette.text}15`,
                boxShadow: tier.highlighted ? `0 20px 40px ${palette.primary}30` : 'none',
              }}
            >
              {tier.highlighted && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: palette.accent }}
                >
                  Most Popular
                </div>
              )}
              <h3
                className="text-lg font-semibold mb-2"
                style={{
                  color: tier.highlighted ? '#ffffff' : palette.text,
                  fontFamily: fontHeading,
                }}
              >
                {tier.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span
                  className="text-4xl font-bold"
                  style={{ color: tier.highlighted ? '#ffffff' : palette.text, fontFamily: fontHeading }}
                >
                  {tier.price}
                </span>
                <span
                  className="text-sm"
                  style={{ color: tier.highlighted ? '#ffffffaa' : palette.textSecondary, fontFamily: fontBody }}
                >
                  {tier.period}
                </span>
              </div>
              <ul className="space-y-3 mb-8">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm" style={{
                    color: tier.highlighted ? '#ffffffcc' : palette.textSecondary,
                    fontFamily: fontBody,
                  }}>
                    <Check
                      size={16}
                      style={{ color: tier.highlighted ? '#ffffff' : palette.primary }}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className="w-full py-3 rounded-xl font-medium text-sm transition-all hover:opacity-90"
                style={{
                  backgroundColor: tier.highlighted ? '#ffffff' : palette.primary,
                  color: tier.highlighted ? palette.primary : '#ffffff',
                  fontFamily: fontBody,
                }}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
