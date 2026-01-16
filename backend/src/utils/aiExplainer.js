import OpenAI from 'openai';

const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

// Generate AI-powered explanation for fame score changes
export const generateAIExplanation = async (name, oldScore, newScore) => {
  const change = newScore - oldScore;
  const direction = change > 0 ? 'increased' : change < 0 ? 'decreased' : 'remained stable';

  const prompt = `Explain why the fame score for ${name} ${direction} from ${oldScore} to ${newScore} in a simulated entertainment platform. Keep it short, clear, and non-predictive. Focus on simulated factors like media, trends, etc. Avoid any language suggesting future predictions or certainty.`;

  if (openai) {
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 100
      });
      return response.choices[0].message.content.trim();
    } catch (error) {
      console.error('OpenAI API error:', error);
    }
  }

  // Fallback to mock explanation if OpenAI not available or fails
  if (change > 0) {
    return `Simulated increase for ${name} due to recent media attention and trending topics.`;
  } else if (change < 0) {
    return `Simulated decrease for ${name} based on current simulated sentiment.`;
  } else {
    return `Fame score for ${name} stayed the same in this simulation.`;
  }
};