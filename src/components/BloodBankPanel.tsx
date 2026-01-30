import { useState } from 'react';
import { Package, ExternalLink, Clock, CheckCircle, AlertCircle, Play, Square } from 'lucide-react';
import type { Patient } from '../data/mockData';

interface BloodBankPanelProps {
  patient: Patient;
}

export function BloodBankPanel({ patient }: BloodBankPanelProps) {
  const [isTransfusing, setIsTransfusing] = useState(false);
  const [transfusionStartTime, setTransfusionStartTime] = useState<string>('');

  const handleStartTransfusion = () => {
    const now = new Date();
    setTransfusionStartTime(now.toLocaleTimeString('ko-KR'));
    setIsTransfusing(true);
  };

  const handleStopTransfusion = () => {
    setIsTransfusing(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-400" />;
      case 'unavailable':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'available':
        return '준비완료';
      case 'pending':
        return '준비중';
      case 'unavailable':
        return '준비필요';
      default:
        return '-';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-950/30 border-green-900/50';
      case 'pending':
        return 'bg-yellow-950/30 border-yellow-900/50';
      case 'unavailable':
        return 'bg-red-950/30 border-red-900/50';
      default:
        return 'bg-slate-800/30 border-slate-700';
    }
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <Package className="w-5 h-5 text-red-400" />
        <h3 className="text-lg font-semibold">혈액은행 연동</h3>
      </div>

      {/* Blood Bank Status */}
      <div className={`rounded-lg border p-4 mb-4 ${getStatusColor(patient.bloodBankStatus)}`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            {getStatusIcon(patient.bloodBankStatus)}
            <span className="font-semibold">{getStatusText(patient.bloodBankStatus)}</span>
          </div>
        </div>

        {/* Blood Product Details */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">RBC 가용</span>
            <span className="font-medium">
              {patient.bloodBankStatus === 'available' 
                ? `${patient.recommendedUnits} Unit` 
                : patient.bloodBankStatus === 'pending' 
                ? '준비중...' 
                : '-'}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">혈액형</span>
            <span className="font-medium">O+ (확인필요)</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">교차시험</span>
            <span className="font-medium text-green-400">완료</span>
          </div>
        </div>
      </div>

      {/* Blood Bank Link */}
      <button className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors mb-4">
        <ExternalLink className="w-4 h-4" />
        <span className="text-sm font-medium">혈액은행 시스템 열기</span>
      </button>

      {/* Transfusion Controls */}
      <div className="border-t border-slate-700 pt-4">
        <div className="text-sm font-medium text-slate-400 mb-3">수혈 제어</div>
        
        {!isTransfusing ? (
          <button
            onClick={handleStartTransfusion}
            disabled={patient.bloodBankStatus !== 'available'}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white py-3 rounded-lg flex items-center justify-center gap-2 transition-colors font-medium"
          >
            <Play className="w-5 h-5" />
            <span>수혈 시작</span>
          </button>
        ) : (
          <div className="space-y-3">
            {/* Transfusion in progress indicator */}
            <div className="bg-green-950/30 border border-green-900/50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-green-400">수혈 진행중</span>
              </div>
              <div className="text-xs text-slate-400">
                시작: {transfusionStartTime}
              </div>
            </div>

            {/* Stop button */}
            <button
              onClick={handleStopTransfusion}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg flex items-center justify-center gap-2 transition-colors font-medium"
            >
              <Square className="w-5 h-5" />
              <span>수혈 중지</span>
            </button>
          </div>
        )}

        {patient.bloodBankStatus !== 'available' && !isTransfusing && (
          <p className="mt-2 text-xs text-slate-500 text-center">
            혈액 준비 완료 후 수혈을 시작할 수 있습니다
          </p>
        )}
      </div>

      {/* Vital Monitoring Note */}
      {isTransfusing && (
        <div className="mt-4 p-3 bg-blue-950/30 border border-blue-900/50 rounded-lg text-xs text-blue-200">
          💡 수혈 중 바이탈 사인이 5분 단위로 자동 기록됩니다
        </div>
      )}
    </div>
  );
}
