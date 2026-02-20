import { OpenAI } from 'openai';
import { NextResponse } from 'next/server';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { content, targetKeyword } = await req.json();

    if (!content) {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 });
    }

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a professional SEO Content Auditor. Analyze the provided text for SEO gaps, readability, and optimization. Return a JSON object with: "score" (0-100), "readability" (description), "seoGaps" (array of strings), "suggestedKeywords" (array of strings), "improvements" (array of objects with "title" and "description").',
        },
        {
          role: 'user',
          content: `Analyze this content for SEO and readability. Target keyword (if any): "${targetKeyword || 'none'}". \n\nContent: "${content}"`,
        },
      ],
      temperature: 0.5,
      response_format: { type: 'json_object' },
    });

    const auditData = JSON.parse(response.choices[0].message.content || '{}');

    return NextResponse.json(auditData);
  } catch (error) {
    console.error('Error auditing content:', error);
    return NextResponse.json(
      { error: 'Failed to audit content. Please try again.' },
      { status: 500 }
    );
  }
}

