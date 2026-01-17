
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

const modelData = [
  { name: 'Logistic Regression', acc: 0.82, prec: 0.79, rec: 0.75, f1: 0.77, auc: 0.84 },
  { name: 'Random Forest', acc: 0.89, prec: 0.88, rec: 0.84, f1: 0.86, auc: 0.92 },
  { name: 'XGBoost', acc: 0.92, prec: 0.91, rec: 0.89, f1: 0.90, auc: 0.95 },
];

const radarData = [
  { subject: 'Accuracy', lr: 0.82, rf: 0.89, xgb: 0.92 },
  { subject: 'Precision', lr: 0.79, rf: 0.88, xgb: 0.91 },
  { subject: 'Recall', lr: 0.75, rf: 0.84, xgb: 0.89 },
  { subject: 'F1-Score', lr: 0.77, rf: 0.86, xgb: 0.90 },
  { subject: 'AUC', lr: 0.84, rf: 0.92, xgb: 0.95 },
];

const ModelBenchmarks: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">Model Performance Benchmarks</h3>
        <p className="text-slate-500 mb-8">Comparative analysis of baseline vs ensemble classifiers</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fontWeight: 600, fill: '#64748b' }} />
                <Radar name="XGBoost" dataKey="xgb" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                <Radar name="Random Forest" dataKey="rf" stroke="#1e293b" fill="#1e293b" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-xs font-bold text-slate-600">XGBoost (SOTA)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-800"></div>
                <span className="text-xs font-bold text-slate-600">Random Forest</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {modelData.map((m, i) => (
              <div key={i} className="p-6 rounded-2xl border border-slate-100 bg-slate-50">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold text-slate-800">{m.name}</h4>
                  <span className="text-xs px-3 py-1 bg-white rounded-full font-bold shadow-sm">Rank #{3-i}</span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold uppercase">Accuracy</span>
                    <span className="text-lg font-bold text-slate-700">{(m.acc * 100).toFixed(1)}%</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold uppercase">Recall</span>
                    <span className="text-lg font-bold text-slate-700">{(m.rec * 100).toFixed(1)}%</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold uppercase">ROC-AUC</span>
                    <span className="text-lg font-bold text-slate-700">{m.auc.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
           <h4 className="text-lg font-bold text-slate-800 mb-4">Hyperparameter Tuning Results</h4>
           <div className="space-y-4 text-sm text-slate-600">
              <p>GridSearchCV performed across 5-fold cross-validation. Optimized parameters for XGBoost:</p>
              <ul className="list-disc list-inside space-y-1 font-mono bg-slate-50 p-4 rounded-xl border border-slate-100">
                <li>n_estimators: 250</li>
                <li>learning_rate: 0.05</li>
                <li>max_depth: 6</li>
                <li>subsample: 0.8</li>
              </ul>
           </div>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
           <h4 className="text-lg font-bold text-slate-800 mb-4">Preprocessing Pipeline</h4>
           <div className="flex gap-4 items-center h-full">
              {['CLEANING', 'ENCODING', 'SCALING', 'SMOTE'].map((step, i) => (
                <React.Fragment key={step}>
                  <div className="flex flex-col items-center flex-1">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs shadow-inner">
                      {i + 1}
                    </div>
                    <span className="text-[10px] font-bold mt-2 text-slate-500">{step}</span>
                  </div>
                  {i < 3 && <div className="h-[2px] bg-slate-100 w-8 mb-4"></div>}
                </React.Fragment>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default ModelBenchmarks;
