import 'dotenv/config';
import express from 'express';

const app = express();
app.use(express.json());

app.post('/api/chat', async (req, res) => {
  const { messages, system } = req.body;

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ error: 'GEMINI_API_KEY is not set in your .env file.' });
  }

  // Convert messages from {role:'user'|'assistant'} to Gemini's {role:'user'|'model'}
  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  const body = {
    system_instruction: { parts: [{ text: system }] },
    contents,
    generationConfig: { maxOutputTokens: 1024 },
  };

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${process.env.GEMINI_API_KEY}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error('Gemini API error:', response.status, err);
      if (response.status === 429) {
        return res.status(429).json({ error: 'Too many requests — the free tier limit was hit. Wait a minute and try again.' });
      }
      if (response.status === 400) {
        return res.status(400).json({ error: 'Invalid request. Your API key may not be activated yet — check aistudio.google.com.' });
      }
      if (response.status === 403) {
        return res.status(403).json({ error: 'API key rejected. Double-check the key in your .env file.' });
      }
      return res.status(response.status).json({ error: `API error ${response.status}. Check your API key and try again.` });
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      return res.status(500).json({ error: 'No response from Gemini.' });
    }
    res.json({ content: text });
  } catch (err) {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Something went wrong on the server.' });
  }
});

const PORT = 8787;
app.listen(PORT, () => console.log(`Hatch server running on http://localhost:${PORT}`));
