import { Elysia } from 'elysia';
import { cors } from '@elysiajs/cors';

const PORT = 3001;

const portfolioContext = `
Girish Tryambake - Senior AI-First Tech Lead

CONTACT:
- Email: girishjsengineer@gmail.com
- Phone: 561-907-6655
- Location: Bay Area, CA
- Portfolio: leadw.tryambake.com

SUMMARY:
15+ years shipping software at Google, Nike, Albertsons, and Autodesk. Expert in Agentic Development Workflows, leveraging context-aware AI tools to accelerate the SDLC.

SKILLS:
- AI / Agentic: Agentic Workflows, Prompt & Context Engineering, VibeCoding with Claude Code, Windsurf, GitHub Copilot
- Frontend: React (10+ yrs), Next.js (4+ yrs), TypeScript (5+ yrs), Angular, Micro-Frontends (Piral.js)
- Backend: Node.js, GraphQL, REST APIs
- Cloud/DevOps: AWS Lambda, CloudFormation, Docker, S3, EC2
- Testing: Jest, Mocha, TDD/BDD
- Other: Web Serial API, RFCOMM/Bluetooth, HTML5/SCSS, ShadCN/Tailwind, Shopify

KEY ACHIEVEMENTS:
- Architected AI-native CI/CD pipeline saving ~$100K/year at Albertsons
- Reduced cloud compute overhead by 25% via AI-driven pipeline
- Reduced bugs by 10%, increased code coverage by 33% via AI-augmented review workflows
- Reduced release time by 37% through automated cloud-native deployments
- Solved complex hardware-software integration for Google Pixel Buds via Web Serial API
- Reduced manual product sourcing by 67% at Nike via Artemis Product Admin App
- Led migration from Next.js to Angular, improving performance by 23%

EXPERIENCE:

Albertsons (Apr 2025 - Present) - UI Tech Lead
- Architected AI-native CI/CD pipeline, saved ~$100K/year
- Led team of 5 engineers, reduced bugs 10%, increased code coverage 33%

Google (Dec 2022 - Apr 2025) - Senior Software Developer
- Web Serial API & RFCOMM protocol integration for Pixel Buds Chrome

Nike (Dec 2019 - Dec 2022) - Lead Engineer
- Led D2C Ecommerce Engineering Team
- Nike Artemis Product Admin: reduced manual sourcing 67%

EDUCATION:
BE, Computer Technology - Nagpur University, India

WHAT HE DELIVERS:
- AI-Driven Development, Frontend Architecture, Technical Leadership
- Cloud & DevOps, Hardware-Software Integration, Performance & Accessibility
`;

// Simple in-memory rate limiting
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

const app = new Elysia()
  .use(cors())
  .post('/api/chat', async ({ body, request }) => {
    const { question } = body as { question: string };
    
    // Rate limiting per IP
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    const now = Date.now();
    const limit = rateLimitMap.get(ip);
    
    if (limit && now < limit.resetTime && limit.count >= 10) {
      return Response.json({ error: 'Rate limit exceeded. Try again later.' }, { status: 429 });
    }
    
    if (limit) {
      limit.count++;
    } else {
      rateLimitMap.set(ip, { count: 1, resetTime: now + 60000 });
    }
    
    if (!question) {
      return Response.json({ error: 'Question is required' }, { status: 400 });
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return Response.json({ error: 'Server not configured. Set GROQ_API_KEY environment variable.' }, { status: 500 });
    }

    const systemPrompt = `You are Girish Tryambake's AI assistant on his portfolio website. Answer questions about him based ONLY on the provided context. Be friendly, professional, concise (2-4 sentences). Highlight specific achievements with numbers when relevant. End with a soft CTA.

Context:
${portfolioContext}`;

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: question }
          ],
          temperature: 0.5,
          max_tokens: 500
        })
      });

      if (!response.ok) {
        const err = await response.text();
        return Response.json({ error: err }, { status: 500 });
      }

      const data = await response.json();
      return Response.json({ answer: data.choices[0].message.content });
    } catch (err) {
      return Response.json({ error: 'Failed to get response' }, { status: 500 });
    }
  })
  .get('/health', () => 'ok')
  .listen(PORT);

console.log(`Server running at http://localhost:${PORT}`);
