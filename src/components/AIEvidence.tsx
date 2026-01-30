import { useState } from 'react';
import { Brain, FileText, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import type { Patient } from '../data/mockData';

interface AIEvidenceProps {
  patient: Patient;
}

export function AIEvidence({ patient }: AIEvidenceProps) {
  const [expandedPaper, setExpandedPaper] = useState<number | null>(null);

  const togglePaper = (index: number) => {
    setExpandedPaper(expandedPaper === index ? null : index);
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <Brain className="w-5 h-5 text-purple-400" />
        <h3 className="text-lg font-semibold">AI 논문 근거</h3>
      </div>

      {/* AI Summary */}
      <div className="bg-purple-950/30 border border-purple-900/50 rounded-lg p-4 mb-4">
        <div className="text-sm text-slate-400 mb-2">환자 기저질환 + 복용 약물 분석</div>
        <div className="text-sm text-purple-200">
          {patient.comorbidities.join(', ')}
          {patient.medications.length > 0 && ` / ${patient.medications.join(', ')}`}
        </div>
      </div>

      {/* Evidence Papers */}
      {patient.evidencePapers.length > 0 ? (
        <div className="space-y-3">
          <div className="text-sm font-medium text-slate-400 mb-2">
            근거 기반 수혈 권고 ({patient.evidencePapers.length}건)
          </div>
          {patient.evidencePapers.map((paper, index) => (
            <div 
              key={index}
              className="bg-slate-800/50 rounded-lg overflow-hidden"
            >
              {/* Paper Header */}
              <button
                onClick={() => togglePaper(index)}
                className="w-full p-4 text-left hover:bg-slate-800/70 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-blue-400 flex-shrink-0" />
                      <h4 className="text-sm font-medium text-slate-200 line-clamp-2">
                        {paper.title}
                      </h4>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>{paper.journal}</span>
                      <span>•</span>
                      <span>{paper.year}</span>
                    </div>
                  </div>
                  {expandedPaper === index ? (
                    <ChevronUp className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  )}
                </div>
              </button>

              {/* Paper Details */}
              {expandedPaper === index && (
                <div className="px-4 pb-4 border-t border-slate-700/50">
                  <div className="mt-3 text-sm text-slate-300 leading-relaxed">
                    {paper.summary}
                  </div>
                  <button className="mt-3 flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                    <span>원문 보기</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-slate-500">
          <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">관련 논문 없음</p>
        </div>
      )}

      {/* AI Recommendation Summary */}
      {patient.recommendedUnits > 0 && (
        <div className="mt-4 p-3 bg-slate-800/30 rounded-lg text-sm">
          <div className="text-slate-400 mb-1">종합 권고</div>
          <div className="text-slate-200 leading-relaxed">
            현재 상태와 논문 근거를 종합하여 <span className="font-semibold text-yellow-400">{patient.recommendedUnits} Unit</span>의 RBC 수혈을 권고합니다.
          </div>
        </div>
      )}
    </div>
  );
}
