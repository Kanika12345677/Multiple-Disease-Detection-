
import { GoogleGenAI, Type } from "@google/genai";
import { PatientData, PredictionResult, DiseaseType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const predictionSchema = {
  type: Type.OBJECT,
  properties: {
    disease: { type: Type.STRING },
    probability: { type: Type.NUMBER },
    prediction: { type: Type.INTEGER },
    explanation: { type: Type.STRING },
    riskLevel: { type: Type.STRING },
    featureImportance: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          feature: { type: Type.STRING },
          impact: { type: Type.NUMBER }
        },
        required: ["feature", "impact"]
      }
    }
  },
  required: ["disease", "probability", "prediction", "explanation", "riskLevel", "featureImportance"]
};

export const predictDisease = async (disease: DiseaseType, data: PatientData): Promise<PredictionResult> => {
  const prompt = `Act as a clinical machine learning model for ${disease} prediction. 
    Analyze the following patient clinical data and provide a diagnosis likelihood (0-1), 
    binary prediction (0 or 1), a detailed SHAP-style explanation of how features contributed, 
    and a risk level.
    Patient Data: ${JSON.stringify(data)}`;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: predictionSchema,
      thinkingConfig: { thinkingBudget: 4000 }
    },
  });

  return JSON.parse(response.text);
};

export const generateEDAInsights = async (disease: DiseaseType) => {
  const prompt = `Provide clinical insights and data preprocessing strategies for a ${disease} dataset. 
  Include typical missing value strategies, key outliers to watch for, and domain-driven feature engineering ideas.
  Format your response as a structured report with markdown.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  return response.text;
};
