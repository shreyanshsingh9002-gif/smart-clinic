export const USERS = [
  { id: "usr-1", name: "System Admin", email: "admin@smartclinic.com", role: "admin" },
  { id: "usr-2", name: "Dr. Sarah Jenkins", email: "doctor@smartclinic.com", role: "doctor" },
  { id: "usr-3", name: "Frontdesk Receptionist", email: "receptionist@smartclinic.com", role: "receptionist" },
  { id: "usr-4", name: "Eleanor Vance", email: "patient@smartclinic.com", role: "patient" },
];

export const MOCK_STATS = [
  { id: 1, title: "Total Patients", value: "1,284", change: "+12.5%", trend: "up", color: "blue" },
  { id: 2, title: "Today's Appointments", value: "42", change: "+8.2%", trend: "up", color: "emerald" },
  { id: 3, title: "Doctors Available", value: "12/15", change: "0%", trend: "neutral", color: "amber" },
  { id: 4, title: "Monthly Revenue", value: "₹4.8L", change: "+15.3%", trend: "up", color: "indigo" },
];

export const MOCK_DOCTORS = [
  { id: "DOC-101", name: "Dr. Sarah Jenkins", specialty: "Cardiology", status: "Active", patientsToday: 14, rating: "4.9" },
  { id: "DOC-102", name: "Dr. Rajesh Kumar", specialty: "Pediatrics", status: "Active", patientsToday: 18, rating: "4.8" },
  { id: "DOC-103", name: "Dr. Anita Sharma", specialty: "Dermatology", status: "On Leave", patientsToday: 0, rating: "4.9" },
  { id: "DOC-104", name: "Dr. Vikram Patel", specialty: "Orthopedics", status: "Active", patientsToday: 10, rating: "4.7" },
];

export const MOCK_APPOINTMENTS = [
  { id: "APT-9901", patientName: "Eleanor Vance", doctorName: "Dr. Sarah Jenkins", time: "09:30 AM", status: "Completed", type: "Follow-up" },
  { id: "APT-9902", patientName: "Rahul Verma", doctorName: "Dr. Rajesh Kumar", time: "10:15 AM", status: "In Progress", type: "Consultation" },
  { id: "APT-9903", patientName: "Priya Nair", doctorName: "Dr. Vikram Patel", time: "11:00 AM", status: "Waiting", type: "Checkup" },
  { id: "APT-9904", patientName: "Amit Shah", doctorName: "Dr. Sarah Jenkins", time: "11:45 AM", status: "Scheduled", type: "Routine" },
];

export const MOCK_QUEUE = [
  { token: "T-01", patient: "Suresh Gupta", doctor: "Dr. Sarah Jenkins", status: "In Cabin", waitTime: "0 min" },
  { token: "T-02", patient: "Meena Rai", doctor: "Dr. Sarah Jenkins", status: "Next", waitTime: "10 min" },
  { token: "T-03", patient: "Karan Johar", doctor: "Dr. Sarah Jenkins", status: "Waiting", waitTime: "25 min" },
];