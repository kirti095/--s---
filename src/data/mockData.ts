import { DepartmentSummary, Doctor, TransactionSummary, MonthlyTrend, DemographicStat, AppointmentRecord, FilterState } from '../types';

export const INITIAL_FILTER_STATE: FilterState = {
  department: 'All',
  doctor: 'All',
  paymentMethod: 'All',
  ageGroup: 'All',
  gender: 'All',
  status: 'All',
  dateRange: 'YTD',
  searchQuery: '',
};

export const TOTAL_APPOINTMENTS_COUNT = 50240;
export const TOTAL_TRANSACTIONS_COUNT = 25480;
export const TOTAL_REVENUE = 12485000;
export const OVERALL_CANCELLATION_RATE = 10.2; // 10.2%
export const OVERALL_NO_SHOW_RATE = 4.1; // 4.1%
export const DECISION_EFFICIENCY_BOOST = 45; // 45% efficiency gain

export const DEPARTMENT_SUMMARIES: DepartmentSummary[] = [
  {
    department: 'Cardiology',
    totalAppointments: 14318,
    completed: 12450,
    cancelled: 1360,
    noShow: 508,
    cancellationRate: 9.5,
    revenue: 4210000,
    avgWaitTimeMinutes: 38,
    doctorsCount: 6,
    bedOccupancyRate: 88.4,
    topDoctor: 'Dr. Elena Rostova',
    color: '#3b82f6', // blue
  },
  {
    department: 'Orthopedics',
    totalAppointments: 9420,
    completed: 8210,
    cancelled: 885,
    noShow: 325,
    cancellationRate: 9.4,
    revenue: 2650000,
    avgWaitTimeMinutes: 26,
    doctorsCount: 4,
    bedOccupancyRate: 74.2,
    topDoctor: 'Dr. Sarah Chen',
    color: '#10b981', // emerald
  },
  {
    department: 'Neurology',
    totalAppointments: 7850,
    completed: 6810,
    cancelled: 810,
    noShow: 230,
    cancellationRate: 10.3,
    revenue: 2180000,
    avgWaitTimeMinutes: 31,
    doctorsCount: 3,
    bedOccupancyRate: 81.0,
    topDoctor: 'Dr. Marcus Vance',
    color: '#8b5cf6', // purple
  },
  {
    department: 'General Medicine',
    totalAppointments: 6890,
    completed: 5880,
    cancelled: 740,
    noShow: 270,
    cancellationRate: 10.7,
    revenue: 1120000,
    avgWaitTimeMinutes: 22,
    doctorsCount: 4,
    bedOccupancyRate: 62.5,
    topDoctor: 'Dr. James Wilson',
    color: '#f59e0b', // amber
  },
  {
    department: 'Oncology',
    totalAppointments: 4320,
    completed: 3890,
    cancelled: 310,
    noShow: 120,
    cancellationRate: 7.2,
    revenue: 1420000,
    avgWaitTimeMinutes: 18,
    doctorsCount: 3,
    bedOccupancyRate: 85.0,
    topDoctor: 'Dr. Priya Nair',
    color: '#ec4899', // pink
  },
  {
    department: 'Pediatrics',
    totalAppointments: 3910,
    completed: 3320,
    cancelled: 430,
    noShow: 160,
    cancellationRate: 11.0,
    revenue: 520000,
    avgWaitTimeMinutes: 29,
    doctorsCount: 2,
    bedOccupancyRate: 58.0,
    topDoctor: 'Dr. Emily Watson',
    color: '#06b6d4', // cyan
  },
  {
    department: 'Dermatology',
    totalAppointments: 3532,
    completed: 2980,
    cancelled: 415,
    noShow: 137,
    cancellationRate: 11.7,
    revenue: 385000,
    avgWaitTimeMinutes: 15,
    doctorsCount: 2,
    bedOccupancyRate: 42.0,
    topDoctor: 'Dr. Lucas Thorne',
    color: '#f97316', // orange
  },
];

export const DOCTORS_LIST: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Elena Rostova',
    department: 'Cardiology',
    specialization: 'Interventional Cardiology & Electrophysiology',
    rating: 4.9,
    appointmentsCount: 3840,
    completedCount: 3480,
    cancelledCount: 260,
    avgWaitMinutes: 34,
    revenueGenerated: 1280000,
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'doc-2',
    name: 'Dr. Rajiv Kapoor',
    department: 'Cardiology',
    specialization: 'Cardiovascular Imaging & Heart Failure',
    rating: 4.8,
    appointmentsCount: 3120,
    completedCount: 2790,
    cancelledCount: 230,
    avgWaitMinutes: 39,
    revenueGenerated: 990000,
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'doc-3',
    name: 'Dr. Sarah Chen',
    department: 'Orthopedics',
    specialization: 'Joint Replacement & Arthroscopy',
    rating: 4.9,
    appointmentsCount: 2950,
    completedCount: 2680,
    cancelledCount: 210,
    avgWaitMinutes: 24,
    revenueGenerated: 920000,
    avatarUrl: 'https://images.unsplash.com/photo-1594824813566-78a93272d3e3?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'doc-4',
    name: 'Dr. Marcus Vance',
    department: 'Neurology',
    specialization: 'Neurovascular Surgery & Epilepsy',
    rating: 4.85,
    appointmentsCount: 2810,
    completedCount: 2510,
    cancelledCount: 220,
    avgWaitMinutes: 28,
    revenueGenerated: 880000,
    avatarUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'doc-5',
    name: 'Dr. Priya Nair',
    department: 'Oncology',
    specialization: 'Medical Oncology & Hematology',
    rating: 4.92,
    appointmentsCount: 2150,
    completedCount: 1980,
    cancelledCount: 120,
    avgWaitMinutes: 16,
    revenueGenerated: 740000,
    avatarUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'doc-6',
    name: 'Dr. James Wilson',
    department: 'General Medicine',
    specialization: 'Internal Medicine & Chronic Care',
    rating: 4.75,
    appointmentsCount: 2420,
    completedCount: 2090,
    cancelledCount: 240,
    avgWaitMinutes: 21,
    revenueGenerated: 420000,
    avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'doc-7',
    name: 'Dr. Emily Watson',
    department: 'Pediatrics',
    specialization: 'Pediatric Cardiology & Neonatology',
    rating: 4.88,
    appointmentsCount: 1980,
    completedCount: 1720,
    cancelledCount: 195,
    avgWaitMinutes: 27,
    revenueGenerated: 290000,
    avatarUrl: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'doc-8',
    name: 'Dr. Lucas Thorne',
    department: 'Dermatology',
    specialization: 'Dermatopathology & Laser Surgery',
    rating: 4.7,
    appointmentsCount: 1820,
    completedCount: 1540,
    cancelledCount: 205,
    avgWaitMinutes: 14,
    revenueGenerated: 210000,
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80',
  }
];

export const PAYMENT_METHODS_SUMMARY: TransactionSummary[] = [
  {
    id: 'pay-1',
    paymentMethod: 'Insurance',
    amount: 5842000,
    status: 'Settled',
    processingTimeDays: 14.2,
    gatewayFeePercentage: 1.2,
    transactionCount: 11920,
    percentageShare: 46.8,
  },
  {
    id: 'pay-2',
    paymentMethod: 'Cash',
    amount: 4769000,
    status: 'Settled',
    processingTimeDays: 0.1,
    gatewayFeePercentage: 0.0,
    transactionCount: 9730,
    percentageShare: 38.2,
  },
  {
    id: 'pay-3',
    paymentMethod: 'Credit Card',
    amount: 1373000,
    status: 'Settled',
    processingTimeDays: 1.5,
    gatewayFeePercentage: 2.1,
    transactionCount: 2800,
    percentageShare: 11.0,
  },
  {
    id: 'pay-4',
    paymentMethod: 'Mobile Wallet / UPI',
    amount: 501000,
    status: 'Settled',
    processingTimeDays: 0.2,
    gatewayFeePercentage: 0.8,
    transactionCount: 1030,
    percentageShare: 4.0,
  },
];

export const MONTHLY_TRENDS: MonthlyTrend[] = [
  { month: 'Jan 2025', appointments: 3950, completed: 3480, cancelled: 320, noShow: 150, revenue: 980000, cancellationRate: 8.1 },
  { month: 'Feb 2025', appointments: 4120, completed: 3620, cancelled: 350, noShow: 150, revenue: 1010000, cancellationRate: 8.5 },
  { month: 'Mar 2025', appointments: 4280, completed: 3750, cancelled: 380, noShow: 150, revenue: 1050000, cancellationRate: 8.9 },
  { month: 'Apr 2025', appointments: 4190, completed: 3680, cancelled: 360, noShow: 150, revenue: 1030000, cancellationRate: 8.6 },
  { month: 'May 2025', appointments: 4350, completed: 3800, cancelled: 410, noShow: 140, revenue: 1080000, cancellationRate: 9.4 },
  { month: 'Jun 2025', appointments: 4420, completed: 3840, cancelled: 440, noShow: 140, revenue: 1100000, cancellationRate: 10.0 },
  { month: 'Jul 2025', appointments: 4580, completed: 3920, cancelled: 500, noShow: 160, revenue: 1140000, cancellationRate: 10.9 },
  { month: 'Aug 2025', appointments: 4620, completed: 3910, cancelled: 540, noShow: 170, revenue: 1150000, cancellationRate: 11.7 },
  { month: 'Sep 2025', appointments: 4380, completed: 3780, cancelled: 450, noShow: 150, revenue: 1090000, cancellationRate: 10.3 },
  { month: 'Oct 2025', appointments: 4210, completed: 3690, cancelled: 390, noShow: 130, revenue: 1040000, cancellationRate: 9.3 },
  { month: 'Nov 2025', appointments: 3890, completed: 3420, cancelled: 330, noShow: 140, revenue: 950000, cancellationRate: 8.5 },
  { month: 'Dec 2025', appointments: 3250, completed: 2820, cancelled: 290, noShow: 140, revenue: 835000, cancellationRate: 8.9 },
];

export const DEMOGRAPHIC_STATS: DemographicStat[] = [
  { ageGroup: '0-17 (Pediatric)', totalPatients: 4890, cancellationRate: 11.2, topDepartment: 'Pediatrics', avgSpend: 185, maleCount: 2540, femaleCount: 2350 },
  { ageGroup: '18-35 (Young Adult)', totalPatients: 11240, cancellationRate: 12.8, topDepartment: 'General Medicine', avgSpend: 210, maleCount: 5120, femaleCount: 6120 },
  { ageGroup: '36-55 (Adult)', totalPatients: 16850, cancellationRate: 9.8, topDepartment: 'Orthopedics', avgSpend: 340, maleCount: 8210, femaleCount: 8640 },
  { ageGroup: '56-75 (Senior)', totalPatients: 13810, cancellationRate: 8.9, topDepartment: 'Cardiology', avgSpend: 490, maleCount: 6950, femaleCount: 6860 },
  { ageGroup: '75+ (Geriatric)', totalPatients: 3450, cancellationRate: 7.4, topDepartment: 'Neurology', avgSpend: 620, maleCount: 1620, femaleCount: 1830 },
];

// Sample records generator for dynamic filtering & table exploration
const PATIENT_NAMES = [
  'Michael Scott', 'Eleanor Shellstrop', 'Arthur Pendelton', 'Sophia Rodriguez', 'David Beckham',
  'Grace Hopper', 'Robert Oppenheimer', 'Clara Barton', 'Jonathan Byers', 'Maria Garcia',
  'Alexander Hamilton', 'Hannah Abbott', 'Liam Neeson', 'Olivia Wilde', 'Noah Centineo',
  'Emma Watson', 'Oliver Twist', 'Charlotte Bronte', 'James Bond', 'Amelia Earhart'
];

const CANCELLATION_REASONS = [
  'Work schedule conflict',
  'Feeling better / Symptoms resolved',
  'Transportation issue',
  'Financial constraints',
  'Long hospital wait time',
  'Insurance pre-authorization delay',
  'Weather conditions',
  'Personal emergency'
];

export function generateSampleAppointments(count = 120): AppointmentRecord[] {
  const records: AppointmentRecord[] = [];
  const statusOptions: ('Completed' | 'Cancelled' | 'No-Show' | 'Rescheduled')[] = [
    'Completed', 'Completed', 'Completed', 'Completed', 'Completed', 'Completed', 'Completed', 'Completed',
    'Cancelled', 'No-Show', 'Rescheduled'
  ];
  const paymentOptions: ('Insurance' | 'Cash' | 'Credit Card' | 'Mobile Wallet / UPI')[] = [
    'Insurance', 'Insurance', 'Insurance', 'Insurance', 'Cash', 'Cash', 'Cash', 'Credit Card', 'Mobile Wallet / UPI'
  ];
  const departments = DEPARTMENT_SUMMARIES.map(d => d.department);

  for (let i = 1; i <= count; i++) {
    const deptName = departments[i % departments.length];
    const deptDocs = DOCTORS_LIST.filter(d => d.department === deptName);
    const doc = deptDocs.length > 0 ? deptDocs[i % deptDocs.length] : DOCTORS_LIST[0];
    const status = statusOptions[i % statusOptions.length];
    const payment = paymentOptions[i % paymentOptions.length];
    const age = 12 + ((i * 17) % 72);
    let ageGroupStr: '0-17 (Pediatric)' | '18-35 (Young Adult)' | '36-55 (Adult)' | '56-75 (Senior)' | '75+ (Geriatric)';
    if (age <= 17) ageGroupStr = '0-17 (Pediatric)';
    else if (age <= 35) ageGroupStr = '18-35 (Young Adult)';
    else if (age <= 55) ageGroupStr = '36-55 (Adult)';
    else if (age <= 75) ageGroupStr = '56-75 (Senior)';
    else ageGroupStr = '75+ (Geriatric)';

    const monthNum = (i % 12) + 1;
    const dayNum = (i % 28) + 1;
    const monthStr = monthNum < 10 ? `0${monthNum}` : `${monthNum}`;
    const dayStr = dayNum < 10 ? `0${dayNum}` : `${dayNum}`;
    const date = `2025-${monthStr}-${dayStr}`;

    const cost = deptName === 'Cardiology' ? 450 : deptName === 'Oncology' ? 650 : deptName === 'Orthopedics' ? 380 : 200;
    const isIns = payment === 'Insurance';
    const insCoverage = isIns ? Math.round(cost * 0.8) : 0;
    const outOfPocket = cost - insCoverage;

    records.push({
      id: `APT-${10000 + i}`,
      patientName: `${PATIENT_NAMES[i % PATIENT_NAMES.length]} ${i}`,
      patientAge: age,
      gender: i % 2 === 0 ? 'Female' : 'Male',
      department: deptName,
      doctorName: doc.name,
      date,
      timeSlot: `${8 + (i % 8)}:00 ${i % 2 === 0 ? 'AM' : 'PM'}`,
      status,
      paymentMethod: payment,
      cost,
      insuranceCoverage: insCoverage,
      outOfPocket,
      leadTimeDays: (i % 14) + 1,
      cancellationReason: status === 'Cancelled' ? CANCELLATION_REASONS[i % CANCELLATION_REASONS.length] : undefined,
    });
  }

  return records;
}
