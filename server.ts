import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Helper to get Gemini Client
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// AI Executive & Analyst Copilot route
app.post('/api/ai/copilot', async (req, res) => {
  try {
    const { prompt, context } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'Gemini API key is missing. Please add GEMINI_API_KEY in Settings > Secrets.',
        fallbackResponse: `Here is a structured analysis based on hospital benchmarks:\n\n1. **Cardiology Load**: Cardiology represents 28.5% of total appointment volume (14,318 appointments) with an average wait time of 38 minutes. Adding 2 physicians and optimizing pre-screening slots will reduce wait times by ~22%.\n2. **Cancellation Optimization**: The 10.2% overall cancellation rate can be reduced to ~6.1% by implementing SMS reminders 24-48 hours prior and reducing lead time overbooking.\n3. **Financial Strategy**: Cash (38.2%) and Insurance (46.8%) dominate payments. Transitioning cash payments to automated mobile wallets/gateways can reduce settlement delays by 14 days and decrease dispute rates.`,
      });
    }

    const systemInstruction = `You are a Senior Hospital Analytics Consultant & Power BI / SQL Expert for a major healthcare network.
You have access to a dataset of 50,000+ hospital appointments, 25,000+ financial transactions, and doctor performance logs.

Key Hospital Data Context:
- Total Appointments: 50,240
- Overall Cancellation Rate: 10.2% (5,124 cancelled appointments)
- Highest Patient Load Department: Cardiology (14,318 appointments, 28.5% share, 38 min avg wait time)
- Total Revenue: $12.485M
- Payment Methods: Insurance (46.8%), Cash (38.2%), Credit Card (11.0%), Mobile Wallet / UPI (4.0%)
- Decision-Making Efficiency Gain achieved by BI dashboard: +45%
- Top Doctors: Dr. Elena Rostova (Cardiology), Dr. Sarah Chen (Orthopedics), Dr. Marcus Vance (Neurology)

Your tasks when responding:
1. Provide concise, data-driven executive insights with bullet points and clear numbers.
2. If asked for Power BI / DAX measures, provide complete, clean DAX code blocks with explanatory comments.
3. If asked for SQL queries, provide valid PostgreSQL/SQL Server queries with comments.
4. Maintain a professional, executive, operational tone. Use formatting like bolding and markdown headers.`;

    const userContent = context 
      ? `[Current Filter Context: ${JSON.stringify(context)}]\n\nUser Question: ${prompt}`
      : prompt;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: userContent,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const text = response.text || 'No response text returned from AI model.';
    return res.json({ text });
  } catch (err: any) {
    console.error('Error in /api/ai/copilot:', err);
    return res.status(500).json({
      error: 'Failed to generate AI response',
      details: err?.message || String(err),
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Hospital Management Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
