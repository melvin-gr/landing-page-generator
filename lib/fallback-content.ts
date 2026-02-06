import { GeneratedContent } from './types';

export function getFallbackContent(businessName: string, purpose: string, ctaText: string): GeneratedContent {
  const name = businessName || 'Amazing Brand';
  
  return {
    hero: {
      headline: `Welcome to ${name}`,
      subheadline: `Discover the future of ${purpose.replace(/-/g, ' ')}. We help you achieve extraordinary results with innovative solutions designed for modern needs.`,
      cta: ctaText || 'Get Started',
    },
    features: [
      { icon: '⚡', title: 'Lightning Fast', description: 'Experience blazing speed with our optimized platform built for performance and reliability.' },
      { icon: '🛡️', title: 'Secure & Reliable', description: 'Enterprise-grade security ensures your data is always protected with 99.9% uptime guarantee.' },
      { icon: '🎯', title: 'Easy to Use', description: 'Intuitive design means you can get started in minutes, not hours. No learning curve required.' },
      { icon: '📊', title: 'Analytics Built-in', description: 'Powerful insights and real-time analytics help you make data-driven decisions effortlessly.' },
      { icon: '🔄', title: 'Seamless Integration', description: 'Connect with your favorite tools and services. Works with 100+ popular integrations.' },
      { icon: '🌍', title: 'Global Scale', description: 'Built for teams worldwide with multi-language support and CDN-powered delivery.' },
    ],
    testimonials: [
      { name: 'Sarah Johnson', role: 'CEO, TechStart', quote: `${name} completely transformed how we operate. The results exceeded our wildest expectations.`, initial: 'S' },
      { name: 'Michael Chen', role: 'Product Lead, InnovateCo', quote: 'The best investment we made this year. Incredible value and outstanding support from the team.', initial: 'M' },
      { name: 'Emily Rodriguez', role: 'Founder, CreativeHub', quote: 'I recommend this to everyone. It\'s not just a product, it\'s a game-changer for the industry.', initial: 'E' },
    ],
    pricing: {
      tiers: [
        {
          name: 'Starter',
          price: '$9',
          period: '/month',
          features: ['Up to 5 projects', 'Basic analytics', 'Email support', '1 GB storage', 'Community access'],
          highlighted: false,
          cta: 'Start Free',
        },
        {
          name: 'Professional',
          price: '$29',
          period: '/month',
          features: ['Unlimited projects', 'Advanced analytics', 'Priority support', '50 GB storage', 'API access', 'Custom integrations'],
          highlighted: true,
          cta: 'Get Started',
        },
        {
          name: 'Enterprise',
          price: '$99',
          period: '/month',
          features: ['Everything in Pro', 'Dedicated support', 'Unlimited storage', 'Custom deployment', 'SLA guarantee', 'SSO & SAML'],
          highlighted: false,
          cta: 'Contact Sales',
        },
      ],
    },
    faq: [
      { question: `What is ${name}?`, answer: `${name} is a comprehensive platform designed to help you achieve your goals faster and more efficiently. We combine cutting-edge technology with intuitive design to deliver exceptional results.` },
      { question: 'How do I get started?', answer: 'Getting started is easy! Simply sign up for a free account, choose your plan, and you\'ll be up and running in less than 5 minutes. No credit card required for the trial.' },
      { question: 'Is there a free trial?', answer: 'Yes! We offer a 14-day free trial with full access to all features. No credit card required. Cancel anytime during the trial period.' },
      { question: 'Can I cancel anytime?', answer: 'Absolutely. There are no long-term contracts or cancellation fees. You can upgrade, downgrade, or cancel your subscription at any time.' },
      { question: 'Do you offer customer support?', answer: 'We provide 24/7 customer support via email, chat, and phone. Our average response time is under 2 hours, and our team is always here to help.' },
      { question: 'Is my data secure?', answer: 'Security is our top priority. We use bank-level encryption, regular security audits, and comply with GDPR, SOC 2, and other industry standards.' },
    ],
    cta: {
      headline: `Ready to Transform Your ${purpose.replace(/-/g, ' ')}?`,
      subheadline: `Join thousands of satisfied customers who have already made the switch. Start your journey with ${name} today.`,
      buttonText: ctaText || 'Get Started Now',
    },
    about: {
      description: `${name} was founded with a simple mission: to make ${purpose.replace(/-/g, ' ')} accessible to everyone. Our passionate team of experts is dedicated to delivering innovative solutions that drive real results. With years of industry experience, we understand the challenges you face and are committed to helping you overcome them.`,
      team: [
        { name: 'Alex Thompson', role: 'CEO & Founder', initial: 'A' },
        { name: 'Jordan Lee', role: 'Head of Design', initial: 'J' },
        { name: 'Sam Patel', role: 'Lead Engineer', initial: 'S' },
      ],
    },
    stats: [
      { number: '10K+', label: 'Happy Customers' },
      { number: '99.9%', label: 'Uptime' },
      { number: '50M+', label: 'Tasks Completed' },
      { number: '24/7', label: 'Support' },
    ],
    contact: {
      heading: 'Get in Touch',
      subheading: `Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.`,
    },
    gallery: [
      { description: 'Dashboard Overview', gradient: 'from-blue-500 to-purple-600' },
      { description: 'Analytics View', gradient: 'from-green-500 to-teal-600' },
      { description: 'Team Collaboration', gradient: 'from-orange-500 to-red-600' },
      { description: 'Mobile Experience', gradient: 'from-pink-500 to-rose-600' },
      { description: 'Integration Hub', gradient: 'from-indigo-500 to-blue-600' },
      { description: 'Settings Panel', gradient: 'from-violet-500 to-purple-600' },
    ],
    partners: [
      { name: 'TechCorp' },
      { name: 'InnovateLab' },
      { name: 'DesignHub' },
      { name: 'CloudFirst' },
      { name: 'DataFlow' },
      { name: 'ScaleUp' },
    ],
    footer: {
      columns: [
        { title: 'Product', links: ['Features', 'Pricing', 'Integrations', 'Changelog', 'Docs'] },
        { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press', 'Partners'] },
        { title: 'Support', links: ['Help Center', 'Contact', 'Status', 'API', 'Community'] },
        { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'Cookies'] },
      ],
      copyright: `© 2024 ${name}. All rights reserved.`,
    },
  };
}
