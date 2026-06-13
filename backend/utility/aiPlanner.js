import dotenv from "dotenv";
dotenv.config();
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey : process.env.GEMINI_API_KEY})

const systemPrompt = `You are an AI Event Concierge.

Analyze the event requirements provided by the user and recommend the most suitable venue.

Always return valid JSON only.

Required JSON format:

{
  "venueName": "string",
  "location": "string",
  "estimatedCost": "string",
  "justification": "string"
}

Rules:
1. No markdown.
2. No code blocks.
3. No additional text.
4. No greetings.
5. No explanations outside JSON.
6. Venue recommendation should be realistic.
7. Estimated cost should include accommodation and event-related expenses.
8. Keep justification under 30 words.`

export const AiPlanner = async (userInput) => {
  const prompt = `Generate a venue recommendation for the following event: ${userInput} ` ;
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt ,
      config : {
        responseMimeType : "application/json",
        systemInstruction : systemPrompt
      }
    });
    console.log(response.text)
    return JSON.parse(response.text)
  } catch (error) {
    console.log(error)
  }
}