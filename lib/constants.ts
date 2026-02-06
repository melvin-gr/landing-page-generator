import { Purpose, Vibe, ColorPalette, FontPairing, SectionConfig, SectionType } from './types';

export const PURPOSE_OPTIONS: { id: Purpose; label: string; emoji: string; description: string }[] = [
  { id: 'product-launch', label: 'Product Launch', emoji: '🚀', description: 'Launch your next big thing' },
  { id: 'saas-app', label: 'SaaS / App', emoji: '💻', description: 'Software as a service' },
  { id: 'portfolio', label: 'Portfolio', emoji: '🎨', description: 'Showcase your work' },
  { id: 'event', label: 'Event', emoji: '🎉', description: 'Promote an event' },
  { id: 'restaurant-cafe', label: 'Restaurant / Cafe', emoji: '🍕', description: 'Food & dining' },
  { id: 'agency-studio', label: 'Agency / Studio', emoji: '✨', description: 'Creative services' },
  { id: 'newsletter-blog', label: 'Newsletter / Blog', emoji: '📰', description: 'Content & writing' },
  { id: 'coming-soon', label: 'Coming Soon', emoji: '⏳', description: 'Build anticipation' },
  { id: 'e-commerce', label: 'E-commerce', emoji: '🛒', description: 'Sell products online' },
  { id: 'fitness-wellness', label: 'Fitness / Wellness', emoji: '💪', description: 'Health & fitness' },
  { id: 'education-course', label: 'Education / Course', emoji: '📚', description: 'Teach & learn' },
  { id: 'real-estate', label: 'Real Estate', emoji: '🏠', description: 'Property listings' },
];

export const VIBE_OPTIONS: { id: Vibe; label: string; description: string; preview: string[] }[] = [
  { id: 'clean-minimal', label: 'Clean & Minimal', description: 'Less is more', preview: ['#ffffff', '#f8f9fa', '#2563eb', '#1e293b'] },
  { id: 'bold-playful', label: 'Bold & Playful', description: 'Fun and energetic', preview: ['#ff6b6b', '#feca57', '#48dbfb', '#2d3436'] },
  { id: 'dark-techy', label: 'Dark & Techy', description: 'Modern and sleek', preview: ['#0f0f23', '#1a1a3e', '#00d4ff', '#7c3aed'] },
  { id: 'warm-friendly', label: 'Warm & Friendly', description: 'Approachable and cozy', preview: ['#f8f4e8', '#e8985e', '#c75c2e', '#4a3520'] },
  { id: 'corporate-professional', label: 'Corporate & Professional', description: 'Trustworthy and polished', preview: ['#1e3a5f', '#2563eb', '#f0f4f8', '#334155'] },
  { id: 'luxury-elegant', label: 'Luxury & Elegant', description: 'Premium and refined', preview: ['#1a1a2e', '#c9a84c', '#f5f0e8', '#16213e'] },
  { id: 'retro-vintage', label: 'Retro & Vintage', description: 'Nostalgic charm', preview: ['#f4e4ba', '#e07b54', '#2d4a3e', '#8b4513'] },
  { id: 'nature-organic', label: 'Nature & Organic', description: 'Earth-inspired', preview: ['#f0f7f0', '#2d6a4f', '#95d5b2', '#1b4332'] },
];

export const COLOR_PALETTES: Record<Vibe, ColorPalette[]> = {
  'clean-minimal': [
    { id: 'cm-1', name: 'Arctic Blue', primary: '#2563eb', secondary: '#3b82f6', accent: '#60a5fa', background: '#ffffff', surface: '#f8fafc', text: '#0f172a', textSecondary: '#64748b' },
    { id: 'cm-2', name: 'Slate Gray', primary: '#475569', secondary: '#64748b', accent: '#2563eb', background: '#ffffff', surface: '#f1f5f9', text: '#0f172a', textSecondary: '#64748b' },
    { id: 'cm-3', name: 'Emerald Fresh', primary: '#059669', secondary: '#10b981', accent: '#34d399', background: '#ffffff', surface: '#f0fdf4', text: '#022c22', textSecondary: '#6b7280' },
    { id: 'cm-4', name: 'Purple Haze', primary: '#7c3aed', secondary: '#8b5cf6', accent: '#a78bfa', background: '#ffffff', surface: '#faf5ff', text: '#1e1b4b', textSecondary: '#6b7280' },
    { id: 'cm-5', name: 'Rose Petal', primary: '#e11d48', secondary: '#f43f5e', accent: '#fb7185', background: '#ffffff', surface: '#fff1f2', text: '#1c1917', textSecondary: '#6b7280' },
    { id: 'cm-6', name: 'Ocean Breeze', primary: '#0891b2', secondary: '#06b6d4', accent: '#22d3ee', background: '#ffffff', surface: '#ecfeff', text: '#083344', textSecondary: '#6b7280' },
  ],
  'bold-playful': [
    { id: 'bp-1', name: 'Sunset Party', primary: '#f97316', secondary: '#fb923c', accent: '#fbbf24', background: '#fffbeb', surface: '#fff7ed', text: '#1c1917', textSecondary: '#78716c' },
    { id: 'bp-2', name: 'Electric Pop', primary: '#ec4899', secondary: '#f472b6', accent: '#8b5cf6', background: '#fdf4ff', surface: '#fce7f3', text: '#1e1b4b', textSecondary: '#6b7280' },
    { id: 'bp-3', name: 'Tropical Punch', primary: '#06b6d4', secondary: '#f97316', accent: '#eab308', background: '#ffffff', surface: '#f0fdfa', text: '#134e4a', textSecondary: '#6b7280' },
    { id: 'bp-4', name: 'Candy Rush', primary: '#e11d48', secondary: '#7c3aed', accent: '#fbbf24', background: '#ffffff', surface: '#fef2f2', text: '#1c1917', textSecondary: '#6b7280' },
    { id: 'bp-5', name: 'Lime Fizz', primary: '#84cc16', secondary: '#22c55e', accent: '#06b6d4', background: '#ffffff', surface: '#f7fee7', text: '#1a2e05', textSecondary: '#6b7280' },
    { id: 'bp-6', name: 'Bubblegum', primary: '#d946ef', secondary: '#ec4899', accent: '#f97316', background: '#ffffff', surface: '#fdf4ff', text: '#1e1b4b', textSecondary: '#6b7280' },
  ],
  'dark-techy': [
    { id: 'dt-1', name: 'Cyber Night', primary: '#00d4ff', secondary: '#7c3aed', accent: '#06ffa5', background: '#0a0a1a', surface: '#111128', text: '#e2e8f0', textSecondary: '#94a3b8' },
    { id: 'dt-2', name: 'Matrix', primary: '#22c55e', secondary: '#4ade80', accent: '#86efac', background: '#020617', surface: '#0f172a', text: '#f0fdf4', textSecondary: '#94a3b8' },
    { id: 'dt-3', name: 'Neon Purple', primary: '#a855f7', secondary: '#c084fc', accent: '#e879f9', background: '#09090b', surface: '#18181b', text: '#fafafa', textSecondary: '#a1a1aa' },
    { id: 'dt-4', name: 'Electric Blue', primary: '#3b82f6', secondary: '#60a5fa', accent: '#38bdf8', background: '#020617', surface: '#0f172a', text: '#f1f5f9', textSecondary: '#94a3b8' },
    { id: 'dt-5', name: 'Crimson Code', primary: '#ef4444', secondary: '#f97316', accent: '#fbbf24', background: '#0c0a09', surface: '#1c1917', text: '#fafaf9', textSecondary: '#a8a29e' },
    { id: 'dt-6', name: 'Frost Glow', primary: '#06b6d4', secondary: '#14b8a6', accent: '#22d3ee', background: '#0f172a', surface: '#1e293b', text: '#f1f5f9', textSecondary: '#94a3b8' },
  ],
  'warm-friendly': [
    { id: 'wf-1', name: 'Autumn Warmth', primary: '#ea580c', secondary: '#f97316', accent: '#fbbf24', background: '#fffbeb', surface: '#fef3c7', text: '#422006', textSecondary: '#92400e' },
    { id: 'wf-2', name: 'Terracotta', primary: '#c2410c', secondary: '#dc2626', accent: '#f59e0b', background: '#fef2f2', surface: '#fff7ed', text: '#431407', textSecondary: '#78716c' },
    { id: 'wf-3', name: 'Peach Blossom', primary: '#f472b6', secondary: '#fb923c', accent: '#fbbf24', background: '#fff1f2', surface: '#fce7f3', text: '#4a044e', textSecondary: '#6b7280' },
    { id: 'wf-4', name: 'Golden Hour', primary: '#d97706', secondary: '#f59e0b', accent: '#fbbf24', background: '#fffbeb', surface: '#fef9c3', text: '#422006', textSecondary: '#854d0e' },
    { id: 'wf-5', name: 'Cozy Coral', primary: '#f43f5e', secondary: '#fb7185', accent: '#fda4af', background: '#fff1f2', surface: '#ffe4e6', text: '#1c1917', textSecondary: '#6b7280' },
    { id: 'wf-6', name: 'Honey Bear', primary: '#b45309', secondary: '#d97706', accent: '#f59e0b', background: '#fefce8', surface: '#fef9c3', text: '#422006', textSecondary: '#713f12' },
  ],
  'corporate-professional': [
    { id: 'cp-1', name: 'Trust Blue', primary: '#1d4ed8', secondary: '#2563eb', accent: '#3b82f6', background: '#ffffff', surface: '#f0f4f8', text: '#1e293b', textSecondary: '#64748b' },
    { id: 'cp-2', name: 'Executive Gray', primary: '#374151', secondary: '#4b5563', accent: '#2563eb', background: '#ffffff', surface: '#f3f4f6', text: '#111827', textSecondary: '#6b7280' },
    { id: 'cp-3', name: 'Navy Command', primary: '#1e3a5f', secondary: '#2563eb', accent: '#60a5fa', background: '#f8fafc', surface: '#e2e8f0', text: '#0f172a', textSecondary: '#475569' },
    { id: 'cp-4', name: 'Steel Resolve', primary: '#475569', secondary: '#0ea5e9', accent: '#38bdf8', background: '#ffffff', surface: '#f1f5f9', text: '#0f172a', textSecondary: '#64748b' },
    { id: 'cp-5', name: 'Boardroom', primary: '#1e40af', secondary: '#1d4ed8', accent: '#f59e0b', background: '#ffffff', surface: '#eff6ff', text: '#1e3a8a', textSecondary: '#64748b' },
    { id: 'cp-6', name: 'Power Teal', primary: '#0f766e', secondary: '#14b8a6', accent: '#2dd4bf', background: '#ffffff', surface: '#f0fdfa', text: '#134e4a', textSecondary: '#64748b' },
  ],
  'luxury-elegant': [
    { id: 'le-1', name: 'Black Gold', primary: '#c9a84c', secondary: '#d4af37', accent: '#f5d060', background: '#0a0a0a', surface: '#1a1a1a', text: '#f5f0e8', textSecondary: '#a8a29e' },
    { id: 'le-2', name: 'Champagne', primary: '#b8860b', secondary: '#daa520', accent: '#f0c040', background: '#1a1a2e', surface: '#16213e', text: '#faf5ef', textSecondary: '#d4c5a9' },
    { id: 'le-3', name: 'Marble Rose', primary: '#be185d', secondary: '#ec4899', accent: '#c9a84c', background: '#fdf2f8', surface: '#fce7f3', text: '#1a1a2e', textSecondary: '#6b7280' },
    { id: 'le-4', name: 'Onyx Pearl', primary: '#e2e8f0', secondary: '#f1f5f9', accent: '#c9a84c', background: '#09090b', surface: '#18181b', text: '#fafafa', textSecondary: '#a1a1aa' },
    { id: 'le-5', name: 'Royal Purple', primary: '#7c3aed', secondary: '#8b5cf6', accent: '#c9a84c', background: '#0f0a1e', surface: '#1a1033', text: '#f5f3ff', textSecondary: '#a78bfa' },
    { id: 'le-6', name: 'Emerald Crown', primary: '#059669', secondary: '#10b981', accent: '#c9a84c', background: '#022c22', surface: '#064e3b', text: '#ecfdf5', textSecondary: '#6ee7b7' },
  ],
  'retro-vintage': [
    { id: 'rv-1', name: 'Old Paper', primary: '#b45309', secondary: '#d97706', accent: '#dc2626', background: '#f5f0e1', surface: '#ede5d0', text: '#3f2305', textSecondary: '#78716c' },
    { id: 'rv-2', name: '70s Groove', primary: '#e07b54', secondary: '#d97706', accent: '#2d4a3e', background: '#f4e4ba', surface: '#ede0b8', text: '#2d2006', textSecondary: '#78716c' },
    { id: 'rv-3', name: 'Diner Red', primary: '#dc2626', secondary: '#1d4ed8', accent: '#fbbf24', background: '#fef9ef', surface: '#f5f0e1', text: '#1c1917', textSecondary: '#78716c' },
    { id: 'rv-4', name: 'Sepia Tone', primary: '#92400e', secondary: '#b45309', accent: '#d97706', background: '#fefce8', surface: '#fef9c3', text: '#422006', textSecondary: '#854d0e' },
    { id: 'rv-5', name: 'Pastel Retro', primary: '#ec4899', secondary: '#06b6d4', accent: '#fbbf24', background: '#fdf2f8', surface: '#fce7f3', text: '#1c1917', textSecondary: '#78716c' },
    { id: 'rv-6', name: 'Woodstock', primary: '#2d4a3e', secondary: '#b45309', accent: '#d97706', background: '#f0ebe0', surface: '#e8e0d0', text: '#1c1917', textSecondary: '#78716c' },
  ],
  'nature-organic': [
    { id: 'no-1', name: 'Forest Floor', primary: '#2d6a4f', secondary: '#40916c', accent: '#95d5b2', background: '#f0f7f0', surface: '#d8f3dc', text: '#1b4332', textSecondary: '#52796f' },
    { id: 'no-2', name: 'Desert Sand', primary: '#92400e', secondary: '#b45309', accent: '#059669', background: '#fefce8', surface: '#fef9c3', text: '#422006', textSecondary: '#854d0e' },
    { id: 'no-3', name: 'Ocean Moss', primary: '#0f766e', secondary: '#2d6a4f', accent: '#14b8a6', background: '#f0fdfa', surface: '#ccfbf1', text: '#134e4a', textSecondary: '#6b7280' },
    { id: 'no-4', name: 'Wildflower', primary: '#7c3aed', secondary: '#2d6a4f', accent: '#d946ef', background: '#f5f3ff', surface: '#ede9fe', text: '#1e1b4b', textSecondary: '#6b7280' },
    { id: 'no-5', name: 'Earthy Clay', primary: '#9a3412', secondary: '#c2410c', accent: '#2d6a4f', background: '#fff7ed', surface: '#ffedd5', text: '#431407', textSecondary: '#78716c' },
    { id: 'no-6', name: 'Spring Meadow', primary: '#15803d', secondary: '#22c55e', accent: '#eab308', background: '#f0fdf4', surface: '#dcfce7', text: '#14532d', textSecondary: '#6b7280' },
  ],
};

export const FONT_PAIRINGS: FontPairing[] = [
  { id: 'fp-1', name: 'Modern Classic', heading: 'Inter', body: 'Inter', headingWeight: 700, bodyWeight: 400 },
  { id: 'fp-2', name: 'Editorial', heading: 'Playfair Display', body: 'Source Sans 3', headingWeight: 700, bodyWeight: 400 },
  { id: 'fp-3', name: 'Tech Forward', heading: 'Space Grotesk', body: 'DM Sans', headingWeight: 700, bodyWeight: 400 },
  { id: 'fp-4', name: 'Impact', heading: 'Bebas Neue', body: 'Open Sans', headingWeight: 400, bodyWeight: 400 },
  { id: 'fp-5', name: 'Scholarly', heading: 'Merriweather', body: 'Lato', headingWeight: 700, bodyWeight: 400 },
  { id: 'fp-6', name: 'Friendly', heading: 'Poppins', body: 'Roboto', headingWeight: 600, bodyWeight: 400 },
];

export const ALL_SECTIONS: SectionType[] = [
  'hero', 'features', 'testimonials', 'pricing', 'faq', 'cta', 'about', 'gallery', 'contact', 'stats', 'partners', 'footer',
];

export const SECTION_LABELS: Record<SectionType, { label: string; emoji: string; description: string }> = {
  hero: { label: 'Hero', emoji: '🦸', description: 'Main banner with headline' },
  features: { label: 'Features', emoji: '⭐', description: 'Key features or benefits' },
  testimonials: { label: 'Testimonials', emoji: '💬', description: 'Customer reviews' },
  pricing: { label: 'Pricing', emoji: '💰', description: 'Pricing plans' },
  faq: { label: 'FAQ', emoji: '❓', description: 'Frequently asked questions' },
  cta: { label: 'CTA Banner', emoji: '📣', description: 'Call to action section' },
  about: { label: 'About / Team', emoji: '👥', description: 'Company info & team' },
  gallery: { label: 'Gallery', emoji: '🖼️', description: 'Image showcase' },
  contact: { label: 'Contact Form', emoji: '📧', description: 'Contact information' },
  stats: { label: 'Stats / Numbers', emoji: '📊', description: 'Key metrics' },
  partners: { label: 'Partners / Logos', emoji: '🤝', description: 'Partner companies' },
  footer: { label: 'Footer', emoji: '🔻', description: 'Page footer' },
};

export const DEFAULT_SECTIONS_BY_PURPOSE: Record<Purpose, SectionType[]> = {
  'product-launch': ['hero', 'features', 'testimonials', 'pricing', 'cta', 'faq', 'footer'],
  'saas-app': ['hero', 'features', 'pricing', 'testimonials', 'faq', 'cta', 'stats', 'footer'],
  'portfolio': ['hero', 'gallery', 'about', 'testimonials', 'contact', 'footer'],
  'event': ['hero', 'about', 'stats', 'faq', 'cta', 'partners', 'contact', 'footer'],
  'restaurant-cafe': ['hero', 'gallery', 'about', 'testimonials', 'contact', 'footer'],
  'agency-studio': ['hero', 'features', 'gallery', 'testimonials', 'about', 'cta', 'contact', 'footer'],
  'newsletter-blog': ['hero', 'features', 'testimonials', 'cta', 'faq', 'footer'],
  'coming-soon': ['hero', 'features', 'cta', 'footer'],
  'e-commerce': ['hero', 'features', 'gallery', 'testimonials', 'pricing', 'faq', 'cta', 'footer'],
  'fitness-wellness': ['hero', 'features', 'pricing', 'testimonials', 'about', 'cta', 'contact', 'footer'],
  'education-course': ['hero', 'features', 'pricing', 'testimonials', 'faq', 'about', 'cta', 'footer'],
  'real-estate': ['hero', 'gallery', 'features', 'stats', 'testimonials', 'contact', 'footer'],
};

export const CTA_OPTIONS = [
  'Get Started',
  'Sign Up',
  'Learn More',
  'Buy Now',
  'Book a Demo',
  'Join Now',
  'Start Free Trial',
  'Download Now',
];

export const HERO_LAYOUT_OPTIONS: { id: string; label: string; description: string }[] = [
  { id: 'centered', label: 'Centered', description: 'Text center, CTA below' },
  { id: 'split-left', label: 'Split Left', description: 'Text left, image right' },
  { id: 'split-right', label: 'Split Right', description: 'Image left, text right' },
  { id: 'full-background', label: 'Full Background', description: 'Text over image' },
  { id: 'gradient-background', label: 'Gradient BG', description: 'Gradient backdrop' },
  { id: 'minimal', label: 'Minimal', description: 'Just headline + CTA' },
];
