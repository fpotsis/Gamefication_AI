
import { GoogleGenAI, Type } from "@google/genai";
import { Theme, Question, Language } from "../types";
import { VODAFONE_CONTENT_SNIPPETS } from "../constants";
import { Store } from "./store";

// Initialize GoogleGenAI with the API key from process.env.API_KEY directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateQuizForTheme = async (theme: Theme): Promise<Question[]> => {
  const currentUser = Store.getCurrentUser();
  const lang: Language = currentUser?.language || 'en';
  
  const languageMap: Record<Language, string> = {
    en: 'ENGLISH',
    el: 'GREEK (Ελληνικά)',
    ro: 'ROMANIAN (Română)'
  };

  const targetLanguage = languageMap[lang];

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate 5 multiple choice questions about Vodafone Greece specifically for the category: ${theme}. 
      IMPORTANT: All questions and their respective options MUST be written in ${targetLanguage} language.
      Use this reference content as a base: ${VODAFONE_CONTENT_SNIPPETS}.
      Return the questions in JSON format with strictly 4 options each and a clear correctAnswer field.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              text: { type: Type.STRING },
              options: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswer: { type: Type.STRING }
            },
            required: ["id", "text", "options", "correctAnswer"]
          }
        }
      }
    });

    // Access .text property directly (do not use text())
    const jsonStr = response.text || '[]';
    const questions: Question[] = JSON.parse(jsonStr);
    return questions.map(q => ({ ...q, theme }));
  } catch (error) {
    console.error("Error generating questions:", error);
    
    // Fallback based on language
    const fallbackQuestions: Record<Language, Question> = {
      en: {
        id: 'fallback',
        theme,
        text: `Which Vodafone plan offers truly unlimited data and minutes?`,
        options: ["Giga Unlimited Ultra", "Basic Plan", "Simple Talk", "Mini Data"],
        correctAnswer: "Giga Unlimited Ultra"
      },
      el: {
        id: 'fallback',
        theme,
        text: `Ποιο πρόγραμμα της Vodafone προσφέρει πραγματικά απεριόριστα δεδομένα και λεπτά;`,
        options: ["Giga Unlimited Ultra", "Βασικό Πρόγραμμα", "Simple Talk", "Mini Data"],
        correctAnswer: "Giga Unlimited Ultra"
      },
      ro: {
        id: 'fallback',
        theme,
        text: `Ce abonament Vodafone oferă date și minute cu adevărat nelimitate?`,
        options: ["Giga Unlimited Ultra", "Abonament de bază", "Simple Talk", "Mini Data"],
        correctAnswer: "Giga Unlimited Ultra"
      }
    };

    return [fallbackQuestions[lang]];
  }
};
