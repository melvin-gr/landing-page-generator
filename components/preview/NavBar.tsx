'use client';

import { ColorPalette, SectionConfig } from '@/lib/types';
import { SECTION_LABELS } from '@/lib/constants';

interface NavBarProps {
  businessName: string;
  palette: ColorPalette;
  sections: SectionConfig[];
  ctaText: string;
}

export default function NavBar({ businessName, palette, sections, ctaText }: NavBarProps) {
  const enabledSections = sections.filter((s) => s.enabled && s.type !== 'hero' && s.type !== 'footer');

  return (
    <nav
      className="sticky top-0 z-50 px-6 py-4 backdrop-blur-md border-b"
      style={{
        backgroundColor: `${palette.background}ee`,
        borderColor: `${palette.text}15`,
      }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <a
          href="#hero"
          className="text-xl font-bold"
          style={{ color: palette.text }}
        >
          {businessName}
        </a>

        <div className="hidden md:flex items-center gap-6">
          {enabledSections.slice(0, 5).map((section) => (
            <a
              key={section.type}
              href={`#${section.type}`}
              className="text-sm hover:opacity-80 transition-opacity"
              style={{ color: palette.textSecondary }}
            >
              {SECTION_LABELS[section.type].label}
            </a>
          ))}
        </div>

        <a
          href="#cta"
          className="px-5 py-2 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90"
          style={{ backgroundColor: palette.primary }}
        >
          {ctaText}
        </a>
      </div>
    </nav>
  );
}
