export type ViewTab = 'overview' | 'departments' | 'doctors' | 'financials' | 'demographics' | 'scenario' | 'dax_sql' | 'appointments';

export type AppointmentStatus = 'Completed' | 'Cancelled' | 'No-Show' | 'Rescheduled';
export type PaymentMethod = 'Insurance' | 'Cash' | 'Credit Card' | 'Mobile Wallet / UPI';
export type AgeGroup = '0-17 (Pediatric)' | '18-35 (Young Adult)' | '36-55 (Adult)' | '56-75 (Senior)' | '75+ (Geriatric)';
export type Gender = 'Male' | 'Female' | 'Other';

export interface Doctor {
  id: string;
  name: string;
  department: string;
  specialization: string;
  rating: number; // e.g. 4.8
  appointmentsCount: number;
  completedCount: number;
  cancelledCount: number;
  avgWaitMinutes: number;
  revenueGenerated: number;
  avatarUrl: string;
}

export interface DepartmentSummary {
  department: string;
  totalAppointments: number;
  completed: number;
  cancelled: number;
  noShow: number;
  cancellationRate: number; // percentage e.g. 10.2
  revenue: number;
  avgWaitTimeMinutes: number;
  doctorsCount: number;
  bedOccupancyRate: number; // percentage
  topDoctor: string;
  color: string;
}

export interface TransactionSummary {
  id: string;
  paymentMethod: PaymentMethod;
  amount: number;
  status: 'Settled' | 'Pending' | 'Rejected' | 'In Dispute';
  processingTimeDays: number;
  gatewayFeePercentage: number;
  transactionCount: number;
  percentageShare: number;
}

export interface MonthlyTrend {
  month: string; // e.g. 'Jan 2025'
  appointments: number;
  completed: number;
  cancelled: number;
  noShow: number;
  revenue: number;
  cancellationRate: number;
}

export interface DemographicStat {
  ageGroup: AgeGroup;
  totalPatients: number;
  cancellationRate: number;
  topDepartment: string;
  avgSpend: number;
  maleCount: number;
  femaleCount: number;
}

export interface AppointmentRecord {
  id: string;
  patientName: string;
  patientAge: number;
  gender: Gender;
  department: string;
  doctorName: string;
  date: string;
  timeSlot: string;
  status: AppointmentStatus;
  paymentMethod: PaymentMethod;
  cost: number;
  insuranceCoverage: number;
  outOfPocket: number;
  leadTimeDays: number;
  cancellationReason?: string;
}

export interface FilterState {
  department: string; // 'All' or specific
  doctor: string; // 'All' or specific
  paymentMethod: string; // 'All' or specific
  ageGroup: string; // 'All' or specific
  gender: string; // 'All' or specific
  status: string; // 'All' or specific
  dateRange: 'YTD' | 'Last 30 Days' | 'Last 90 Days' | 'Q1 2025' | 'Q2 2025' | 'Q3 2025' | 'Q4 2025' | 'All Time';
  searchQuery: string;
}

export interface DAXMeasure {
  id: string;
  name: string;
  category: 'Key Metrics' | 'Department Analysis' | 'Financial Metrics' | 'Doctor Performance' | 'Time Intelligence';
  formula: string;
  description: string;
  computedValue: string;
  sqlEquivalent: string;
}

export interface SQLQuery {
  id: string;
  title: string;
  purpose: string;
  query: string;
  executionTimeMs: number;
  rowCount: number;
}

export interface ScenarioParams {
  smsReminderActive: boolean; // lowers cancellations by ~40%
  addCardiologyDoctors: number; // e.g. +1 or +2 doctors
  digitizeCashPayments: boolean; // shifts 20% cash to digital gateway
  optimizeSlotLeadTime: boolean; // reduces lead time overbooking
}

export interface ScenarioResult {
  cancellationRateBefore: number;
  cancellationRateAfter: number;
  preventedCancellations: number;
  recoveredRevenue: number;
  cardiologyAvgWaitBefore: number;
  cardiologyAvgWaitAfter: number;
  decisionEfficiencyGain: number; // e.g. 45%
  processingDelayReductionDays: number;
}
