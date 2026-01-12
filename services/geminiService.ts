
import { GoogleGenAI } from "@google/genai";

// Fix: Initializing GoogleGenAI globally with direct process.env.API_KEY access
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export class ExperticoAI {
  async summarizeRelationship(clientNotes: string[]) {
    try {
      // Fix: Call generateContent directly on the ai instance with the required model name
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analysiere die folgenden Kundennotizen und gib eine kurze Zusammenfassung der Beziehungsgesundheit und nächste Schritte: \n${clientNotes.join('\n')}`,
        config: {
          systemInstruction: "Du bist ein erfahrener Account Manager für Expertico. Deine Berichte sind präzise, professionell und nutzen schweizerisches Deutsch."
        }
      });
      // Fix: Access the text property directly (not a method)
      return response.text;
    } catch (error) {
      console.error("AI Summarization failed:", error);
      return "Zusammenfassung aktuell nicht verfügbar.";
    }
  }

  async generateAgentResponse(draft: string) {
    // Fix: Call generateContent directly on the ai instance
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Verbessere diesen E-Mail-Entwurf für einen Kunden: \n${draft}`,
    });
    // Fix: Access the text property directly
    return response.text;
  }
}

export const experticoAI = new ExperticoAI();
