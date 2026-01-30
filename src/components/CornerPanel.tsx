import { X, ExternalLink, TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import type { Patient } from '../data/mockData';

interface CornerPanelProps {
  patient: Patient;
  onClose: () => void;
}

export function CornerPanel({ patient, onClose }: CornerPanelProps) {
  // Determine border color based on risk
  const getBorderColor = () => {
    if (patient.hgb < 7.5 || patient.recommendedUnits >= 2) return 'border-red-500';
    if (patient.hgb < 9 || patient.recommendedUnits > 0) return 'border-yellow-500';
    return 'border-green-500';
  };

  // Prepare graph data with transfusion timeline
  const graphData = patient.vitals.map((vital, index) => {
    // Calculate time relative to transfusion point (middle of timeline)
    const totalPoints = patient.vitals.length;
    const transfusionIndex = Math.floor(totalPoints / 2);
    const timeOffset = (index - transfusionIndex) * 5; // 5 min intervals
    
    return {
      time: timeOffset,
      timeLabel: vital.time,
      bp: vital.bp_systolic,
      hr: vital.hr,
      spo2: vital.spo2,
      temp: vital.temp
    };
  });

  const CustomTooltip = ({ active, payload }: any) => {
    // 1) 기본 가드
    if (!active || !payload || payload.length === 0) return null;

    // 2) payload[0].payload도 없을 수 있으니 안전하게
    const timeLabel = payload?.[0]?.payload?.timeLabel ?? "";

    // 3) 데이터키별로 값 찾기 (payload 순서가 항상 고정이 아님)
    const bp = payload.find((p: any) => p?.dataKey === "bp")?.value;
    const hr = payload.find((p: any) => p?.dataKey === "hr")?.value;
    const spo2 = payload.find((p: any) => p?.dataKey === "spo2")?.value;
    const temp = payload.find((p: any) => p?.dataKey === "temp")?.value;

    // 4) 하나도 없으면 툴팁 표시 안 함
    if (bp == null && hr == null && spo2 == null && temp == null) return null;

    const Row = ({ label, value, unit, colorClass }: any) => {
      if (value == null) return null;
      return (
        <div className="flex justify-between gap-4">
          <span className={colorClass}>{label}:</span>
          <span className="font-medium text-slate-200">
            {value} {unit}
          </span>
        </div>
      );
    };

    return (
      <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-xs shadow-xl">
        <div className="font-semibold mb-2 text-slate-200">{timeLabel}</div>
        <div className="space-y-1">
          <Row label="Blood Pressure" value={bp} unit="mmHg" colorClass="text-purple-400" />
          <Row label="Heart Rate" value={hr} unit="bpm" colorClass="text-orange-400" />
          <Row label="SpO₂" value={spo2} unit="%" colorClass="text-blue-400" />
          <Row label="Temperature" value={temp} unit="°C" colorClass="text-green-400" />
        </div>
      </div>
    );
  };

  const latestVital = patient.vitals[patient.vitals.length - 1];

  return (
    <div className={`fixed bottom-6 right-6 w-96 bg-slate-900 border-4 ${getBorderColor()} rounded-xl shadow-2xl z-50 overflow-hidden`}>
      {/* Red Header - Patient Identity */}
      <div className="bg-red-600 px-4 py-3 flex items-center justify-between">
        <div>
          <div className="font-bold text-white text-lg">{patient.name}</div>
          <div className="text-red-100 text-sm">{patient.id}</div>
        </div>
        <button
          onClick={onClose}
          className="text-white hover:text-red-200 transition-colors"
          title="패널 숨기기"
        >
          <Minus className="w-5 h-5" />
        </button>
      </div>

      {/* Graph - Main Focus */}
      <div className="bg-slate-950 px-4 py-4">
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={graphData}>
            <XAxis 
              dataKey="time" 
              stroke="#64748b"
              style={{ fontSize: '10px' }}
              tickFormatter={(value) => `${value > 0 ? '+' : ''}${value}m`}
            />
            <YAxis 
              stroke="#64748b"
              style={{ fontSize: '10px' }}
              domain={[0, 150]}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* Transfusion reference line */}
            <ReferenceLine 
              x={0} 
              stroke="#ef4444" 
              strokeDasharray="3 3"
              label={{ 
                value: 'Transfusion', 
                position: 'top',
                fill: '#ef4444',
                fontSize: 11,
                fontWeight: 'bold'
              }}
            />
            
            {/* Vital sign lines */}
            <Line 
              type="monotone" 
              dataKey="bp" 
              stroke="#a855f7" 
              strokeWidth={2}
              dot={{ fill: '#a855f7', r: 3 }}
              name="BP"
            />
            <Line 
              type="monotone" 
              dataKey="hr" 
              stroke="#f97316" 
              strokeWidth={2}
              dot={{ fill: '#f97316', r: 3 }}
              name="HR"
            />
            <Line 
              type="monotone" 
              dataKey="spo2" 
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={{ fill: '#3b82f6', r: 3 }}
              name="SpO₂"
            />
            <Line 
              type="monotone" 
              dataKey="temp" 
              stroke="#10b981" 
              strokeWidth={2}
              dot={{ fill: '#10b981', r: 3 }}
              name="TEMP"
              yAxisId={0}
              hide={true}
            />
          </LineChart>
        </ResponsiveContainer>
        
        {/* Legend */}
        <div className="flex justify-center gap-4 mt-2 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            <span className="text-slate-400">BP</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <span className="text-slate-400">HR</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-slate-400">SpO₂</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-slate-400">TEMP</span>
          </div>
        </div>
      </div>

      {/* Summary Cards - 3 columns */}
      <div className="grid grid-cols-3 gap-2 px-4 py-3 bg-slate-900/50">
        <div className="bg-slate-800/50 border-2 border-yellow-500/50 rounded-lg p-2">
          <div className="text-xs text-slate-400 mb-1">Hgb</div>
          <div className="text-lg font-bold text-yellow-400 flex items-center gap-1">
            {patient.hgb}
            <TrendingDown className="w-3 h-3" />
          </div>
          <div className="text-xs text-slate-500">g/dL</div>
        </div>
        <div className="bg-red-950/50 border-2 border-red-500/50 rounded-lg p-2">
          <div className="text-xs text-slate-400 mb-1">HR</div>
          <div className="text-lg font-bold text-red-400 flex items-center gap-1">
            {latestVital.hr}
            <TrendingUp className="w-3 h-3" />
          </div>
          <div className="text-xs text-slate-500">bpm</div>
        </div>
        <div className="bg-slate-800/50 border-2 border-purple-500/50 rounded-lg p-2">
          <div className="text-xs text-slate-400 mb-1">BP</div>
          <div className="text-lg font-bold text-purple-400">
            {latestVital.bp_systolic}
          </div>
          <div className="text-xs text-slate-500">mmHg</div>
        </div>
      </div>

      {/* Input/Output Table */}
      <div className="px-4 py-3 bg-slate-950/50">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-slate-400">
              <th className="text-left pb-2">항목</th>
              <th className="text-right pb-2">값 (mL)</th>
            </tr>
          </thead>
          <tbody className="text-slate-200">
            <tr className="border-t border-slate-800">
              <td className="py-1.5 text-slate-400">INPUT</td>
              <td></td>
            </tr>
            <tr>
              <td className="py-1 pl-3 text-slate-300">교정액</td>
              <td className="text-right">
                <input 
                  type="number" 
                  defaultValue={Math.floor(patient.input * 0.6)}
                  className="w-16 bg-slate-800 border border-slate-700 rounded px-2 py-0.5 text-right text-xs"
                />
              </td>
            </tr>
            <tr>
              <td className="py-1 pl-3 text-slate-300">수술중 수액</td>
              <td className="text-right">
                <input 
                  type="number" 
                  defaultValue={Math.floor(patient.input * 0.4)}
                  className="w-16 bg-slate-800 border border-slate-700 rounded px-2 py-0.5 text-right text-xs"
                />
              </td>
            </tr>
            <tr className="border-t border-slate-800">
              <td className="py-1.5 text-slate-400">OUTPUT</td>
              <td></td>
            </tr>
            <tr>
              <td className="py-1 pl-3 text-slate-300">수술 출혈</td>
              <td className="text-right">
                <input 
                  type="number" 
                  defaultValue={Math.floor(patient.output * 0.7)}
                  className="w-16 bg-slate-800 border border-slate-700 rounded px-2 py-0.5 text-right text-xs"
                />
              </td>
            </tr>
            <tr>
              <td className="py-1 pl-3 text-slate-300">Urine output</td>
              <td className="text-right">
                <input 
                  type="number" 
                  defaultValue={Math.floor(patient.output * 0.3)}
                  className="w-16 bg-slate-800 border border-slate-700 rounded px-2 py-0.5 text-right text-xs"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Warning Bar */}
      {patient.recommendedUnits > 0 && (
        <div className="px-4 py-2 bg-yellow-900/30 border-t border-yellow-800/50">
          <div className="flex items-center gap-2 text-yellow-400 text-sm">
            <span className="text-lg">⚠️</span>
            <span className="font-medium">수혈 주의 - {patient.recommendedUnits} Unit 권고</span>
          </div>
        </div>
      )}

      {/* Action Button */}
      <div className="px-4 py-3 bg-slate-900">
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
          <ExternalLink className="w-4 h-4" />
          상세 정보 보기
        </button>
      </div>
    </div>
  );
}