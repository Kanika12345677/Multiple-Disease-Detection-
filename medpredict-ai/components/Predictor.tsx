
import React, { useState } from 'react';
import { DiseaseType, PatientData, PredictionResult } from '../types';
import { predictDisease } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Predictor: React.FC = () => {
  const [disease, setDisease] = useState<DiseaseType>('Diabetes');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  
  const [formData, setFormData] = useState<PatientData>({
    age: 45,
    bmi: 28.5,
    glucose: 120,
    bloodPressure: 80,
    insulin: 15,
    cholesterol: 180,
    heartRate: 72,
    pregnancies: 0,
    skinThickness: 20,
    chestPain: 0,
    follicleCount: 0,
    cycleLength: 28,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : Number(value)
    }));
  };

  const handlePredict = async () => {
    setLoading(true);
    setResult(null);
    try {
      const prediction = await predictDisease(disease, formData);
      setResult(prediction);
    } catch (error) {
      console.error(error);
      alert("Error generating prediction. Please check your API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          Clinical Input Form
        </h2>
        
        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-500 mb-2 uppercase tracking-wide">Select Diagnostic Target</label>
          <div className="grid grid-cols-3 gap-3">
            {['Diabetes', 'Heart Disease', 'PCOS'].map((d) => (
              <button
                key={d}
                onClick={() => setDisease(d as DiseaseType)}
                className={`py-3 px-4 rounded-xl text-sm font-bold transition-all ${
                  disease === d 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Age</label>
              <input type="number" name="age" value={formData.age} onChange={handleInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">BMI</label>
              <input type="number" step="0.1" name="bmi" value={formData.bmi} onChange={handleInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            {disease === 'Diabetes' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Glucose Level</label>
                  <input type="number" name="glucose" value={formData.glucose} onChange={handleInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Pregnancies</label>
                  <input type="number" name="pregnancies" value={formData.pregnancies} onChange={handleInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
              </>
            )}
            {disease === 'Heart Disease' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Cholesterol</label>
                  <input type="number" name="cholesterol" value={formData.cholesterol} onChange={handleInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Resting BP</label>
                  <input type="number" name="bloodPressure" value={formData.bloodPressure} onChange={handleInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
              </>
            )}
          </div>

          <div className="space-y-4">
             {disease === 'PCOS' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Cycle Length</label>
                  <input type="number" name="cycleLength" value={formData.cycleLength} onChange={handleInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Follicle Count</label>
                  <input type="number" name="follicleCount" value={formData.follicleCount} onChange={handleInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
              </>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Heart Rate</label>
              <input type="number" name="heartRate" value={formData.heartRate} onChange={handleInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Insulin</label>
              <input type="number" name="insulin" value={formData.insulin} onChange={handleInputChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>
        </div>

        <button
          onClick={handlePredict}
          disabled={loading}
          className="w-full mt-10 bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Processing ML Pipeline...
            </>
          ) : 'Execute Prediction Pipeline'}
        </button>
      </div>

      <div className="space-y-8">
        {result ? (
          <>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Prediction Results</h3>
                  <p className="text-slate-500 text-sm">Target: {result.disease}</p>
                </div>
                <div className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest ${
                  result.riskLevel === 'High' ? 'bg-red-100 text-red-600' : 
                  result.riskLevel === 'Moderate' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'
                }`}>
                  {result.riskLevel} Risk
                </div>
              </div>

              <div className="flex items-center gap-8 mb-8">
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-100" />
                    <circle 
                      cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" 
                      strokeDasharray={364}
                      strokeDashoffset={364 - (result.probability * 364)}
                      className={`${result.probability > 0.7 ? 'text-red-500' : 'text-blue-500'} transition-all duration-1000 ease-out`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold">{(result.probability * 100).toFixed(0)}%</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Confidence</span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-sm text-slate-700 leading-relaxed italic">
                      "{result.explanation}"
                    </p>
                  </div>
                </div>
              </div>

              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Feature Impact (Local Interpretability)</h4>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={result.featureImportance} layout="vertical" margin={{ left: -20 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="feature" type="category" width={100} tick={{ fontSize: 10, fontWeight: 600 }} />
                    <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} />
                    <Bar dataKey="impact" radius={[0, 4, 4, 0]}>
                      {result.featureImportance.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.impact > 0 ? '#3b82f6' : '#94a3b8'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-slate-100/50 border-2 border-dashed border-slate-200 rounded-3xl h-full flex flex-col items-center justify-center p-12 text-center text-slate-400">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-3xl shadow-sm mb-4">🩺</div>
            <h3 className="text-xl font-bold text-slate-600 mb-2">Awaiting Diagnosis Data</h3>
            <p className="max-w-xs">Fill out the clinical parameters on the left and execute the model pipeline to see predictions and AI-driven explanations.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Predictor;
