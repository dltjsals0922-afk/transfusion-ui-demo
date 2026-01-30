import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { VitalSign } from '../data/mockData';

interface VitalChartProps {
  vitals: VitalSign[];
}

export function VitalChart({ vitals }: VitalChartProps) {
  return (
    <div className="space-y-6">
      {/* BP & HR Chart */}
      <div>
        <h4 className="text-sm font-medium text-slate-400 mb-3">혈압 & 심박수</h4>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={vitals}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis 
              dataKey="time" 
              stroke="#64748b"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#64748b"
              style={{ fontSize: '12px' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1e293b', 
                border: '1px solid #475569',
                borderRadius: '8px',
                color: '#e2e8f0'
              }}
            />
            <Legend 
              wrapperStyle={{ fontSize: '12px' }}
            />
            <Line 
              type="monotone" 
              dataKey="bp_systolic" 
              stroke="#ef4444" 
              name="수축기 BP"
              strokeWidth={2}
              dot={{ fill: '#ef4444', r: 3 }}
            />
            <Line 
              type="monotone" 
              dataKey="bp_diastolic" 
              stroke="#f97316" 
              name="이완기 BP"
              strokeWidth={2}
              dot={{ fill: '#f97316', r: 3 }}
            />
            <Line 
              type="monotone" 
              dataKey="hr" 
              stroke="#3b82f6" 
              name="심박수"
              strokeWidth={2}
              dot={{ fill: '#3b82f6', r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* SpO2 & Temp Chart */}
      <div>
        <h4 className="text-sm font-medium text-slate-400 mb-3">산소포화도 & 체온</h4>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={vitals}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis 
              dataKey="time" 
              stroke="#64748b"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#64748b"
              style={{ fontSize: '12px' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1e293b', 
                border: '1px solid #475569',
                borderRadius: '8px',
                color: '#e2e8f0'
              }}
            />
            <Legend 
              wrapperStyle={{ fontSize: '12px' }}
            />
            <Line 
              type="monotone" 
              dataKey="spo2" 
              stroke="#10b981" 
              name="SpO₂ (%)"
              strokeWidth={2}
              dot={{ fill: '#10b981', r: 3 }}
            />
            <Line 
              type="monotone" 
              dataKey="temp" 
              stroke="#f59e0b" 
              name="체온 (°C)"
              strokeWidth={2}
              dot={{ fill: '#f59e0b', r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
