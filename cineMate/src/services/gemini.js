const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_MODEL = 'gemini-1.5-flash';

const extractJsonArray = (text) => {
  const start = text.indexOf('[');
  const end = text.lastIndexOf(']');

  if (start === -1 || end === -1 || end <= start) {
    throw new Error('No JSON array found in Gemini response.');
  }

  return JSON.parse(text.slice(start, end + 1));
};

export const getAiMovieRecommendations = async (userPrompt) => {
  if (!GEMINI_API_KEY) {
    throw new Error('Missing VITE_GEMINI_API_KEY in environment.');
  }

  const prompt = `You are a movie recommendation assistant.\nUser preference: "${userPrompt}"\n\nReturn exactly 5 recommendations as a JSON array only (no markdown) where each object has:\n- title (string)\n- year (number)\n- genre (string)\n- why (string, short explanation in English with a little mixed local-language flavor)\n\nKeep it family-safe and practical.`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 600,
        },
      }),
    }
  );

  if (!response.ok) {
    throw new Error('Gemini request failed.');
  }

  const data = await response.json();
  const text =
    data?.candidates?.[0]?.content?.parts?.map((part) => part.text).join('') || '';

  const recommendations = extractJsonArray(text);

  return recommendations.slice(0, 5);
};
