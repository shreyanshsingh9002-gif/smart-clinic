import React from "react";
import { Link } from "react-router-dom";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import { MOCK_APPOINTMENTS } from "../../mock/data";
import { FileText, Clock, UserCheck } from "lucide-react";

export default function DoctorDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Doctor Portal
          </h1>
          <p className="text-xs text-slate-500">Welcome back, Dr. Sarah. Here is your patient schedule today.</p>
        </div>
        <Link to="/doctor/prescriptions">
          <Button variant="secondary" icon={FileText}>Create Rx Prescription</Button>
        </Link>
      </div>

      {/* Appointment Queue Grid */}
      <div className="grid md:grid-cols-3 gap-4">
        {MOCK_APPOINTMENTS.map((apt) => (
          <div
            key={apt.id}
            className="p-5 bg-white dark:bg-slate-850 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card-soft hover:shadow-card-hover transition-all space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 bg-brand-50 dark:bg-brand-950 text-brand-600 font-bold text-xs rounded-lg">
                {apt.tokenNumber}
              </span>
              <Badge variant={apt.status === "Confirmed" ? "info" : "success"}>
                {apt.status}
              </Badge>
            </div>

            <div className="flex items-center gap-3">
              <img src={apt.patientAvatar} alt={apt.patientName} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <h3 className="font-bold text-slate-800 dark:text-slate-100">{apt.patientName}</h3>
                <p className="text-xs text-slate-400">{apt.type} • {apt.time}</p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Scheduled Today
              </span>
              <Link to="/doctor/prescriptions">
                <Button size="sm" variant="ghost" icon={UserCheck}>Consult</Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}