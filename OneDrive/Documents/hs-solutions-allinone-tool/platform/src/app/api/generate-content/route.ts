import { openai } from '@ai-sdk/openai';
import { google } from '@ai-sdk/google';
import { generateText } from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
    const { topic, audience, tone, context, type } = await req.json();

    const isBlog = type === 'blog';

    const prompt = isBlog
        ? `Generate a high-fidelity, magazine-style blog post for HS Solutions.
       Topic: ${topic}
       Target Audience: ${audience}
       Tone: ${tone}
       Raw Context: ${context}
       
       Write it in Markdown format with a compelling headline, subheadings, and a clean professional structure. 
       Make it feel authoritative and "bad ass".`
        : `Act as a world-class Prompt Engineer. 
       Goal: Create a highly optimized system prompt for an LLM based on the user's request.
       User Goal: ${topic}
       Target Audience: ${audience}
       Context/Constraints: ${context}
       
       Use the C.R.A.F.T. Framework (Context, Role, Action, Format, Tone).
       Output ONLY the prompt itself in a code block, ready to be copied.
       Ensure the prompt uses variable placeholders like [INSERT DATA] where appropriate.
       Make the generated prompt sophisticated, robust, and designed for complex reasoning.`;

    try {
        const { text } = await generateText({
            model: isBlog ? openai('gpt-4o') : google('gemini-1.5-pro'),
            prompt: prompt,
        });

        return new Response(JSON.stringify({ content: text }), {
            headers: { 'Content-Type': 'application/json' },
        });
    } catch (error) {
        console.error('AI Generation Error:', error);
        return new Response(JSON.stringify({ error: 'Failed to generate content' }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' },
        });
    }
}
