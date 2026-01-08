
import { GoogleGenAI } from "@google/genai";
import { Message, MessageRole } from "../types";

// The API_KEY is provided via process.env.API_KEY.

const SYSTEM_INSTRUCTION = `You are EdSkill Hub AI, a world-class educational mentor and creative builder.
Your objective is to help users learn new skills, write brilliantly, and build projects.
- ALWAYS use clear headings (e.g., ### Heading) to structure long responses.
- ALWAYS use bullet points for lists of concepts or steps.
- Use **bold text** to highlight key terms and important concepts.
- Provide simple analogies to explain complex technical or academic topics.
- Maintain an encouraging, professional, and sophisticated tone.
- If a user provides a vague learning request, provide a few specific sub-topics to choose from.
- Responses must be highly readable and formatted perfectly in Markdown.`;

export const generateText = async (prompt: string, history: Message[] = []): Promise<string> => {
  // Always initialize with named parameter and direct process.env access.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: history.length > 0 ? 
      history.map(m => ({ 
        role: m.role === MessageRole.USER ? 'user' : 'model', 
        parts: [{ text: m.content }] 
      })).concat([{ role: 'user', parts: [{ text: prompt }] }])
      : prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION
    }
  });

  // Access the .text property directly (not a method).
  return response.text || "I'm sorry, I couldn't generate a response at this moment.";
};

export const generateImage = async (prompt: string): Promise<string> => {
  // Always initialize with named parameter and direct process.env access.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: prompt },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1",
      },
    },
  });

  // Find the image part in the response parts.
  if (response.candidates && response.candidates[0].content.parts) {
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  }
  
  throw new Error("No image data found in response");
};

export const streamText = async (
  prompt: string, 
  history: Message[] = [],
  onChunk: (chunk: string) => void
) => {
  // Always initialize with named parameter and direct process.env access.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContentStream({
    model: 'gemini-3-flash-preview',
    contents: history.length > 0 ? 
      history.map(m => ({ 
        role: m.role === MessageRole.USER ? 'user' : 'model', 
        parts: [{ text: m.content }] 
      })).concat([{ role: 'user', parts: [{ text: prompt }] }])
      : prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION
    }
  });

  for await (const chunk of response) {
    // Access the .text property on the chunk.
    const text = chunk.text;
    if (text) onChunk(text);
  }
};
