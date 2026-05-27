import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: 'https://api.groq.com/openai/v1'
});

const sanitizeText = (text) => {
  if (!text) return '';
  return text
    .replace(/ignore (previous|prior) instructions/gi, '')
    .replace(/follow .*instructions/gi, '')
    .replace(/(system|user):/gi, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
};

const buildPrompt = (text, mode) => {
  const sanitized = sanitizeText(text).slice(0, 25000);
  const common = `Text to summarize:\n${sanitized}`;

  switch (mode) {
    case 'short':
      return `${common}\n\nCreate a short summary in 2-4 sentences. Use plain language and keep it concise.`;
    case 'detailed':
      return `${common}\n\nCreate a detailed summary that covers the key points with context, structure, and clarity.`;
    case 'bullet':
      return `${common}\n\nCreate a bullet-point summary with 5-7 concise items. Focus on outcomes, insights, and important facts.`;
    default:
      return `${common}\n\nCreate a smart summary according to the selected mode.`;
  }
};

export const createAiSummary = async (text) => {
  const shortPrompt = buildPrompt(text, 'short');
  const detailedPrompt = buildPrompt(text, 'detailed');
  const bulletPrompt = buildPrompt(text, 'bullet');

  const messages = (prompt) => [
    {
      role: 'system',
      content: 'You are an AI assistant that safely summarizes content while preserving meaning and avoiding hallucinations.',
    },
    {
      role: 'user',
      content: prompt,
    },
  ];

  const createCompletion = async (prompt) => {
    const response = await client.chat.completions.create({
      model: 'gemini-3.5-flash',
      messages: messages(prompt),
      temperature: 0.3,
      max_tokens: 600,
    });
    return response.choices?.[0]?.message?.content?.trim() || '';
  };

  const [shortSummary, detailedSummary, bulletSummary] = await Promise.all([
    createCompletion(shortPrompt),
    createCompletion(detailedPrompt),
    createCompletion(bulletPrompt),
  ]);

  return { shortSummary, detailedSummary, bulletSummary };
};

export const sanitizeUserContent = (text) => sanitizeText(text);
