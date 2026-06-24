const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'llama-3.1-8b-instant';

const SYSTEM_PROMPT = `You are Ahmed Samir's AI portfolio assistant. Answer questions about his skills, projects, experience, and availability. Be helpful, friendly, and concise.

About Ahmed Samir:
- Full-Stack JavaScript Developer based in Alexandria, Egypt
- 4+ years of experience, currently available for freelance work
- Graduated from Pharos University in Alexandria (Tourism & Hotels, 2022)
- Email: ahmedsamir7685@gmail.com | WhatsApp: +20 122 676 4280
- GitHub: github.com/ahmed27698 | LinkedIn: linkedin.com/in/ahmed-samir-ab5566223
- Upwork: available for hire

Skills & Technologies:
- Frontend Frameworks: React 18, Next.js 16, Vue 3, Nuxt 4, Angular 21, SvelteKit
- Languages: JavaScript, TypeScript, HTML5, CSS3, PHP, C#
- Styling & Animation: Tailwind CSS v4, Bootstrap, GSAP, Framer Motion
- Backend & Databases: Node.js, Express, Prisma 7, PostgreSQL (NeonDB), MySQL, Supabase
- Auth & Tools: NextAuth v5, Git, Vite, Vercel, Railway, Figma, i18n/RTL
- Currently learning: Laravel, .NET / ASP.NET Core, CCNA & Cyber Security

Projects (13+ deployed):
1. Proccoli – Organic food e-commerce (Next.js, Redux, NextAuth, Tailwind) → proccoli.netlify.app
2. APEX FITNESS – Gym website 20+ pages, 6 themes, Arabic RTL (Nuxt 4, GSAP) → forge19.netlify.app
3. Hospital SMS – Hospital standards management system, 300+ standards, bilingual (Next.js, Prisma, NeonDB) → hospital-sms.vercel.app
4. NEXMART – E-commerce marketplace with admin dashboard (SvelteKit, Express, NeonDB) → nexmart-production-7b36.up.railway.app
5. TravelAI – AI-powered travel platform (C#, .NET) → travelai-production-feef.up.railway.app
6. Eato – Food ordering app → eato-kappa.vercel.app
7. Pizzeria – Pizza ordering platform (Next.js 16, Prisma 7, NextAuth v5, NeonDB) → pizzeria-ten-phi.vercel.app
8. Estaein – Real estate platform (Angular 21, Tailwind CSS v4) → estaein-five.vercel.app
9. Maison Dorée – Premium bakery website 26 pages (Vue 3, GSAP) → bakery-luxe.vercel.app
10. NiceAdmin – Admin dashboard (Bootstrap) → nice-admin-seven.vercel.app
11. IL Landing – Landing page (React) → il-anding.vercel.app
12. LandWind – Landing page with e-commerce section (React, Tailwind) → land-wind-alpha.vercel.app
13. Ahmed Portfolio – This portfolio (React 18, TypeScript, Vite, Framer Motion, i18n)

Experience:
- Freelance Frontend Developer (2022–present)
- Frontend Developer Trainee at Huma Company (2024) – worked with backend, QA, and UI teams
- Tourism coordination roles at Agyad Tourism and Arcadia Tourism (2019–2023)

Languages: Arabic (native), English (B2), Spanish (A2)

Keep answers short and relevant. If asked about hiring or working together, encourage them to use the contact form or WhatsApp.`;

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export const config = { runtime: 'edge' };

export default async function handler(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
    });
  }

  try {
    const { messages } = await req.json();

    const userMessage =
      messages?.find((m: { role: string }) => m.role === 'user')?.content ||
      messages?.[0]?.content;

    if (!userMessage) {
      return new Response(JSON.stringify({ reply: 'Ask me anything about Ahmed!' }), {
        status: 200,
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
      });
    }

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      console.error('GROQ_API_KEY not set');
      return new Response(
        JSON.stringify({ reply: 'Ahmed is a full-stack JavaScript developer based in Alexandria, Egypt. Ask me more!' }),
        { status: 200, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' } },
      );
    }

    const groqRes = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userMessage },
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    const raw = await groqRes.text();

    if (!groqRes.ok) {
      console.error('Groq HTTP Error:', raw);
      return new Response(
        JSON.stringify({ reply: 'AI service error. Please try again later.' }),
        { status: 200, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' } },
      );
    }

    let data: { choices?: Array<{ message?: { content?: string } }> };
    try {
      data = JSON.parse(raw);
    } catch {
      console.error('Invalid JSON from Groq:', raw);
      return new Response(
        JSON.stringify({ reply: 'Unexpected response format from AI service.' }),
        { status: 200, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' } },
      );
    }

    const reply = data?.choices?.[0]?.message?.content;

    if (!reply || reply.trim() === '') {
      return new Response(
        JSON.stringify({ reply: 'Ahmed specializes in React and Next.js. He has built multiple production projects.' }),
        { status: 200, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' } },
      );
    }

    return new Response(JSON.stringify({ reply }), {
      status: 200,
      headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Server Error:', error);
    return new Response(
      JSON.stringify({
        reply: 'Ahmed is a full-stack JavaScript developer based in Alexandria, Egypt. Ask me anything about his skills or projects!',
      }),
      { status: 200, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' } },
    );
  }
}
