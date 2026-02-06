import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { getFallbackContent } from '@/lib/fallback-content';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { purpose, vibe, businessName, sections, ctaText } = body;

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey || apiKey === 'your_key_here') {
      return NextResponse.json(getFallbackContent(businessName, purpose, ctaText));
    }

    const openai = new OpenAI({ apiKey });

    const enabledSections = sections
      .filter((s: { enabled: boolean }) => s.enabled)
      .map((s: { type: string }) => s.type);

    const prompt = `Generate landing page content for a ${purpose.replace(/-/g, ' ')} business called "${businessName}". 
The vibe is ${vibe?.replace(/-/g, ' ')}. The CTA button text is "${ctaText}".

Generate content ONLY for these sections: ${enabledSections.join(', ')}

Return a JSON object with these keys (only include keys for enabled sections):

${enabledSections.includes('hero') ? '- "hero": { "headline": string, "subheadline": string, "cta": string }' : ''}
${enabledSections.includes('features') ? '- "features": array of 4-6 objects with { "icon": emoji, "title": string, "description": string }' : ''}
${enabledSections.includes('testimonials') ? '- "testimonials": array of 3 objects with { "name": string, "role": string, "quote": string, "initial": first letter of name }' : ''}
${enabledSections.includes('pricing') ? '- "pricing": { "tiers": array of 3 objects with { "name": string, "price": string like "$X", "period": "/month", "features": array of 5-6 strings, "highlighted": boolean (only middle one true), "cta": string } }' : ''}
${enabledSections.includes('faq') ? '- "faq": array of 5-6 objects with { "question": string, "answer": string }' : ''}
${enabledSections.includes('cta') ? '- "cta": { "headline": string, "subheadline": string, "buttonText": string }' : ''}
${enabledSections.includes('about') ? '- "about": { "description": string (2-3 sentences), "team": array of 3 objects with { "name": string, "role": string, "initial": first letter } }' : ''}
${enabledSections.includes('stats') ? '- "stats": array of 4 objects with { "number": string like "10K+", "label": string }' : ''}
${enabledSections.includes('contact') ? '- "contact": { "heading": string, "subheading": string }' : ''}
${enabledSections.includes('gallery') ? '- "gallery": array of 6 objects with { "description": string, "gradient": tailwind gradient like "from-blue-500 to-purple-600" }' : ''}
${enabledSections.includes('partners') ? '- "partners": array of 6 objects with { "name": string (realistic company names) }' : ''}
${enabledSections.includes('footer') ? '- "footer": { "columns": array of 4 objects with { "title": string, "links": array of 4-5 strings }, "copyright": string }' : ''}

Make the content professional, engaging, and specific to a ${purpose.replace(/-/g, ' ')} business. Be creative and compelling.
Return ONLY valid JSON, no markdown code blocks.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a professional copywriter specializing in landing page content. Return only valid JSON.',
        },
        { role: 'user', content: prompt },
      ],
      temperature: 0.8,
      max_tokens: 3000,
    });

    const responseText = completion.choices[0]?.message?.content || '';
    
    // Try to parse the response, falling back to default content
    try {
      const cleanedText = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      const generated = JSON.parse(cleanedText);
      
      // Merge with fallback to ensure all sections exist
      const fallback = getFallbackContent(businessName, purpose, ctaText);
      const merged = { ...fallback, ...generated };
      
      return NextResponse.json(merged);
    } catch {
      return NextResponse.json(getFallbackContent(businessName, purpose, ctaText));
    }
  } catch (error) {
    console.error('Generation error:', error);
    const { businessName = '', purpose = '', ctaText = 'Get Started' } = await request.json().catch(() => ({}));
    return NextResponse.json(getFallbackContent(businessName, purpose, ctaText));
  }
}
