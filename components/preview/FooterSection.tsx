'use client';

import { ColorPalette, GeneratedContent } from '@/lib/types';

interface FooterSectionProps {
  content: GeneratedContent['footer'];
  palette: ColorPalette;
  businessName: string;
  fontHeading: string;
  fontBody: string;
}

export default function FooterSection({ content, palette, businessName, fontHeading, fontBody }: FooterSectionProps) {
  return (
    <footer
      id="footer"
      className="py-16 px-6"
      style={{ backgroundColor: palette.text, color: palette.background }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h3
              className="text-lg font-bold mb-4"
              style={{ fontFamily: fontHeading }}
            >
              {businessName}
            </h3>
            <div className="flex gap-3 mt-4">
              {['𝕏', 'in', 'f', '📷'].map((icon, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                  style={{
                    backgroundColor: `${palette.background}20`,
                  }}
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {content.columns.map((column, index) => (
            <div key={index}>
              <h4
                className="text-sm font-semibold mb-4 opacity-80"
                style={{ fontFamily: fontHeading }}
              >
                {column.title}
              </h4>
              <ul className="space-y-2">
                {column.links.map((link, i) => (
                  <li key={i}>
                    <span
                      className="text-sm opacity-50 hover:opacity-80 cursor-pointer transition-opacity"
                      style={{ fontFamily: fontBody }}
                    >
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="pt-8 text-center text-sm opacity-40"
          style={{
            borderTop: `1px solid ${palette.background}20`,
            fontFamily: fontBody,
          }}
        >
          {content.copyright}
        </div>
      </div>
    </footer>
  );
}
