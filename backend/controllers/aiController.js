
import { GoogleGenAI } from "@google/genai";

export const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    // Validate message
    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a message."
      });
    }

    // Check API key
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "Gemini API key is missing. Check backend .env file."
      });
    }

    // Initialize Gemini AI
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

    // Generate AI response
    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: `You are MedCore Hospital AI Assistant.
      Answer general questions about hospital departments,
      appointments, billing, pharmacy and hospital services.
      Do not diagnose diseases or prescribe medicines.
      For emergencies, advise users to contact emergency
      services or hospital medical staff.

      User Question: ${message}`
    });

    return res.status(200).json({
      success: true,
      reply: response.text || "No response generated."
    });

  } catch (error) {
    console.error("GEMINI ERROR:", error);

    return res.status(error.status || 500).json({
      success: false,
      message: error.message || "AI service is temporarily unavailable."
    });
  }
};

