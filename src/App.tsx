import { useState } from 'react';
import { PatientList } from './components/PatientList';
import { PatientDetail } from './components/PatientDetail';
import { CornerPanel } from './components/CornerPanel';
import { mockPatients } from './data/mockData';

export default function App() {
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [cornerPanelVisible, setCornerPanelVisible] = useState(true);

  const patient = selectedPatient 
    ? mockPatients.find(p => p.id === selectedPatient) 
    : null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-slate-100">임상 수혈 모니터링 시스템</h1>
              <p className="text-sm text-slate-400 mt-1">출혈·빈혈 위험 환자 통합 대시보드</p>
            </div>
            {selectedPatient && (
              <button
                onClick={() => setSelectedPatient(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-sm"
              >
                ← 환자 목록으로
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative">
        {!selectedPatient ? (
          <PatientList 
            patients={mockPatients} 
            onSelectPatient={setSelectedPatient}
          />
        ) : (
          <PatientDetail 
            patient={patient!}
          />
        )}

        {/* Corner Panel - Always visible */}
        {selectedPatient && cornerPanelVisible && (
          <CornerPanel 
            patient={patient!}
            onClose={() => setCornerPanelVisible(false)}
          />
        )}

        {/* Restore Corner Panel Button */}
        {selectedPatient && !cornerPanelVisible && (
          <button
            onClick={() => setCornerPanelVisible(true)}
            className="fixed bottom-6 right-6 w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-full shadow-lg flex items-center justify-center transition-all z-40"
            title="수혈 정보 패널 열기"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </button>
        )}
      </main>
    </div>
  );
}
