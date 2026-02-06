'use client';

import { useLandingPageStore } from '@/lib/store';
import NavBar from './NavBar';
import HeroSection from './HeroSection';
import FeaturesSection from './FeaturesSection';
import TestimonialsSection from './TestimonialsSection';
import PricingSection from './PricingSection';
import FAQSection from './FAQSection';
import CTASection from './CTASection';
import AboutSection from './AboutSection';
import StatsSection from './StatsSection';
import ContactSection from './ContactSection';
import GallerySection from './GallerySection';
import PartnersSection from './PartnersSection';
import FooterSection from './FooterSection';
import { SectionType } from '@/lib/types';

export default function PreviewFrame() {
  const {
    generatedContent,
    colorPalette,
    fontPairing,
    sections,
    heroLayout,
    businessName,
    ctaText,
  } = useLandingPageStore();

  if (!generatedContent || !colorPalette || !fontPairing) return null;

  const fontHeading = `'${fontPairing.heading}', sans-serif`;
  const fontBody = `'${fontPairing.body}', sans-serif`;
  const palette = colorPalette;
  const content = generatedContent;

  const enabledSections = sections
    .filter((s) => s.enabled)
    .sort((a, b) => a.order - b.order);

  const renderSection = (type: SectionType) => {
    switch (type) {
      case 'hero':
        return (
          <HeroSection
            key="hero"
            content={content.hero}
            palette={palette}
            layout={heroLayout}
            fontHeading={fontHeading}
            fontBody={fontBody}
          />
        );
      case 'features':
        return (
          <FeaturesSection
            key="features"
            content={content.features}
            palette={palette}
            fontHeading={fontHeading}
            fontBody={fontBody}
          />
        );
      case 'testimonials':
        return (
          <TestimonialsSection
            key="testimonials"
            content={content.testimonials}
            palette={palette}
            fontHeading={fontHeading}
            fontBody={fontBody}
          />
        );
      case 'pricing':
        return (
          <PricingSection
            key="pricing"
            content={content.pricing}
            palette={palette}
            fontHeading={fontHeading}
            fontBody={fontBody}
          />
        );
      case 'faq':
        return (
          <FAQSection
            key="faq"
            content={content.faq}
            palette={palette}
            fontHeading={fontHeading}
            fontBody={fontBody}
          />
        );
      case 'cta':
        return (
          <CTASection
            key="cta"
            content={content.cta}
            palette={palette}
            fontHeading={fontHeading}
            fontBody={fontBody}
          />
        );
      case 'about':
        return (
          <AboutSection
            key="about"
            content={content.about}
            palette={palette}
            fontHeading={fontHeading}
            fontBody={fontBody}
          />
        );
      case 'stats':
        return (
          <StatsSection
            key="stats"
            content={content.stats}
            palette={palette}
            fontHeading={fontHeading}
            fontBody={fontBody}
          />
        );
      case 'contact':
        return (
          <ContactSection
            key="contact"
            content={content.contact}
            palette={palette}
            fontHeading={fontHeading}
            fontBody={fontBody}
          />
        );
      case 'gallery':
        return (
          <GallerySection
            key="gallery"
            content={content.gallery}
            palette={palette}
            fontHeading={fontHeading}
            fontBody={fontBody}
          />
        );
      case 'partners':
        return (
          <PartnersSection
            key="partners"
            content={content.partners}
            palette={palette}
            fontHeading={fontHeading}
            fontBody={fontBody}
          />
        );
      case 'footer':
        return (
          <FooterSection
            key="footer"
            content={content.footer}
            palette={palette}
            businessName={businessName}
            fontHeading={fontHeading}
            fontBody={fontBody}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div style={{ backgroundColor: palette.background }}>
      <NavBar
        businessName={businessName}
        palette={palette}
        sections={sections}
        ctaText={ctaText}
      />
      {enabledSections.map((section) => renderSection(section.type))}
    </div>
  );
}
