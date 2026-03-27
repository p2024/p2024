import OpenAI from 'openai';

const fallbackDoc = (docType: string, input: Record<string, string>) => {
  const rows = Object.entries(input)
    .map(([k, v]) => `${k.toUpperCase()}: ${v || 'N/A'}`)
    .join('\n');

  return `${docType.toUpperCase()}\n\nThis is a draft legal document generated for Indian legal context.\n\n${rows}\n\nDisclaimer: This draft is for informational use only. Please verify with a licensed legal professional.`;
};

export const generateLegalDocument = async (docType: string, input: Record<string, string>) => {
  if (!process.env.OPENAI_API_KEY) {
    return fallbackDoc(docType, input);
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const response = await client.responses.create({
    model: 'gpt-4.1-mini',
    input: [
      {
        role: 'system',
        content: 'You are a legal drafting assistant for India. Produce clean, formal document drafts with headings and placeholders where needed.'
      },
      {
        role: 'user',
        content: `Create a ${docType} using:\n${JSON.stringify(input, null, 2)}\nKeep language simple and legally clear.`
      }
    ]
  });

  return response.output_text || fallbackDoc(docType, input);
};

export const askLegalAssistant = async (message: string) => {
  if (!process.env.OPENAI_API_KEY) {
    return `Under Indian law, here's a quick guidance for: "${message}"\n\n1) Gather all documents and timelines.\n2) Send a written notice if needed.\n3) Keep copies of communication.\n4) Consult a qualified advocate for case-specific advice.`;
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const response = await client.responses.create({
    model: 'gpt-4.1-mini',
    input: [
      {
        role: 'system',
        content: 'You are an Indian legal AI assistant. Explain in simple plain-English with Indian legal context. Include disclaimer that it is not legal advice.'
      },
      { role: 'user', content: message }
    ]
  });

  return response.output_text || 'I could not generate a response right now.';
};
