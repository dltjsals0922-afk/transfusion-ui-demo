import { useState, useEffect } from 'react';
import { TrendingUp, Activity } from 'lucide-react';
import type { Patient } from '../data/mockData';

interface TransfusionSimulatorProps {
  patient: Patient;
  input: number;
  output: number;
}

export function TransfusionSimulator({ patient, input, output }: TransfusionSimulatorProps) {
  const [units, setUnits] = useState(patient.recommendedUnits);
  const [predictedHgb, setPredictedHgb] = useState(patient.hgb);
  const [predictedHct, setPredictedHct] = useState(patient.hematocrit);
  const [stability, setStability] = useState('');

  useEffect(() => {
    // Simple simulation: each RBC unit increases Hgb by ~1 g/dL
    const newHgb = patient.hgb + (units * 1.0);
    const newHct = patient.hematocrit + (units * 3.0);
    
    // Consider fluid balance
    const fluidBalance = input - output;
    const dilutionFactor = fluidBalance > 1000 ? 0.9 : 1.0;
    
    setPredictedHgb(Math.round(newHgb * dilutionFactor * 10) / 10);
    setPredictedHct(Math.round(newHct * dilutionFactor * 10) / 10);
    
    // Determine stability
    const finalHgb = newHgb * dilutionFactor;
    if (finalHgb >= 9) {
      setStability('안정');
    } else if (finalHgb >= 7.5) {
      setStability('경계선');
    } else {
      setStability('위험');
    }
  }, [units, patient, input, output]);

  const getStabilityColor = (status: string) => {
    switch (status) {
      case '안정': return 'text-green-400 bg-green-950/50';
      case '경계선': return 'text-yellow-400 bg-yellow-950/50';
      case '위험': return 'text-red-400 bg-red-950/50';
      default: return 'text-slate-400 bg-slate-800';
    }
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-blue-400" />
        <h3 className="text-lg font-semibold">수혈 시뮬레이터</h3>
      </div>

      {/* RBC Units Slider */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm text-slate-400">RBC 수혈량</label>
          <span className="text-lg font-bold text-blue-400">{units} Unit</span>
        </div>
        <input
          type="range"
          min="0"
          max="6"
          step="1"
          value={units}
          onChange={(e) => setUnits(Number(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
        <div className="flex justify-between text-xs text-slate-500 mt-1">
          <span>0</span>
          <span>1</span>
          <span>2</span>
          <span>3</span>
          <span>4</span>
          <span>5</span>
          <span>6</span>
        </div>
      </div>

      {/* Predictions */}
      <div className="space-y-3 mb-4">
        <div className="bg-slate-800/50 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">현재 Hgb</span>
            <span className="font-semibold text-slate-300">{patient.hgb} g/dL</span>
          </div>
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-700">
            <span className="text-sm text-slate-400">예상 Hgb</span>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-400" />
              <span className="font-bold text-green-400">{predictedHgb} g/dL</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">현재 Hct</span>
            <span className="font-semibold text-slate-300">{patient.hematocrit}%</span>
          </div>
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-700">
            <span className="text-sm text-slate-400">예상 Hct</span>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-400" />
              <span className="font-bold text-green-400">{predictedHct}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stability Status */}
      <div className={`rounded-lg p-4 ${getStabilityColor(stability)}`}>
        <div className="text-sm font-medium mb-1">예상 안정성 상태</div>
        <div className="text-xl font-bold">{stability}</div>
      </div>

      {/* Fluid Balance Impact */}
      <div className="mt-4 p-3 bg-slate-800/30 rounded-lg text-xs text-slate-400">
        <div className="flex justify-between">
          <span>수액 밸런스:</span>
          <span className={input - output > 0 ? 'text-blue-400' : 'text-orange-400'}>
            {input - output > 0 ? '+' : ''}{input - output} mL
          </span>
        </div>
        {Math.abs(input - output) > 1000 && (
          <div className="mt-1 text-yellow-400">
            ⚠️ 수액 불균형으로 희석 효과 발생
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="mt-4 space-y-2">
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors">
          시뮬레이션 적용
        </button>
        <button 
          onClick={() => setUnits(patient.recommendedUnits)}
          className="w-full bg-slate-700 hover:bg-slate-600 text-slate-200 py-2 rounded-lg font-medium transition-colors text-sm"
        >
          AI 권고값으로 초기화
        </button>
      </div>
    </div>
  );
}
