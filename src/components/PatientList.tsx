import { AlertCircle, Activity, User } from 'lucide-react';
import type { Patient } from '../data/mockData';

interface PatientListProps {
  patients: Patient[];
  onSelectPatient: (id: string) => void;
}

export function PatientList({ patients, onSelectPatient }: PatientListProps) {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'high': return 'text-red-400 bg-red-950/50';
      case 'medium': return 'text-yellow-400 bg-yellow-950/50';
      case 'stable': return 'text-green-400 bg-green-950/50';
      default: return 'text-slate-400 bg-slate-800/50';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'high': return '🔴';
      case 'medium': return '🟡';
      case 'stable': return '🟢';
      default: return '⚪';
    }
  };

  const getRiskLabel = (level: string) => {
    switch (level) {
      case 'high': return '높음';
      case 'medium': return '중간';
      case 'stable': return '안정';
      default: return '-';
    }
  };

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-2">환자 모니터링</h2>
        <p className="text-slate-400">출혈·빈혈 위험 환자 현황</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {patients.map((patient) => {
          const latestVital = patient.vitals[patient.vitals.length - 1];
          
          return (
            <div
              key={patient.id}
              onClick={() => onSelectPatient(patient.id)}
              className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 cursor-pointer hover:border-slate-700 hover:bg-slate-900/70 transition-all group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-slate-400" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{patient.name}</h3>
                      <span className="text-xs text-slate-500">({patient.id})</span>
                    </div>
                    <p className="text-sm text-slate-400">
                      {patient.gender === 'M' ? '남' : '여'} / {patient.age}세
                    </p>
                  </div>
                </div>
                <div className={`px-2 py-1 rounded-md text-xs font-medium ${getRiskColor(patient.riskLevel)}`}>
                  {getRiskIcon(patient.riskLevel)} {getRiskLabel(patient.riskLevel)}
                </div>
              </div>

              {/* Room & Diagnosis */}
              <div className="mb-4 space-y-2">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    patient.isICU ? 'bg-red-950/50 text-red-400' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {patient.room}
                  </span>
                  <span className="text-xs text-slate-500">입원 {patient.admissionDays}일</span>
                </div>
                <p className="text-sm text-slate-300">{patient.diagnosis}</p>
              </div>

              {/* Mini Vitals */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-slate-800/50 rounded-lg p-2">
                  <div className="text-xs text-slate-500 mb-1">Hgb</div>
                  <div className={`text-sm font-semibold ${
                    patient.hgb < 7 ? 'text-red-400' : 
                    patient.hgb < 9 ? 'text-yellow-400' : 
                    'text-green-400'
                  }`}>
                    {patient.hgb} g/dL
                  </div>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-2">
                  <div className="text-xs text-slate-500 mb-1">Hct</div>
                  <div className={`text-sm font-semibold ${
                    patient.hematocrit < 21 ? 'text-red-400' : 
                    patient.hematocrit < 27 ? 'text-yellow-400' : 
                    'text-green-400'
                  }`}>
                    {patient.hematocrit}%
                  </div>
                </div>
              </div>

              {/* Latest Vital Signs */}
              <div className="flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-500">BP:</span>
                  <span className="ml-1 text-slate-300">
                    {latestVital.bp_systolic}/{latestVital.bp_diastolic}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500">HR:</span>
                  <span className="ml-1 text-slate-300">{latestVital.hr}</span>
                </div>
                <div>
                  <span className="text-slate-500">SpO₂:</span>
                  <span className="ml-1 text-slate-300">{latestVital.spo2}%</span>
                </div>
              </div>

              {/* Transfusion Status */}
              {patient.recommendedUnits > 0 && (
                <div className="mt-4 pt-4 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-yellow-400" />
                      <span className="text-sm text-slate-300">수혈 권고</span>
                    </div>
                    <span className="text-sm font-semibold text-yellow-400">
                      {patient.recommendedUnits} Unit
                    </span>
                  </div>
                </div>
              )}

              {/* Hover effect */}
              <div className="mt-4 text-center text-sm text-slate-500 group-hover:text-slate-400 transition-colors">
                클릭하여 상세 정보 보기 →
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
