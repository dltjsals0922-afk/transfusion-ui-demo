export interface VitalSign {
  time: string;
  bp_systolic: number;
  bp_diastolic: number;
  hr: number;
  spo2: number;
  temp: number;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'M' | 'F';
  room: string;
  isICU: boolean;
  admissionDays: number;
  diagnosis: string;
  asa: string;
  comorbidities: string[];
  medications: string[];
  riskLevel: 'high' | 'medium' | 'stable';
  
  // Lab values
  hgb: number;
  hematocrit: number;
  plt: number;
  ptt: number;
  pt_inr: number;
  fibrinogen: number;
  albumin: number;
  bun: number;
  creatinine: number;
  
  // Vital signs
  vitals: VitalSign[];
  
  // Surgery info
  aneTime?: string;
  opTime?: string;
  opDuration?: number;
  
  // Input/Output
  input: number;
  output: number;
  
  // Transfusion
  recommendedUnits: number;
  bloodBankStatus: 'available' | 'pending' | 'unavailable';
  aiRecommendation: string;
  evidencePapers: Array<{
    title: string;
    journal: string;
    year: number;
    summary: string;
  }>;
}

export const mockPatients: Patient[] = [
  {
    id: 'P001',
    name: '김철수',
    age: 67,
    gender: 'M',
    room: 'ICU-A201',
    isICU: true,
    admissionDays: 3,
    diagnosis: '위암 수술 후 출혈',
    asa: 'III',
    comorbidities: ['고혈압', '당뇨', 'COPD'],
    medications: ['Aspirin', 'Metformin', 'Lisinopril'],
    riskLevel: 'high',
    hgb: 7.2,
    hematocrit: 22.1,
    plt: 145,
    ptt: 38,
    pt_inr: 1.8,
    fibrinogen: 180,
    albumin: 2.9,
    bun: 28,
    creatinine: 1.3,
    vitals: generateVitals(20, 'declining'),
    aneTime: '09:00',
    opTime: '09:30',
    opDuration: 240,
    input: 2500,
    output: 1800,
    recommendedUnits: 2,
    bloodBankStatus: 'available',
    aiRecommendation: 'Immediate transfusion recommended',
    evidencePapers: [
      {
        title: 'Restrictive Transfusion Strategy in Gastrointestinal Surgery',
        journal: 'NEJM',
        year: 2023,
        summary: 'Hgb < 7.5 g/dL 시 수혈 권고, 출혈 지속 시 조기 개입 필요'
      }
    ]
  },
  {
    id: 'P002',
    name: '박영희',
    age: 54,
    gender: 'F',
    room: 'Ward-B305',
    isICU: false,
    admissionDays: 7,
    diagnosis: '자궁근종 수술',
    asa: 'II',
    comorbidities: ['빈혈'],
    medications: ['Iron supplement'],
    riskLevel: 'medium',
    hgb: 8.9,
    hematocrit: 27.3,
    plt: 210,
    ptt: 32,
    pt_inr: 1.1,
    fibrinogen: 320,
    albumin: 3.8,
    bun: 15,
    creatinine: 0.9,
    vitals: generateVitals(20, 'stable'),
    aneTime: '13:00',
    opTime: '13:20',
    opDuration: 180,
    input: 1800,
    output: 1200,
    recommendedUnits: 1,
    bloodBankStatus: 'available',
    aiRecommendation: 'Consider transfusion - borderline',
    evidencePapers: [
      {
        title: 'Perioperative Anemia Management in Women',
        journal: 'Anesthesiology',
        year: 2022,
        summary: '여성 환자의 경우 Hgb 8-9 g/dL 구간에서 증상 기반 판단 권고'
      }
    ]
  },
  {
    id: 'P003',
    name: '이민수',
    age: 72,
    gender: 'M',
    room: 'ICU-A203',
    isICU: true,
    admissionDays: 1,
    diagnosis: '대장암 수술',
    asa: 'IV',
    comorbidities: ['심부전', '만성신부전', 'COVID-19 회복'],
    medications: ['Warfarin', 'Lasix', 'Digoxin'],
    riskLevel: 'high',
    hgb: 6.8,
    hematocrit: 20.5,
    plt: 98,
    ptt: 45,
    pt_inr: 2.3,
    fibrinogen: 150,
    albumin: 2.5,
    bun: 42,
    creatinine: 2.1,
    vitals: generateVitals(20, 'critical'),
    aneTime: '08:00',
    opTime: '08:45',
    opDuration: 360,
    input: 3200,
    output: 2400,
    recommendedUnits: 3,
    bloodBankStatus: 'pending',
    aiRecommendation: 'Urgent transfusion required',
    evidencePapers: [
      {
        title: 'Transfusion in COVID-19 Recovered Patients',
        journal: 'Critical Care Medicine',
        year: 2023,
        summary: 'COVID-19 회복 환자의 경우 혈전 위험 증가, 신중한 수혈 전략 필요'
      },
      {
        title: 'Coagulopathy Management in Complex Surgery',
        journal: 'Blood',
        year: 2022,
        summary: 'INR > 2.0 시 FFP 고려, PLT < 100 시 혈소판 수혈 병행'
      }
    ]
  },
  {
    id: 'P004',
    name: '최지은',
    age: 45,
    gender: 'F',
    room: 'Ward-C102',
    isICU: false,
    admissionDays: 5,
    diagnosis: '담낭절제술',
    asa: 'I',
    comorbidities: [],
    medications: [],
    riskLevel: 'stable',
    hgb: 12.5,
    hematocrit: 37.8,
    plt: 280,
    ptt: 28,
    pt_inr: 1.0,
    fibrinogen: 380,
    albumin: 4.2,
    bun: 12,
    creatinine: 0.8,
    vitals: generateVitals(20, 'stable'),
    aneTime: '10:00',
    opTime: '10:15',
    opDuration: 90,
    input: 1200,
    output: 800,
    recommendedUnits: 0,
    bloodBankStatus: 'unavailable',
    aiRecommendation: 'No transfusion needed - stable',
    evidencePapers: []
  },
  {
    id: 'P005',
    name: '정태훈',
    age: 58,
    gender: 'M',
    room: 'ICU-B101',
    isICU: true,
    admissionDays: 8,
    diagnosis: '간절제술 후 합병증',
    asa: 'III',
    comorbidities: ['간경화', '문맥고혈압'],
    medications: ['Propranolol', 'Lactulose'],
    riskLevel: 'high',
    hgb: 7.5,
    hematocrit: 23.2,
    plt: 65,
    ptt: 52,
    pt_inr: 2.0,
    fibrinogen: 120,
    albumin: 2.3,
    bun: 35,
    creatinine: 1.5,
    vitals: generateVitals(20, 'declining'),
    aneTime: '07:30',
    opTime: '08:00',
    opDuration: 420,
    input: 4200,
    output: 3100,
    recommendedUnits: 2,
    bloodBankStatus: 'available',
    aiRecommendation: 'Transfusion recommended with coagulopathy correction',
    evidencePapers: [
      {
        title: 'Transfusion in Liver Disease Patients',
        journal: 'Hepatology',
        year: 2023,
        summary: '간경화 환자는 응고장애 동반, FFP 및 혈소판 병행 수혈 고려'
      }
    ]
  }
];

function generateVitals(count: number, pattern: 'stable' | 'declining' | 'critical'): VitalSign[] {
  const vitals: VitalSign[] = [];
  const now = new Date();
  
  for (let i = count - 1; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 5 * 60 * 1000);
    
    let bpSys = 120;
    let bpDia = 80;
    let hr = 75;
    let spo2 = 98;
    let temp = 36.5;
    
    if (pattern === 'declining') {
      bpSys = 120 - (count - i - 1) * 3 + Math.random() * 5;
      bpDia = 80 - (count - i - 1) * 2 + Math.random() * 3;
      hr = 75 + (count - i - 1) * 2 + Math.random() * 5;
      spo2 = 98 - (count - i - 1) * 0.3;
      temp = 36.5 + (count - i - 1) * 0.1;
    } else if (pattern === 'critical') {
      bpSys = 95 + Math.random() * 15;
      bpDia = 60 + Math.random() * 10;
      hr = 105 + Math.random() * 15;
      spo2 = 92 + Math.random() * 4;
      temp = 37.5 + Math.random() * 0.8;
    } else {
      bpSys = 120 + Math.random() * 10 - 5;
      bpDia = 80 + Math.random() * 8 - 4;
      hr = 75 + Math.random() * 10 - 5;
      spo2 = 98 + Math.random() * 2 - 1;
      temp = 36.5 + Math.random() * 0.4 - 0.2;
    }
    
    vitals.push({
      time: time.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
      bp_systolic: Math.round(bpSys),
      bp_diastolic: Math.round(bpDia),
      hr: Math.round(hr),
      spo2: Math.round(spo2 * 10) / 10,
      temp: Math.round(temp * 10) / 10
    });
  }
  
  return vitals;
}
