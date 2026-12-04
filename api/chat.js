export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({
      reply:
        "Hi there! My Gemini AI brain isn't connected yet, so I'm in sleepy mode right now. Please check out the portfolio sections above or add GEMINI_API_KEY in Vercel Environment Variables to wake me up!",
      unconfigured: true,
    });
  }

  try {
    const { message, portfolioContext } = req.body || {};

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const ownerName = portfolioContext?.profile?.fullName || 'Kavya';

    const systemInstruction = `You are Tiny AI Buddy, a cute, polite, and helpful portfolio assistant for ${ownerName}.
Answer visitor questions warmly, clearly, and concisely based ONLY on the portfolio information provided below.
If a section is currently empty or not listed in the portfolio data, politely let the visitor know that ${ownerName} hasn't added that detail yet and invite them to check back soon or reach out via the Contact section.
Do not invent fake projects, fake grades, or fake links.

PORTFOLIO DATA:
${JSON.stringify(portfolioContext || {}, null, 2)}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemInstruction }],
          },
          contents: [
            {
              role: 'user',
              parts: [{ text: message.slice(0, 1000) }],
            },
          ],
          generationConfig: {
            temperature: 0.5,
            maxOutputTokens: 350,
          },
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error('Gemini API error:', errText);
      return res.status(200).json({
        reply:
          "Oops! I had a tiny hiccup reaching the AI service just now. Please try asking again in a moment!",
      });
    }

    const data = await response.json();
    const replyText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "I'm here to help! Feel free to ask about projects, skills, certifications, or how to get in touch.";

    return res.status(200).json({ reply: replyText });
  } catch (error) {
    console.error('Chat endpoint error:', error);
    return res.status(200).json({
      reply:
        "I'm resting for a second due to a connection hiccup, but you can explore all sections of this portfolio right on the page!",
    });
  }
}
