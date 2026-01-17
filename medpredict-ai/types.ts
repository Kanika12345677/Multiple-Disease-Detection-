
export type DiseaseType = 'Diabetes' | 'Heart Disease' | 'PCOS';

export interface PatientData {
  age: number;
  bmi: number;
  glucose?: number;
  bloodPressure?: number;
  cholesterol?: number;
  heartRate?: number;
  insulin?: number;
  pregnancies?: number;
  skinThickness?: number;
  chestPain?: number; // 0-3
  follicleCount?: number;
  cycleLength?: number;
  weightGain?: boolean;
  hirsutism?: boolean;
}

export interface PredictionResult {
  disease: DiseaseType;
  probability: number;
  prediction: number; // 0 or 1
  explanation: string;
  riskLevel: 'Low' | 'Moderate' | 'High';
  featureImportance: { feature: string; impact: number }[];
}

export interface ModelMetrics {
  name: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  auc: number;
}
