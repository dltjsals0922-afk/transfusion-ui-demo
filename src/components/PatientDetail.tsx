import { useState } from 'react';
import { User, Clock, AlertCircle } from 'lucide-react';
import type { Patient } from '../data/mockData';
import { VitalChart } from './VitalChart';
import { TransfusionSimulator } from './TransfusionSimulator';
import { AIEvidence } from './AIEvidence';
import { BloodBankPanel } from './BloodBankPanel';

interface PatientDetailProps {
  patient: Patient;
}

export function PatientDetail({ patient }: PatientDetailProps) {
  const [input, setInput] = useState(patient.input);
  const [output, setOutput] = useState(patient.output);

  return (
    <div className="container mx-auto px-6 py-8 max-w-[1800px]">
      {/* Patient Basic Info Block */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 mb-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-slate-400" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-semibold">{patient.name}</h2>
                <span className="text-slate-500">({patient.id})</span>
                <span className={`px-3 py-1 rounded-lg text-sm font-medium ${
                  patient.isICU ? 'bg-red-950/50 text-red-400' : 'bg-slate-800 text-slate-400'
                }`}>
                  {patient.room}
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm text-slate-400">
                <span>{patient.gender === 'M' ? '남성' : '여성'}</span>
                <span>•</span>
                <span>{patient.age}세</span>
                <span>•</span>
                <span>입원 {patient.admissionDays}일</span>
                <span>•</span>
                <span>ASA {patient.asa}</span>
              </div>
              <div className="text-sm">
                <span className="text-slate-400">진단명:</span>
                <span className="ml-2 text-slate-200">{patient.diagnosis}</span>
              </div>
            </div>
          </div>

          {/* Risk Badge */}
          <div className={`px-4 py-2 rounded-lg text-sm font-semibold ${
            patient.riskLevel === 'high' ? 'bg-red-950/50 text-red-400' :
            patient.riskLevel === 'medium' ? 'bg-yellow-950/50 text-yellow-400' :
            'bg-green-950/50 text-green-400'
          }`}>
            위험도: {patient.riskLevel === 'high' ? '높음' : patient.riskLevel === 'medium' ? '중간' : '안정'}
          </div>
        </div>

        {/* Comorbidities & Medications */}
        <div className="mt-4 pt-4 border-t border-slate-800 grid grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-slate-500 mb-2">기저질환</div>
            <div className="flex flex-wrap gap-2">
              {patient.comorbidities.length > 0 ? (
                patient.comorbidities.map((item, idx) => (
                  <span key={idx} className="px-2 py-1 bg-slate-800/50 rounded text-sm text-slate-300">
                    {item}
                  </span>
                ))
              ) : (
                <span className="text-sm text-slate-500">없음</span>
              )}
            </div>
          </div>
          <div>
            <div className="text-sm text-slate-500 mb-2">복용 약물</div>
            <div className="flex flex-wrap gap-2">
              {patient.medications.length > 0 ? (
                patient.medications.map((item, idx) => (
                  <span key={idx} className="px-2 py-1 bg-blue-950/30 rounded text-sm text-blue-300">
                    {item}
                  </span>
                ))
              ) : (
                <span className="text-sm text-slate-500">없음</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column: Charts & Labs */}
        <div className="xl:col-span-2 space-y-6">
          {/* Vital Sign Chart */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-4">바이탈 추이</h3>
            <VitalChart vitals={patient.vitals} />
          </div>

          {/* Lab Values */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-4">출혈·빈혈 / 응고·혈액 상태</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* Bleeding/Anemia */}
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-xs text-slate-500 mb-1">Hemoglobin</div>
                <div className={`text-xl font-bold ${
                  patient.hgb < 7 ? 'text-red-400' : 
                  patient.hgb < 9 ? 'text-yellow-400' : 
                  'text-green-400'
                }`}>
                  {patient.hgb}
                </div>
                <div className="text-xs text-slate-500">g/dL</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-xs text-slate-500 mb-1">Hematocrit</div>
                <div className={`text-xl font-bold ${
                  patient.hematocrit < 21 ? 'text-red-400' : 
                  patient.hematocrit < 27 ? 'text-yellow-400' : 
                  'text-green-400'
                }`}>
                  {patient.hematocrit}
                </div>
                <div className="text-xs text-slate-500">%</div>
              </div>

              {/* Coagulation */}
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-xs text-slate-500 mb-1">PLT</div>
                <div className={`text-xl font-bold ${
                  patient.plt < 100 ? 'text-red-400' : 'text-slate-200'
                }`}>
                  {patient.plt}
                </div>
                <div className="text-xs text-slate-500">×10³/µL</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-xs text-slate-500 mb-1">PT/INR</div>
                <div className={`text-xl font-bold ${
                  patient.pt_inr > 1.5 ? 'text-yellow-400' : 'text-slate-200'
                }`}>
                  {patient.pt_inr}
                </div>
                <div className="text-xs text-slate-500">ratio</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-xs text-slate-500 mb-1">PTT</div>
                <div className="text-xl font-bold text-slate-200">{patient.ptt}</div>
                <div className="text-xs text-slate-500">sec</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-xs text-slate-500 mb-1">Fibrinogen</div>
                <div className={`text-xl font-bold ${
                  patient.fibrinogen < 200 ? 'text-yellow-400' : 'text-slate-200'
                }`}>
                  {patient.fibrinogen}
                </div>
                <div className="text-xs text-slate-500">mg/dL</div>
              </div>

              {/* Other Biomarkers */}
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-xs text-slate-500 mb-1">Albumin</div>
                <div className="text-xl font-bold text-slate-200">{patient.albumin}</div>
                <div className="text-xs text-slate-500">g/dL</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-xs text-slate-500 mb-1">BUN</div>
                <div className="text-xl font-bold text-slate-200">{patient.bun}</div>
                <div className="text-xs text-slate-500">mg/dL</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3">
                <div className="text-xs text-slate-500 mb-1">Creatinine</div>
                <div className="text-xl font-bold text-slate-200">{patient.creatinine}</div>
                <div className="text-xs text-slate-500">mg/dL</div>
              </div>
            </div>
          </div>

          {/* Surgery Time Info */}
          {patient.aneTime && (
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">수술·마취 정보</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-800/30 rounded-lg p-3">
                  <div className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    ANE TIME
                  </div>
                  <div className="text-lg font-semibold">{patient.aneTime}</div>
                </div>
                <div className="bg-slate-800/30 rounded-lg p-3">
                  <div className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    OP TIME
                  </div>
                  <div className="text-lg font-semibold">{patient.opTime}</div>
                </div>
                <div className="bg-slate-800/30 rounded-lg p-3">
                  <div className="text-xs text-slate-500 mb-1">OP DURATION</div>
                  <div className="text-lg font-semibold">{patient.opDuration} min</div>
                </div>
              </div>
            </div>
          )}

          {/* Input/Output */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-4">Input / Output</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-400 mb-2">수액 INPUT (mL)</label>
                <input
                  type="number"
                  value={input}
                  onChange={(e) => setInput(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">출혈/소변 OUTPUT (mL)</label>
                <input
                  type="number"
                  value={output}
                  onChange={(e) => setOutput(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
            <div className="mt-3 text-sm text-slate-500">
              입력 즉시 시뮬레이터에 반영됩니다
            </div>
          </div>
        </div>

        {/* Right Column: Simulator, AI, Blood Bank */}
        <div className="space-y-6">
          {/* Transfusion Simulator */}
          <TransfusionSimulator patient={patient} input={input} output={output} />

          {/* AI Evidence */}
          <AIEvidence patient={patient} />

          {/* Blood Bank */}
          <BloodBankPanel patient={patient} />
        </div>
      </div>
    </div>
  );
}
