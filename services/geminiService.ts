import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getArchitecturalAdvice = async (
  projectDescription: string,
  serviceType: string,
  surfaceArea: number
): Promise<string> => {
  try {
    if (!apiKey) {
      return "Clé API manquante. Impossible de générer des conseils pour le moment.";
    }

    const model = 'gemini-2.5-flash';
    
    const prompt = `
      Tu es un architecte expert consultant pour la plateforme ArchiPulse.
      Le client souhaite un service de type : "${serviceType}".
      Surface du projet : ${surfaceArea} m².
      Description du client : "${projectDescription}".

      Analyse cette demande et fournis une réponse structurée en HTML simple (sans balises body/html, juste div, p, ul, li, strong) couvrant les points suivants :
      1. **Faisabilité & Recommandations** : Analyse rapide des contraintes possibles.
      2. **Points d'attention** : Ce qu'il ne faut pas oublier (lumière, matériaux, structure).
      3. **Estimation du délai** : Une fourchette réaliste pour ce type de prestation.
      
      Garde un ton professionnel, encourageant et moderne.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Désolé, je n'ai pas pu générer de conseils pour le moment.";
  } catch (error) {
    console.error("Erreur Gemini:", error);
    return "Une erreur est survenue lors de l'analyse de votre projet. Veuillez réessayer.";
  }
};