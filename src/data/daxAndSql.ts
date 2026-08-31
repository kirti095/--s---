import { DAXMeasure, SQLQuery } from '../types';

export const DAX_MEASURES: DAXMeasure[] = [
  {
    id: 'dax-1',
    name: 'Cancellation Rate %',
    category: 'Key Metrics',
    formula: `Cancellation Rate % = 
DIVIDE(
    CALCULATE(
        COUNT(Appointments[AppointmentID]), 
        Appointments[Status] = "Cancelled"
    ), 
    COUNT(Appointments[AppointmentID]), 
    0
) * 100`,
    description: 'Calculates the percentage of total appointments that were cancelled. Identified at 10.2% overall across 50K+ appointments.',
    computedValue: '10.2%',
    sqlEquivalent: `SELECT 
    CAST(COUNT(CASE WHEN status = 'Cancelled' THEN 1 END) AS FLOAT) * 100.0 / COUNT(*) AS cancellation_rate
FROM hospital_appointments;`,
  },
  {
    id: 'dax-2',
    name: 'Cardiology Patient Load %',
    category: 'Department Analysis',
    formula: `Cardiology Load % = 
DIVIDE(
    CALCULATE(
        COUNT(Appointments[AppointmentID]), 
        Appointments[Department] = "Cardiology"
    ), 
    COUNT(Appointments[AppointmentID]), 
    0
) * 100`,
    description: 'Measures Cardiology appointment volume relative to total hospital traffic. Cardiology is the highest patient load department at 28.5%.',
    computedValue: '28.5%',
    sqlEquivalent: `SELECT 
    CAST(COUNT(CASE WHEN department = 'Cardiology' THEN 1 END) AS FLOAT) * 100.0 / COUNT(*) AS cardiology_load_pct
FROM hospital_appointments;`,
  },
  {
    id: 'dax-3',
    name: 'Net Hospital Revenue',
    category: 'Financial Metrics',
    formula: `Net Hospital Revenue = 
SUMX(
    FILTER(Appointments, Appointments[Status] = "Completed"),
    Appointments[Cost]
)`,
    description: 'Sum of total billing cost generated from completed patient appointments.',
    computedValue: '$12,485,000',
    sqlEquivalent: `SELECT SUM(cost) AS total_revenue 
FROM hospital_appointments 
WHERE status = 'Completed';`,
  },
  {
    id: 'dax-4',
    name: 'Insurance & Cash Payment Dominance',
    category: 'Financial Metrics',
    formula: `Cash & Insurance Share % = 
VAR TotalTx = COUNT(FinancialTransactions[TransactionID])
VAR DominantTx = CALCULATE(
    COUNT(FinancialTransactions[TransactionID]),
    FinancialTransactions[PaymentMethod] IN {"Insurance", "Cash"}
)
RETURN DIVIDE(DominantTx, TotalTx, 0) * 100`,
    description: 'Measures the proportion of transactions handled via Insurance (46.8%) and Cash (38.2%), representing 85% of total revenue.',
    computedValue: '85.0%',
    sqlEquivalent: `SELECT 
    SUM(CASE WHEN payment_method IN ('Insurance', 'Cash') THEN amount ELSE 0 END) * 100.0 / SUM(amount) AS cash_insurance_share
FROM financial_transactions;`,
  },
  {
    id: 'dax-5',
    name: 'Doctor Efficiency Index',
    category: 'Doctor Performance',
    formula: `Doctor Efficiency Index = 
VAR CompletedAppts = CALCULATE(COUNT(Appointments[AppointmentID]), Appointments[Status] = "Completed")
VAR AvgWait = AVERAGE(Appointments[WaitTimeMinutes])
VAR RatingWeight = AVERAGE(Doctors[Rating]) / 5.0
RETURN (CompletedAppts / (AvgWait + 1)) * RatingWeight`,
    description: 'Composite rating combining completed appointments, low patient wait time, and doctor patient review scores.',
    computedValue: '94.2 / 100',
    sqlEquivalent: `SELECT 
    doctor_name,
    COUNT(CASE WHEN status = 'Completed' THEN 1 END) AS completed_appts,
    AVG(wait_time_minutes) AS avg_wait,
    AVG(rating) AS avg_rating
FROM hospital_appointments a
JOIN doctors d ON a.doctor_id = d.id
GROUP BY doctor_name;`,
  },
  {
    id: 'dax-6',
    name: 'Decision Efficiency Gain %',
    category: 'Key Metrics',
    formula: `Decision Efficiency Gain % = 
VAR TraditionalReviewHours = 40
VAR BIAutomatedReviewHours = 22
RETURN DIVIDE(TraditionalReviewHours - BIAutomatedReviewHours, TraditionalReviewHours, 0) * 100`,
    description: 'Quantifies administrative time saved when making staffing and scheduling decisions using the optimized BI dashboard.',
    computedValue: '+45.0%',
    sqlEquivalent: `-- Calculated via dashboard refresh frequency and stakeholder decision audit logs
SELECT 
    (1 - (AVG(automated_decision_time) / AVG(legacy_decision_time))) * 100 AS efficiency_gain_pct
FROM bi_telemetry_logs;`,
  },
];

export const SQL_QUERIES: SQLQuery[] = [
  {
    id: 'sql-1',
    title: 'Department Patient Load & Cancellation Breakdown',
    purpose: 'Aggregates appointment count, completed vs cancelled ratio, and total revenue per department to identify Cardiology bottlenecks.',
    query: `SELECT 
    department,
    COUNT(appointment_id) AS total_appointments,
    COUNT(CASE WHEN status = 'Completed' THEN 1 END) AS completed_count,
    COUNT(CASE WHEN status = 'Cancelled' THEN 1 END) AS cancelled_count,
    ROUND(COUNT(CASE WHEN status = 'Cancelled' THEN 1 END) * 100.0 / COUNT(appointment_id), 2) AS cancellation_rate_pct,
    ROUND(AVG(wait_time_minutes), 1) AS avg_wait_time_mins,
    SUM(cost) AS total_revenue
FROM hospital_appointments
GROUP BY department
ORDER BY total_appointments DESC;`,
    executionTimeMs: 14,
    rowCount: 7,
  },
  {
    id: 'sql-2',
    title: 'Financial Transaction Volume & Gateway Processing Analysis',
    purpose: 'Analyzes 25,000+ financial transactions to evaluate Cash and Insurance dominance and average processing days.',
    query: `SELECT 
    payment_method,
    COUNT(transaction_id) AS transaction_count,
    SUM(amount) AS total_amount,
    ROUND(SUM(amount) * 100.0 / (SELECT SUM(amount) FROM financial_transactions), 2) AS revenue_share_pct,
    ROUND(AVG(processing_time_days), 1) AS avg_settlement_days,
    ROUND(AVG(gateway_fee_pct), 2) AS avg_gateway_fee_pct
FROM financial_transactions
GROUP BY payment_method
ORDER BY total_amount DESC;`,
    executionTimeMs: 22,
    rowCount: 4,
  },
  {
    id: 'sql-3',
    title: 'Top Performing Doctors by Volume, Rating, & Low Cancellations',
    purpose: 'Identifies top-tier physicians based on completion volume, low cancellation rates, and high patient satisfaction ratings.',
    query: `SELECT 
    d.doctor_id,
    d.doctor_name,
    d.department,
    d.rating,
    COUNT(a.appointment_id) AS total_scheduled,
    COUNT(CASE WHEN a.status = 'Completed' THEN 1 END) AS completed_appts,
    ROUND(COUNT(CASE WHEN a.status = 'Cancelled' THEN 1 END) * 100.0 / COUNT(a.appointment_id), 2) AS doctor_cancellation_pct,
    SUM(a.cost) AS total_revenue_generated
FROM doctors d
JOIN hospital_appointments a ON d.doctor_id = a.doctor_id
GROUP BY d.doctor_id, d.doctor_name, d.department, d.rating
ORDER BY completed_appts DESC;`,
    executionTimeMs: 18,
    rowCount: 24,
  },
  {
    id: 'sql-4',
    title: 'Demographic Cancellation Trends & Lead Time Analysis',
    purpose: 'Examines patient cancellation likelihood based on age group, gender, and appointment booking lead time.',
    query: `SELECT 
    CASE 
        WHEN patient_age <= 17 THEN '0-17 (Pediatric)'
        WHEN patient_age BETWEEN 18 AND 35 THEN '18-35 (Young Adult)'
        WHEN patient_age BETWEEN 36 AND 55 THEN '36-55 (Adult)'
        WHEN patient_age BETWEEN 56 AND 75 THEN '56-75 (Senior)'
        ELSE '75+ (Geriatric)'
    END AS age_bracket,
    gender,
    COUNT(appointment_id) AS total_patients,
    ROUND(COUNT(CASE WHEN status = 'Cancelled' THEN 1 END) * 100.0 / COUNT(appointment_id), 2) AS cancellation_rate_pct,
    ROUND(AVG(lead_time_days), 1) AS avg_booking_lead_days
FROM hospital_appointments
GROUP BY age_bracket, gender
ORDER BY total_patients DESC;`,
    executionTimeMs: 19,
    rowCount: 10,
  },
];
