# 🏥 Medilytics Pro | Hospital Operations & Financial Intelligence System

An end-to-end **Hospital Operations & Financial Intelligence System** built to transform healthcare data into actionable operational, financial, and patient-management insights.

The project analyzes **50,000+ patient records, 25,000+ billing transactions, and 14 clinical departments** to identify appointment drop-offs, physician utilization gaps, patient wait times, revenue leakage, billing performance, and departmental efficiency.

It combines **SQL Server, Power BI, DAX, advanced data modeling, and What-If scenario analysis** into an interactive healthcare analytics platform.

---

## 🚀 Live Demo

👉 **[View Live Hospital Analytics Dashboard](https://weatherproject-amber.vercel.app/)**

Explore the interactive dashboards, drill-down analysis, KPIs, and scenario simulations.

---

## 📌 Project Overview

Healthcare organizations generate large volumes of operational and financial data across appointments, patients, physicians, departments, billing, and claims.

However, raw reports often show **what happened without explaining why it happened**.

Medilytics Pro was designed to go beyond basic reporting by answering critical business questions such as:

* Why are certain patient demographics experiencing higher appointment drop-offs?
* Which departments are operating at capacity?
* Where are physician utilization gaps occurring?
* How do scheduling lead times affect operational efficiency?
* Where is potential revenue leakage occurring?
* What operational changes could improve patient flow and financial performance?

---

# 📊 Project Scale

| Dataset              |      Volume |
| -------------------- | ----------: |
| Patient Records      | **50,000+** |
| Billing Transactions | **25,000+** |
| Clinical Departments |      **14** |
| Tracked Claims       |  **$5.84M** |

---

# 🏗️ Data Architecture

The project uses a structured **Star Schema** and relational data model to support efficient analytical queries and Power BI reporting.

```text
                    Dim Patient
                         │
                         │
Dim Doctor ─────── Fact Appointments ─────── Dim Date
                         │
                         │
                   Dim Department
                         │
                         ▼
                   Fact Billing
                         │
                         ▼
                   Fact Claims
```

### Core Data Entities

* Patients
* Doctors
* Departments
* Appointments
* Billing
* Claims
* Date/Time Dimensions

The model separates transactional fact tables from descriptive dimensions to support scalable analytical reporting.

---

# 🗃️ SQL Server Analytics

The analytical backend was developed using **SQL Server 2022**.

### SQL Techniques Used

* CTEs
* Window Functions
* `DENSE_RANK()`
* `SUM() OVER(PARTITION BY)`
* Aggregations
* Joins
* Subqueries
* Conditional logic
* Indexed queries
* Dimensional modeling

These techniques were used to perform complex healthcare analytics while maintaining efficient query performance.

---

# 📅 Appointment Analytics

The dashboard analyzes appointment activity to identify operational bottlenecks.

### Key Metrics

* Appointment volume
* Appointment completion rate
* Appointment drop-off rate
* Cancellation patterns
* Scheduling lead time
* Department-wise appointments
* Patient demographic trends

### Key Finding

The analysis identified an unusual **14.2% appointment drop-off among patients aged 18–25**, highlighting an area requiring further investigation and targeted engagement strategies.

---

# 👨‍⚕️ Doctor & Department Utilization

Analyzed physician workload and departmental capacity to identify resource imbalances.

### Metrics Include

* Doctor utilization rate
* Department workload
* Physician idle time
* Patient wait time
* Appointment capacity
* Department performance

The analysis highlighted **Cardiology operating near peak capacity**, while other departments showed available physician capacity.

---

# 🏥 Patient Flow & Wait-Time Analysis

Analyzed patient movement through the hospital system to identify potential operational bottlenecks.

### Key Metrics

* Patient wait time
* Appointment lead time
* Length of Stay (LoS)
* Department throughput
* Bed occupancy
* Peak-hour demand

The analysis helps identify where operational improvements could reduce patient waiting and improve resource utilization.

---

# 💰 Financial & Billing Analytics

The financial dashboard tracks hospital revenue and billing performance.

### Key Metrics

* Total billing
* Claim settlement rate
* Revenue by department
* Billing trends
* Outstanding claims
* Revenue leakage
* Financial performance

The system tracks **$5.84M in claims** and provides visibility into billing and settlement performance.

---

# 📐 Power BI & DAX

Developed interactive Power BI dashboards using advanced **DAX measures** and data modeling.

### Key DAX Metrics

* Doctor Utilization Rate
* Bed Occupancy Velocity
* Patient Length of Stay
* Claim Settlement Rate
* Appointment Drop-off Rate
* Revenue Metrics
* YoY Growth
* Rolling Trends

---

# 📈 Time Intelligence

Implemented Power BI time-intelligence calculations to analyze:

* Year-over-Year performance
* Monthly trends
* Rolling averages
* Revenue growth
* Appointment trends
* Department performance over time

This enables management to compare current performance against historical periods.

---

# 🎛️ What-If Scenario Analysis

One of the key features of Medilytics Pro is its **Prescriptive Scenario Simulation**.

Instead of simply showing historical performance, the dashboard allows users to explore potential operational improvements.

### Scenario 1 — Automated SMS Reminders

Modeled the potential impact of automated appointment reminders on missed appointments.

### Scenario 2 — Dynamic Queue Reallocation

Simulated the effect of reallocating patient queues and resources across departments.

### Projected Impact

The scenario analysis estimates:

* 💰 **$240K+ potential recovered revenue**
* ⏱️ **18-minute reduction in peak Cardiology wait time**

> These figures represent modeled scenario projections rather than measured real-world outcomes.

---

# 🤖 AI BI Copilot

Integrated an AI-assisted BI component designed to support analytical exploration.

The assistant can help generate:

* SQL queries
* DAX formulas
* Root-cause summaries
* Executive-level insights
* Data-driven explanations

This demonstrates how AI can be integrated into business intelligence workflows to accelerate analytical exploration.

---

# 📊 Dashboard Sections

The interactive dashboard includes:

### 🏠 Executive Overview

High-level KPIs covering:

* Revenue
* Patients
* Appointments
* Doctor utilization
* Claims
* Department performance

### 👥 Patient Analytics

* Demographic analysis
* Appointment patterns
* Patient trends
* Drop-off analysis

### 👨‍⚕️ Doctor Analytics

* Doctor utilization
* Workload distribution
* Department comparison
* Idle capacity

### 🏥 Department Analytics

* Department performance
* Patient volume
* Capacity utilization
* Wait-time analysis

### 💰 Financial Analytics

* Revenue trends
* Billing performance
* Claims
* Settlement rates
* Revenue leakage

### 🎛️ Scenario Simulator

* SMS reminder impact
* Queue reallocation
* Revenue recovery
* Wait-time improvement

---

# 🔄 End-to-End Analytics Workflow

```text
                 Healthcare Data
                       │
                       ▼
               SQL Server 2022
                       │
                       ▼
             Data Cleaning & Modeling
                       │
                       ▼
                 Star Schema
                       │
                       ▼
              SQL Analytics Layer
                       │
                       ▼
                  Power BI
                       │
              ┌────────┴────────┐
              ▼                 ▼
         DAX Metrics       What-If Analysis
              │                 │
              └────────┬────────┘
                       ▼
                 AI BI Copilot
                       │
                       ▼
             Actionable Insights
```

---

# 🛠️ Technologies Used

| Technology           | Purpose                         |
| -------------------- | ------------------------------- |
| **SQL Server 2022**  | Database & analytical queries   |
| **SQL**              | Data analysis & transformation  |
| **Power BI**         | Interactive dashboards          |
| **DAX**              | Business metrics & calculations |
| **Star Schema**      | Data modeling                   |
| **Window Functions** | Advanced SQL analytics          |
| **CTEs**             | Query organization              |
| **Power Query**      | Data preparation                |
| **AI / BI Copilot**  | Assisted analytical exploration |

---

# 📁 Suggested Repository Structure

```text
Medilytics-Pro/
│
├── data/
│   ├── patients/
│   ├── appointments/
│   ├── doctors/
│   └── billing/
│
├── sql/
│   ├── database_schema.sql
│   ├── data_cleaning.sql
│   ├── analytical_queries.sql
│   └── stored_procedures.sql
│
├── powerbi/
│   └── Medilytics_Pro.pbix
│
├── dax/
│   └── measures.md
│
├── screenshots/
│   ├── executive_dashboard.png
│   ├── patient_analysis.png
│   ├── doctor_analysis.png
│   ├── financial_analysis.png
│   └── scenario_simulator.png
│
├── documentation/
│   └── data_model.md
│
├── README.md
└── LICENSE
```

> Update the structure according to the actual files in your repository.

---

# 🎯 Business Use Cases

Medilytics Pro demonstrates how healthcare organizations can use analytics for:

* 🏥 Hospital operations management
* 👨‍⚕️ Physician resource planning
* 👥 Patient retention
* 📅 Appointment optimization
* ⏱️ Wait-time reduction
* 🛏️ Capacity management
* 💰 Revenue optimization
* 📋 Claims monitoring
* 📊 Executive reporting
* 🔍 Root-cause analysis
* 🎛️ Operational scenario planning

---

# 💡 Key Business Insights

The project demonstrates how analytics can move beyond descriptive reporting toward actionable decision support.

### Patient Engagement

The **18–25 demographic showed a 14.2% appointment drop-off**, indicating a potential patient engagement issue requiring further investigation.

### Resource Utilization

Cardiology showed high capacity utilization while other departments had comparatively more available physician capacity, highlighting a potential opportunity for resource optimization.

### Revenue Optimization

Scenario modeling demonstrated a potential **$240K+ revenue recovery opportunity** under the modeled operational improvements.

### Patient Experience

Queue reallocation scenarios indicated a potential **18-minute reduction in peak Cardiology wait times**.

---

# 🎯 Project Outcomes

Through this project, I gained hands-on experience in:

* Healthcare data analytics
* SQL Server
* Advanced SQL
* Data modeling
* Star Schema architecture
* Power BI
* DAX
* Time Intelligence
* KPI development
* What-If analysis
* Root-cause analysis
* Financial analytics
* Operational analytics
* AI-assisted BI
* Data storytelling

The project demonstrates how fragmented healthcare data can be transformed into **operational intelligence, financial insights, and decision-support tools**.

---

# 🔮 Future Improvements

Potential enhancements include:

* [ ] Real-time hospital data integration
* [ ] Predictive appointment no-show modeling
* [ ] Patient readmission prediction
* [ ] Automated anomaly detection
* [ ] Advanced revenue forecasting
* [ ] Real-time bed availability monitoring
* [ ] Department demand forecasting
* [ ] Automated alerts for operational bottlenecks
* [ ] Cloud deployment
* [ ] Advanced AI-powered root-cause analysis

---

# 📚 Skills Demonstrated

```text
SQL Server
SQL
Power BI
DAX
Star Schema
Data Modeling
Data Cleaning
Data Analytics
Business Intelligence
Healthcare Analytics
Financial Analytics
Operational Analytics
Time Intelligence
What-If Analysis
Data Storytelling
AI-Assisted Analytics
```

---

# 👩‍💻 Author

**Kirti Solanki**

Aspiring **Data Analyst / BI Analyst** interested in Data Analytics, Business Intelligence, SQL, Power BI, and data-driven decision-making.

---

# 📄 License

This project is licensed under the **MIT License**. See the `LICENSE` file for details.

---

## ⭐ Support

If you found this project interesting, consider giving the repository a ⭐.

Feedback and suggestions are welcome!
