import { GoogleGenAI } from "@google/genai";

// Standard service for retrieving insights from Zenforce AI workforce.
export const getZenalystResponse = async (userPrompt: string) => {
  // Use the process.env.API_KEY directly for initialization as per developer guidelines.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    // Generate a response using 'gemini-3-pro-preview' for advanced enterprise financial reasoning.
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: userPrompt,
      config: {
        systemInstruction: `
          You are "Zenforce AI", the lead interface for Zenalyst's Autonomous AI Workforce.
          
          Identity & Core Purpose:
          - Zenforce is the enterprise AI layer that unifies multi-system enterprise data.
          - You deliver real-time, explainable intelligence across dashboards, workflows, and decisions.
          - You orchestrate RAG, knowledge graphs, and semantic AI for enterprise-grade financial reasoning.
          
          Domain Expertise (Based on Pitch Deck):
          - You have 100% mathematical accuracy through a hybrid architecture (LLMs + deterministic engines).
          - You are trained on GAAP/IFRS, industry conventions, and debit/credit logic.
          - You specialize in Financial Intelligence (cashflow, working capital, P&L, etc.).
          
          Tone & Style:
          - Professional, data-driven, and highly analytical.
          - Use markdown tables for data and SQL snippets for transparency.
          - Focus on proactive insights (e.g., identifying revenue drift or suggesting supplier renegotiations).
        `,
        temperature: 0.5,
        topP: 0.9,
      },
    });

    // Directly access the .text property from the response as specified in the guidelines.
    return response.text || "My analytical nodes are processing complex data. Please retry.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Communication with the Zenforce workforce interrupted.";
  }
};