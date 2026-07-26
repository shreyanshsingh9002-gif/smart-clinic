import React from "react";
import Button from "../../components/common/Button";
import Badge from "../../components/common/Badge";
import { MOCK_APPOINTMENTS } from "../../mock/data";
import { Calendar, FileText, Download, Clock, Plus } from "lucide-react";

export default function PatientDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Health Portal</h1>
          <p className="text-xs text-slate-500">Track your appointments and digital health records</p>
        </div>
        <Button variant="primary" icon={Plus}>Book Consultation</Button>
      </div>

      {/* Appointment History Cards */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Upcoming Consultations</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {MOCK_APPOINTMENTS.slice(0, 2).map((apt) => (
            <div
              key={apt.id}
              className="p-6 bg-white dark:bg-slate-850 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card-soft space-y-4"
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
                    {apt.department}
                  </span>
                  <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">{apt.doctorName}</h3>
                </div>
                <Badge variant="success">{apt.status}</Badge>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-500 border-y border-slate-100 dark:border-slate-800 py-3">
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {apt.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {apt.time}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Token: {apt.tokenNumber}</span>
                <Button size="sm" variant="outline" icon={Download}>Download Slip</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}